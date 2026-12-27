/** A tree as plain marks on paper, between Babel's painted picture and LaTeX. */
export type Point=[number,number];
export type Box=[left:number,top:number,right:number,bottom:number];
export type Matrix=[number,number,number,number,number,number];
export type Command=['M',Point]|['L',Point]|['C',Point,Point,Point]|['Z'];
/** `paper` is the page itself: it hides what lies beneath it. */
export type InkName='leaf'|'bark'|'text'|'grey'|'rust'|'wash'|'paper';
export type Ink={name:InkName;opacity:number};
/** A `hanging` run follows the word without moving it off its place. */
export type Run={text:string;italic:boolean;ink:Ink;small?:'below'|'above';hanging?:boolean;underlined?:boolean};
/** `head` marks an arrowhead at the end or the start of the line before it, and points back along that line. */
export type Shape={kind:'shape';d:Command[];head?:{back:Point;at:'end'|'start'};rect?:{from:Point;to:Point;radius:number};clip?:Box;under?:'letters'|'halo';
  stroke?:Ink&{width:number;dash?:number[];phase?:number;round?:boolean;joined?:boolean};
  fill?:Ink&{evenOdd?:boolean}};
export type Words={kind:'words';at:Point;anchor:'start'|'middle'|'end';size:number;width:number;turn?:number;
  runs:Run[];ink:Ink;halo:number;boxes:Box[];face:Face;
  /** Room for the words, when it is more than they had on screen. */
  room?:number;clip?:Box;
  /** The tree label these words are, and the one a letter was painted beside. */
  label?:string;beside?:string};
export type Mark=Shape|Words;

/** A book face is smaller and narrower than Babel's screen faces at the same
 * size. Print it larger, up to about the width the words had. */
export type Face='tree'|'plaque'|'heading'|'note';
export const opticalSize=(face:Face)=>({tree:1.24,plaque:1.2,heading:1.04,note:.95})[face];
export const sizeOf=([a,b,c,d]:Matrix)=>Math.sqrt(Math.abs(a*d-b*c));
export const moved=(command:Command,[a,b,c,d,e,f]:Matrix)=>
  command.map((part,i)=>i?[a*(part as Point)[0]+c*(part as Point)[1]+e,b*(part as Point)[0]+d*(part as Point)[1]+f]:part) as Command;

/**
 * Replay paints light on a dark forest. A page is the reverse: near-black
 * becomes the page, near-white becomes black ink, and the emerald, the bark
 * and the greys keep their hue at a depth that reads on white.
 */
export function inkFor(colour:string,opacity:number,use:'line'|'area'|'words'):Ink|undefined{
  const parts=colour.match(/[\d.]+/g)?.map(Number);
  if(!parts||parts.length<3||!colour.startsWith('rgb'))return;
  const [r,g,b,alpha=1]=parts,strength=alpha*opacity;
  if(strength<.03)return;
  const light=Math.max(r,g,b),spread=light-Math.min(r,g,b);
  if(light<70)return strength<.3?undefined:{name:use==='area'&&g-r>9?'wash':'paper',opacity:1};
  const silent=g>=r&&g-r<=25&&g-b>10&&light<200;
  const name:InkName=silent?'grey':r>g&&r-b>45?r>g*1.45?'rust':'bark':light>222&&(spread<60||r>210)?'text':spread<18?'grey':'leaf';
  // Faint light on black still shows; the same share of ink on white would not.
  const kept=use==='area'?strength<.7?strength*.55:strength:Math.min(1,.18+.9*strength);
  return {name,opacity:Math.round(kept*100)/100};
}

const between=(a:Point,b:Point,t:number):Point=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
type Piece=[Point,Point,Point,Point]|[Point,Point];
const pointOn=(piece:Piece,t:number):Point=>{
  if(piece.length===2)return between(piece[0],piece[1],t);
  const [a,b,c,d]=piece,ab=between(a,b,t),bc=between(b,c,t),cd=between(c,d,t);
  return between(between(ab,bc,t),between(bc,cd,t),t);
};
function part(piece:Piece,from:number,to:number):Piece{
  if(from<=0&&to>=1)return piece;
  if(piece.length===2)return [pointOn(piece,from),pointOn(piece,to)];
  const left=(p:Piece,t:number):Piece=>{
    const [a,b,c,d]=p as [Point,Point,Point,Point],ab=between(a,b,t),bc=between(b,c,t),cd=between(c,d,t),l=between(ab,bc,t),r=between(bc,cd,t);
    return [a,ab,l,between(l,r,t)];
  };
  const first=left(piece,to);
  const back=left([...first].reverse() as Piece,1-from/to);
  return [...back].reverse() as Piece;
}
const lengthOf=(piece:Piece)=>{
  let sum=0,last=piece[0];
  for(let i=1;i<=12;i++){const p=pointOn(piece,i/12);sum+=Math.hypot(p[0]-last[0],p[1]-last[1]);last=p;}
  return sum;
};
const near=([x,y]:Point,[l,t,r,b]:Box,reach:number)=>{
  const dx=Math.max(l-x,0,x-r),dy=Math.max(t-y,0,y-b);
  return dx*dx+dy*dy<=reach*reach;
};

/** The visible stretches of a line once words have been laid over it. */
export function stopShort(line:Shape,words:{boxes:Box[];reach:number}[]):Shape[]{
  const {stroke}=line;
  if(!stroke||line.fill)return [line];
  const boxes=words.flatMap(({boxes,reach})=>boxes.map(box=>({box,reach:reach+stroke.width/2})));
  const covered=(p:Point)=>boxes.some(({box,reach})=>near(p,box,reach));
  const out:Shape[]=[];
  let at:Point=[0,0],start:Point=[0,0],run:Command[]=[],travelled=0,begins=0,cut=false,afterCut=false;
  // A sliver left between two words reads as a stray mark, not as the line.
  const close=(ends=Infinity)=>{
    if(run.length>1&&!(afterCut&&!stroke.dash&&ends-begins<Math.max(6,stroke.width*4)))out.push({...line,d:run,stroke:{...stroke,phase:stroke.dash?((stroke.phase??0)+begins)||undefined:undefined}});
    run=[];afterCut=false;
  };
  for(const command of line.d){
    if(command[0]==='M'){close();at=start=command[1];travelled=0;continue;}
    const to=command[0]==='Z'?start:command.at(-1) as Point;
    const piece:Piece=command[0]==='C'?[at,command[1],command[2],to]:[at,to];
    const length=lengthOf(piece);
    if(length<1e-6){at=to;continue;}
    const steps=Math.max(8,Math.min(400,Math.ceil(length/1.5)));
    let from:number|undefined=covered(at)?undefined:0;
    const add=(a:number,b:number)=>{
      const p=part(piece,a,b);
      if(!run.length){run.push(['M',p[0]]);begins=travelled+length*a;}
      run.push(p.length===2?['L',p[1]]:['C',p[1],p[2],p[3]]);
    };
    for(let i=1;i<=steps;i++){
      const hidden=covered(pointOn(piece,i/steps));
      if(hidden===(from===undefined))continue;
      cut=true;
      let a=(i-1)/steps,b=i/steps;
      for(let n=0;n<12;n++){const middle=(a+b)/2;if(covered(pointOn(piece,middle))===hidden)b=middle;else a=middle;}
      if(hidden){add(from!,a);close(travelled+length*a);from=undefined;}
      else{from=b;afterCut=true;}
    }
    if(from===undefined)close();
    else add(from,1);
    travelled+=length;
    at=to;
  }
  close();
  return cut?out:line.d.length?[line]:[];
}

/** How far an arrowhead stands back for its tip to clear the printed letters,
 * which are wider than the ones it was aimed at. */
function standBack({d,head}:Shape,labels:Words[]):number{
  const {back:[bx,by]}=head!,ends=d.flatMap(command=>command.slice(1) as Point[]);
  const points=ends.flatMap((point,i)=>[point,between(point,ends[(i+1)%ends.length],.5)]);
  const from=extent([{kind:'shape',d}]),nearby=labels.filter(({boxes,size})=>boxes.some(([l,t,r,b])=>l<from[2]+size&&r>from[0]-size&&t<from[3]+size&&b>from[1]-size));
  const most=Math.max(0,...nearby.map(({size})=>size*.6));
  for(let back=0;back<=most;back+=.25)
    if(!nearby.some(({boxes,halo})=>boxes.some(box=>points.some(([x,y])=>near([x+bx*back,y+by*back],box,back?halo/2:.1)))))return back;
  return 0;
}
/** A strike keeps one thickness on screen however small its word, and there the
 * reader can zoom in. On paper the word must stay readable through it. */
function strikeOf(line:Shape,labels:Words[]):Shape{
  const {d,stroke}=line,[a,b]=d.map(command=>command[1] as Point);
  if(!stroke||line.head||d.length!==2||d[1][0]!=='L')return line;
  const word=labels.find(({boxes,face})=>face==='tree'&&Math.min(a[0],b[0])<=Math.min(...boxes.map(box=>box[0]))+2&&Math.max(a[0],b[0])>=Math.max(...boxes.map(box=>box[2]))-2&&
    boxes.some(([,t,,m])=>[a,b].every(([,y])=>y>t&&y<m)));
  if(!word)return line;
  // The page-coloured edge beneath a strike is a little wider than the strike.
  const most=word.size*(stroke.name==='paper'?.12:.07);
  return stroke.width>most?{...line,stroke:{...stroke,width:most}}:line;
}
/** A line without the last or the first `length` of it. */
function shorten(line:Shape,length:number,at:'end'|'start'):Shape{
  const i=at==='end'?line.d.length-1:1,command=line.d[i],from=line.d[i-1]?.at(-1) as Point|undefined;
  if(!command||!from||command[0]==='M'||command[0]==='Z'||line.d[i-1][0]==='Z')return line;
  const piece=[from,...command.slice(1)] as Piece,share=length/lengthOf(piece);
  if(share>=1)return line;
  const kept=at==='end'?part(piece,0,1-share):part(piece,share,1),d=[...line.d];
  if(at==='start')d[0]=['M',kept[0]];
  d[i]=[command[0],...kept.slice(1)] as Command;
  return {...line,d};
}

/**
 * Words keep their surroundings clear. On screen each letter has a dark rim,
 * or cuts a mask in a movement curve; a line on paper stops there instead, so
 * a figure also works on a coloured slide.
 */
export function settle(marks:Mark[]):Mark[]{
  const labels=marks.flatMap((mark,order)=>mark.kind==='words'&&mark.boxes.length?[{...mark,order}]:[]);
  const placed=marks.map(mark=>mark.kind==='shape'?strikeOf(mark,labels):mark);
  placed.forEach((mark,i)=>{
    if(mark.kind!=='shape'||!mark.head)return;
    const back=standBack(mark,labels);
    if(!back)return;
    const {head:{back:[x,y],at}}=mark;
    placed[i]={...mark,d:mark.d.map(command=>moved(command,[1,0,0,1,x*back,y*back]))};
    for(let k=i-1;k>=0;k--){
      const line=placed[k];
      if(line.kind!=='shape')break;
      if(!line.head){placed[k]=shorten(line,back,at);break;}
    }
  });
  return placed.flatMap((mark,order):Mark[]=>{
    if(mark.kind==='words'||mark.head)return [mark];
    const clear=labels.flatMap(({boxes,halo,order:later})=>{
      if(mark.under)return halo?[{boxes,reach:mark.under==='halo'?halo:Math.min(halo,1.2)}]:[];
      return later>order&&halo?[{boxes,reach:halo}]:[];
    });
    return clear.length?stopShort(mark,clear):[mark];
  });
}

/** What the marks cover, without the page they lie on. */
export function extent(marks:Mark[]):Box{
  let box:Box=[Infinity,Infinity,-Infinity,-Infinity];
  const add=([l,t,r,b]:Box,clip?:Box)=>{
    if(clip){l=Math.max(l,clip[0]);t=Math.max(t,clip[1]);r=Math.min(r,clip[2]);b=Math.min(b,clip[3]);if(l>r||t>b)return;}
    box=[Math.min(box[0],l),Math.min(box[1],t),Math.max(box[2],r),Math.max(box[3],b)];
  };
  for(const mark of marks){
    if(mark.kind==='words'){
      const {at:[x,y],anchor,width,size}=mark,left=anchor==='middle'?x-width/2:anchor==='end'?x-width:x;
      if(mark.turn)add([x-width/2-size,y-width/2-size,x+width/2+size,y+width/2+size],mark.clip);
      else add([left,y-size*.8,left+width,y+size*.28],mark.clip);
      continue;
    }
    if(mark.stroke?.name==='paper'&&!mark.fill)continue;
    const edge=(mark.stroke?.width??0)/2;
    let last:Point=[0,0];
    for(const command of mark.d){
      if(command[0]==='Z')continue;
      const end=command.at(-1) as Point;
      const points=command[0]==='C'?Array.from({length:9},(_,i)=>pointOn([last,command[1],command[2],end],i/8)):[end];
      for(const [x,y] of points)add([x-edge,y-edge,x+edge,y+edge],mark.clip);
      last=end;
    }
  }
  return box;
}

/** A letter painted beside a label is printed as part of it, whatever the
 * label's width in print. One painted anywhere else keeps its place. */
export function attachIndices(marks:Mark[]):Mark[]{
  const labels=marks.map((mark):Mark=>mark.kind==='words'?{...mark}:mark),joined=new Set<Mark>();
  for(const letter of labels){
    if(letter.kind!=='words'||!letter.beside||letter.anchor==='end')continue;
    const left=letter.anchor==='middle'?letter.at[0]-letter.width/2:letter.at[0];
    // A category of several lines has a mark for each. The letter follows one.
    const line=[...labels].reverse().find((mark):mark is Words=>{
      if(mark.kind!=='words'||mark.label!==letter.beside||mark.turn)return false;
      const gap=left-(mark.at[0]+(mark.anchor==='middle'?mark.width/2:mark.anchor==='start'?mark.width:0)),drop=letter.at[1]-mark.at[1];
      return Math.abs(gap)<mark.size*.6&&drop>-mark.size*.15&&drop<mark.size*.9;
    });
    if(!line)continue;
    // The letter will stand where the printed label ends.
    const start=line.boxes.length?Math.max(...line.boxes.map(box=>box[2])):left,shift=start-Math.min(...letter.boxes.map(box=>box[0]));
    if(letter.boxes.length)line.boxes=[...line.boxes,...letter.boxes.map(([l,t,r,b]):Box=>[l+shift,t,r+shift,b])];
    line.runs=[...line.runs,...letter.runs.map((run):Run=>({...run,small:'below',hanging:true}))];
    joined.add(letter);
  }
  return labels.filter(mark=>!joined.has(mark));
}

/** Words in a plaque may use its free room before they have to shrink. */
export function giveRoom(marks:Mark[]):Mark[]{
  const plaques=marks.flatMap(mark=>mark.kind==='shape'&&mark.rect&&mark.fill?[mark.rect]:[]);
  const spanOf=({at:[x],anchor,width}:Words):[number,number]=>anchor==='middle'?[x-width/2,x+width/2]:anchor==='end'?[x-width,x]:[x,x+width];
  return marks.map(mark=>{
    if(mark.kind!=='words'||mark.turn)return mark;
    const {at:[x,y],anchor,size}=mark,[from,to]=spanOf(mark);
    const plaque=plaques.filter(({from:a,to:b})=>a[0]<=from+1&&b[0]>=to-1&&a[1]<y&&b[1]>y-size*.4)
      .sort((a,b)=>(a.to[0]-a.from[0])-(b.to[0]-b.from[0]))[0];
    if(!plaque)return mark;
    const gap=size*.5;
    let left=plaque.from[0]+gap,right=plaque.to[0]-gap;
    for(const other of marks){
      if(other===mark)continue;
      let near:[number,number]|undefined;
      if(other.kind==='words'){if(Math.abs(other.at[1]-y)<size*.8)near=spanOf(other);}
      else if(other.d.length===2&&other.stroke&&other.d[1][0]==='L'){
        const [a,b]=other.d.map(command=>command[1] as Point);
        if(Math.abs(a[0]-b[0])<1&&Math.min(a[1],b[1])<y&&Math.max(a[1],b[1])>y-size)near=[a[0],a[0]];
      }
      if(!near)continue;
      if(near[0]>=to-1)right=Math.min(right,near[0]-gap);
      if(near[1]<=from+1)left=Math.max(left,near[1]+gap);
    }
    const room=anchor==='middle'?2*Math.min(x-left,right-x):anchor==='end'?x-left:right-x;
    return room>mark.width?{...mark,room}:mark;
  });
}
