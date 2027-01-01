import { paperWordSize } from './paperType.ts';
import { labelOf } from './printDrawing.ts';
import { bookFace } from './printFonts.ts';
import type { Box, Command, Face, Mark, Matrix, Point, Run } from './paperMarks.ts';
import { attachIndices, giveRoom, inkFor, moved, opticalSize, sizeOf } from './paperMarks.ts';

const number=(value:string|null|undefined,fallback=0)=>{const n=parseFloat(value??'');return Number.isFinite(n)?n:fallback;};
const matrixOf=(m:DOMMatrix|SVGMatrix):Matrix=>[m.a,m.b,m.c,m.d,m.e,m.f];

const round=(cx:number,cy:number,rx:number,ry:number):Command[]=>{
  const a=.5522848*rx,b=.5522848*ry;
  return [['M',[cx+rx,cy]],['C',[cx+rx,cy+b],[cx+a,cy+ry],[cx,cy+ry]],['C',[cx-a,cy+ry],[cx-rx,cy+b],[cx-rx,cy]],
    ['C',[cx-rx,cy-b],[cx-a,cy-ry],[cx,cy-ry]],['C',[cx+a,cy-ry],[cx+rx,cy-b],[cx+rx,cy]],['Z']];
};
function rectangle(x:number,y:number,w:number,h:number,r:number):Command[]{
  if(!(r>0))return [['M',[x,y]],['L',[x+w,y]],['L',[x+w,y+h]],['L',[x,y+h]],['Z']];
  r=Math.min(r,w/2,h/2);
  const c=r*.4477152;
  return [['M',[x+r,y]],['L',[x+w-r,y]],['C',[x+w-c,y],[x+w,y+c],[x+w,y+r]],['L',[x+w,y+h-r]],['C',[x+w,y+h-c],[x+w-c,y+h],[x+w-r,y+h]],
    ['L',[x+r,y+h]],['C',[x+c,y+h],[x,y+h-c],[x,y+h-r]],['L',[x,y+r]],['C',[x,y+c],[x+c,y],[x+r,y]],['Z']];
}

/** Path data as absolute moves, lines and cubic curves. */
export function pathCommands(data:string):Command[]{
  const tokens=data.match(/[a-z]|[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi)??[];
  const out:Command[]=[];
  let at:Point=[0,0],start:Point=[0,0],bend:Point|undefined,letter='',i=0;
  const next=()=>Number(tokens[i++]);
  while(i<tokens.length){
    if(/[a-z]/i.test(tokens[i]))letter=tokens[i++];
    const kind=letter.toUpperCase(),relative=letter!==kind,from=at;
    const point=():Point=>{const x=next(),y=next();return relative?[from[0]+x,from[1]+y]:[x,y];};
    let control:Point|undefined;
    if(kind==='Z'){out.push(['Z']);at=start;}
    else if(kind==='M'){at=start=point();out.push(['M',at]);letter=relative?'l':'L';}
    else if(kind==='L'){at=point();out.push(['L',at]);}
    else if(kind==='H'){const x=next();at=[relative?from[0]+x:x,from[1]];out.push(['L',at]);}
    else if(kind==='V'){const y=next();at=[from[0],relative?from[1]+y:y];out.push(['L',at]);}
    else if(kind==='C'||kind==='S'){
      const a:Point=kind==='C'?point():bend?[2*from[0]-bend[0],2*from[1]-bend[1]]:from;
      const b=point();at=point();control=b;out.push(['C',a,b,at]);
    }else if(kind==='Q'||kind==='T'){
      const q:Point=kind==='Q'?point():bend?[2*from[0]-bend[0],2*from[1]-bend[1]]:from;
      at=point();control=q;
      const towards=(p:Point):Point=>[p[0]+2/3*(q[0]-p[0]),p[1]+2/3*(q[1]-p[1])];
      out.push(['C',towards(from),towards(at),at]);
    }else if(kind==='A'){
      const rx=next(),ry=next(),turn=next(),large=next(),sweep=next();
      at=point();
      out.push(...arc(from,at,Math.abs(rx),Math.abs(ry),turn*Math.PI/180,!!large,!!sweep));
    }else throw new Error('This drawing uses a path LaTeX cannot draw yet.');
    bend=control;
  }
  return out;
}

// SVG 1.1, appendix F.6: endpoints to centre, then one curve per quarter turn.
function arc(from:Point,to:Point,rx:number,ry:number,turn:number,large:boolean,sweep:boolean):Command[]{
  if(!rx||!ry)return [['L',to]];
  const cos=Math.cos(turn),sin=Math.sin(turn);
  const dx=(from[0]-to[0])/2,dy=(from[1]-to[1])/2;
  const x=cos*dx+sin*dy,y=cos*dy-sin*dx;
  const reach=Math.sqrt(Math.max(1,(x/rx)**2+(y/ry)**2));
  rx*=reach;ry*=reach;
  const root=(large===sweep?-1:1)*Math.sqrt(Math.max(0,(rx*rx*ry*ry-rx*rx*y*y-ry*ry*x*x)/(rx*rx*y*y+ry*ry*x*x)));
  const u=root*rx*y/ry,v=-root*ry*x/rx;
  const cx=cos*u-sin*v+(from[0]+to[0])/2,cy=sin*u+cos*v+(from[1]+to[1])/2;
  const first=Math.atan2((y-v)/ry,(x-u)/rx);
  let sweepBy=Math.atan2((-y-v)/ry,(-x-u)/rx)-first;
  if(sweep&&sweepBy<0)sweepBy+=2*Math.PI;
  if(!sweep&&sweepBy>0)sweepBy-=2*Math.PI;
  const pieces=Math.max(1,Math.ceil(Math.abs(sweepBy)/(Math.PI/2)-1e-6)),step=sweepBy/pieces,k=4/3*Math.tan(step/4);
  const place=(a:number,along=0):Point=>{
    const px=rx*(Math.cos(a)-along*Math.sin(a)),py=ry*(Math.sin(a)+along*Math.cos(a));
    return [cx+cos*px-sin*py,cy+sin*px+cos*py];
  };
  return Array.from({length:pieces},(_,i):Command=>{
    const a=first+i*step;
    return ['C',place(a,k),place(a+step,-k),place(a+step)];
  });
}

function outline(element:SVGGeometryElement):Command[]{
  const get=(name:string)=>number(element.getAttribute(name));
  switch(element.localName){
    case 'path':return pathCommands(element.getAttribute('d')??'');
    case 'line':return [['M',[get('x1'),get('y1')]],['L',[get('x2'),get('y2')]]];
    case 'circle':return round(get('cx'),get('cy'),get('r'),get('r'));
    case 'ellipse':return round(get('cx'),get('cy'),get('rx'),get('ry'));
    case 'rect':{
      const {x,y,width,height}=element.getBBox();
      const {rx,ry}=element as SVGRectElement;
      const styled=number(getComputedStyle(element).rx);
      return width>0&&height>0?rectangle(x,y,width,height,rx.baseVal.value||ry.baseVal.value||styled):[];
    }
    default:{
      const points=(element.getAttribute('points')??'').match(/[-+.\de]+/gi)?.map(Number)??[];
      const out:Command[]=[];
      for(let i=0;i+1<points.length;i+=2)out.push([i?'L':'M',[points[i],points[i+1]]]);
      if(element.localName==='polygon')out.push(['Z']);
      return out;
    }
  }
}

const reference=(value:string)=>value.match(/url\(["']?[^#]*#([^"')]+)["']?\)/)?.[1];

/** The direction a path leaves its first point, or reaches its last. */
function heading(path:Command[],end:boolean):{at:Point;angle:number}|undefined{
  const points=path.flatMap(command=>command.slice(1) as Point[]);
  if(points.length<2)return;
  const order=end?[...points].reverse():points,at=order[0];
  const other=order.find(p=>Math.hypot(p[0]-at[0],p[1]-at[1])>1e-3);
  if(!other)return;
  return {at,angle:end?Math.atan2(at[1]-other[1],at[0]-other[0]):Math.atan2(other[1]-at[1],other[0]-at[0])};
}

let ruler:CanvasRenderingContext2D|null|undefined;
/** Each letter's own ink, as a book face would print it, for lines that stop short of a word. */
function letterBoxes(text:string,x:number,y:number,width:number,size:number,italic:boolean):Box[]{
  ruler??=document.createElement('canvas').getContext('2d');
  if(!ruler)return [[x,y-size*.7,x+width,y]];
  ruler.font=(italic?'italic ':'')+'100px '+bookFace;
  const whole=ruler.measureText(text).width||1,scale=size/100,left=x+(width-whole*scale)/2;
  let before='';
  return Array.from(text).flatMap((letter):Box[]=>{
    const from=ruler!.measureText(before).width;
    before+=letter;
    if(!letter.trim())return [];
    const m=ruler!.measureText(letter);
    return [[left+(from-m.actualBoundingBoxLeft)*scale,y-m.actualBoundingBoxAscent*scale,
      left+(from+m.actualBoundingBoxRight)*scale,y+m.actualBoundingBoxDescent*scale]];
  });
}

/**
 * Read a finished picture of a tree (printDrawing.ts) as plain marks on paper:
 * outlines and lines of words, in painting order. Everything a relation is
 * drawn with ends up here, so nothing downstream knows about relations.
 */
export function trace(drawing:SVGSVGElement):Mark[]{
  const holder=document.createElement('div');
  holder.style.cssText='position:fixed;left:0;top:0;width:0;height:0;overflow:hidden;opacity:0;pointer-events:none';
  const svg=drawing.cloneNode(true) as SVGSVGElement;
  const texts=svg.querySelectorAll('text');
  drawing.querySelectorAll('text').forEach((text,i)=>{const owner=labelOf.get(text);if(owner)labelOf.set(texts[i],owner);});
  holder.append(svg);
  document.body.append(holder);
  try{return read(svg);}finally{holder.remove();}
}

function read(svg:SVGSVGElement):Mark[]{
  const marks:Mark[]=[];
  const frame=svg.getScreenCTM()!.inverse();
  const opacities=new Map<Element,number>();
  const opacityOf=(element:Element):number=>{
    if(element===svg)return number(svg.style.opacity,1);
    const known=opacities.get(element);
    if(known!==undefined)return known;
    const own=number(getComputedStyle(element).opacity,1)*opacityOf(element.parentElement!);
    opacities.set(element,own);
    return own;
  };
  const place=(element:SVGGraphicsElement)=>matrixOf(new DOMMatrix(matrixOf(frame)).multiply(element.getScreenCTM()!));
  const byId=(id?:string)=>id?svg.querySelector('#'+CSS.escape(id)):null;

  // A gradient fades between two shades of one ink. Paper takes their middle.
  function paintOf(value:string,alpha:number):string|undefined{
    const id=reference(value);
    if(!id)return value==='none'?undefined:value;
    const stops=[...byId(id)?.querySelectorAll('stop')??[]].map(stop=>getComputedStyle(stop));
    if(!stops.length||!alpha)return;
    const parts=stops.map(({stopColor,stopOpacity})=>{
      const [r=0,g=0,b=0,a=1]=stopColor.match(/[\d.]+/g)?.map(Number)??[];
      return [r,g,b,a*number(stopOpacity,1)];
    });
    return 'rgba('+[0,1,2,3].map(i=>parts.reduce((sum,part)=>sum+part[i],0)/parts.length).join(',')+')';
  }

  function shape(element:SVGGeometryElement,matrix:Matrix,opacity:number,clip:Box|undefined,context?:{fill:string;stroke:string}){
    const style=getComputedStyle(element);
    if(style.display==='none'||style.visibility!=='visible'||opacity<.02)return;
    const d=outline(element);
    if(!d.length)return;
    const paint=(value:string)=>value==='context-stroke'?context?.stroke??'none':value==='context-fill'?context?.fill??'none':value;
    const strokeAlpha=opacity*number(style.strokeOpacity,1),fillAlpha=opacity*number(style.fillOpacity,1);
    const strokePaint=paintOf(paint(style.stroke),strokeAlpha),fillPaint=element.localName==='line'?undefined:paintOf(paint(style.fill),fillAlpha);
    const scale=style.vectorEffect==='non-scaling-stroke'?1:sizeOf(matrix),raw=number(style.strokeWidth);
    const width=raw*scale;
    const stroke=strokePaint&&width>0?inkFor(strokePaint,strokeAlpha,'line'):undefined;
    // An arrowhead is as dark as the line it ends.
    const fill=fillPaint?inkFor(fillPaint,fillAlpha,context?'line':'area'):undefined;
    const dash=style.strokeDasharray==='none'?undefined:style.strokeDasharray.split(/[\s,]+/).map(part=>number(part)*scale);
    const mask=byId(reference(style.mask||element.getAttribute('mask')||'')??reference(element.getAttribute('mask')??''));
    const glyphs=mask?.querySelector('text');
    const under=glyphs?getComputedStyle(glyphs).stroke==='none'?'letters':'halo':undefined;
    const plain=element.localName==='rect'&&Math.abs(matrix[1])+Math.abs(matrix[2])<1e-6;
    const corners=plain&&[...d.flatMap(command=>command.slice(1) as Point[])].map(point=>(moved(['M',point],matrix) as ['M',Point])[1]);
    if(stroke||fill)marks.push({kind:'shape',
      rect:corners?{from:[Math.min(...corners.map(p=>p[0])),Math.min(...corners.map(p=>p[1]))],to:[Math.max(...corners.map(p=>p[0])),Math.max(...corners.map(p=>p[1]))],
        radius:d.length>5?(d[0][1] as Point)[0]*sizeOf(matrix)-Math.min(...d.flatMap(command=>command.slice(1) as Point[]).map(p=>p[0]))*sizeOf(matrix):0}:undefined,
      d:d.map(command=>moved(command,matrix)),clip,under,
      stroke:stroke&&{...stroke,width,dash:dash?.some(part=>part>0)?dash:undefined,phase:number(style.strokeDashoffset)*scale||undefined,
        round:style.strokeLinecap==='round',joined:style.strokeLinejoin==='round'},
      fill:fill&&{...fill,evenOdd:style.fillRule==='evenodd'}});
    for(const end of [false,true]){
      const marker=byId(reference(end?style.markerEnd:style.markerStart)) as SVGMarkerElement|null;
      const aim=marker&&heading(d,end);
      if(!marker||!aim)continue;
      const box=marker.viewBox.baseVal,w=marker.markerWidth.baseVal.value,h=marker.markerHeight.baseVal.value;
      const fit=box&&box.width?Math.min(w/box.width,h/box.height):1;
      const unit=marker.getAttribute('markerUnits')==='userSpaceOnUse'?1:raw*(scale/sizeOf(matrix));
      const orient=marker.getAttribute('orient')??'0';
      const degrees=orient.startsWith('auto')?aim.angle*180/Math.PI+(orient==='auto-start-reverse'&&!end?180:0):number(orient);
      const [x,y]=aim.at;
      const pose=new DOMMatrix(matrix).translate(x,y).rotate(degrees).scale(unit*fit)
        .translate(-number(marker.getAttribute('refX')),-number(marker.getAttribute('refY')));
      const [,o]=moved(['M',[0,0]],matrix) as ['M',Point],[,v]=moved(['M',[Math.cos(aim.angle),Math.sin(aim.angle)]],matrix) as ['M',Point];
      const long=Math.hypot(v[0]-o[0],v[1]-o[1])*(end?-1:1),back:Point=[(v[0]-o[0])/long,(v[1]-o[1])/long],first=marks.length;
      for(const piece of marker.querySelectorAll<SVGGeometryElement>('path,line,polyline,polygon,circle,ellipse,rect')){
        const own=piece.transform.baseVal.consolidate()?.matrix;
        shape(piece,matrixOf(own?pose.multiply(new DOMMatrix(matrixOf(own))):pose),opacity*number(getComputedStyle(piece).opacity,1),clip,
          {stroke:strokePaint??'none',fill:fillPaint??'none'});
      }
      for(const mark of marks.slice(first))if(mark.kind==='shape')mark.head={back,at:end?'end':'start'};
    }
  }

  function words(element:SVGTextElement,matrix:Matrix,opacity:number,clip?:Box){
    const terminal=labelOf.get(element)?.label?.startsWith('terminal ');
    const total=element.getNumberOfChars(),own=getComputedStyle(element);
    if(!total||own.display==='none'||opacity<.02)return;
    const walker=document.createTreeWalker(element,NodeFilter.SHOW_TEXT);
    let index=0,line:{from:DOMPoint;to:DOMPoint;size:number;runs:Run[];ink:ReturnType<typeof inkFor>;halo:number;boxes:Box[];angle:number;face:Face}|undefined;
    const lines:NonNullable<typeof line>[]=[];
    for(let node=walker.nextNode() as Text|null;node;node=walker.nextNode() as Text|null){
      const length=node.data.length,style=getComputedStyle(node.parentElement!);
      if(!length||index>=total)continue;
      const from=element.getStartPositionOfChar(index),to=element.getEndPositionOfChar(Math.min(total,index+length)-1);
      const angle=element.getRotationOfChar(index);
      if(/[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(node.data)&&!angle){
        // The first letter of a word read from the right is not its left edge.
        const letters=Array.from({length:Math.min(length,total-index)},(_,i)=>element.getExtentOfChar(index+i));
        from.x=Math.min(...letters.map(box=>box.x));to.x=Math.max(...letters.map(box=>box.x+box.width));
      }
      index+=length;
      const text=style.textTransform==='uppercase'?node.data.toUpperCase():node.data;
      const size=terminal&&node.parentNode===element?paperWordSize:number(style.fontSize);
      const alpha=opacityOf(node.parentElement!)*number(style.fillOpacity,1);
      const fill=paintOf(style.fill,alpha),ink=fill?inkFor(fill,alpha,'words'):undefined;
      if(!ink||style.visibility!=='visible')continue;
      const joins=line&&Math.abs(from.y-line.from.y)<line.size*.62&&from.x-line.to.x>-line.size*.3&&from.x-line.to.x<line.size*.75;
      if(!line||!joins){
        if(!text.trim())continue;
        // A note is already set in a book face.
        const face=terminal?'tree':/Crimson/i.test(style.fontFamily)?'note':!/mono/i.test(style.fontFamily)?'tree':number(style.letterSpacing)>size*.06?'heading':'plaque';
        line={from,to,size,runs:[],ink,halo:0,boxes:[],angle,face};
        lines.push(line);
      }
      const shift=from.y-line.from.y;
      const underlined=[node.parentElement!,element].some(owner=>getComputedStyle(owner).textDecorationLine.includes('underline'))||undefined;
      line.runs.push({text,italic:style.fontStyle==='italic',ink,underlined,small:size<line.size*.85||Math.abs(shift)>line.size*.12?shift>=0?'below':'above':undefined});
      if(to.x>line.to.x)line.to=to;
      const surround=inkFor(style.stroke,1,'line');
      if(surround?.name==='paper')line.halo=Math.max(line.halo,number(style.strokeWidth)/2);
      line.boxes.push(...letterBoxes(text,from.x,from.y,to.x-from.x,size*opticalSize(line.face),style.fontStyle==='italic'));
    }
    const scale=sizeOf(matrix),anchor=own.textAnchor as 'start'|'middle'|'end';
    const turn=Math.atan2(matrix[1],matrix[0])*180/Math.PI;
    for(const {from,to,size,runs,ink,halo,boxes,angle,face} of lines){
      const x=anchor==='middle'?(from.x+to.x)/2:anchor==='end'?to.x:from.x,y=anchor==='middle'?(from.y+to.y)/2:from.y;
      const [,at]=moved(['M',[x,from.y===to.y||!angle?from.y:y]],matrix) as ['M',Point];
      marks.push({kind:'words',at,anchor,size:size*scale,width:Math.hypot(to.x-from.x,angle?to.y-from.y:0)*scale,runs,ink:ink!,
        halo:halo*scale,face,clip,...labelOf.get(element),turn:turn+angle||undefined,
        boxes:boxes.map(([a,b,c,d])=>{
          const [,p]=moved(['M',[a,b]],matrix) as ['M',Point],[,q]=moved(['M',[c,d]],matrix) as ['M',Point];
          return [Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])];
        })});
    }
  }

  function visit(element:Element,clip?:Box){
    if(!(element instanceof SVGElement)||/^(defs|mask|marker|clipPath|style|metadata|title|desc|linearGradient)$/.test(element.localName))return;
    if(getComputedStyle(element).display==='none'||element.getAttribute('fill')==='url(#babel-background)')return;
    if(element!==svg&&element.localName==='svg'){
      const inner=element as SVGSVGElement,{x,y,width,height}=inner.viewBox.baseVal;
      const [,p]=moved(['M',[x,y]],place(inner)) as ['M',Point],[,q]=moved(['M',[x+width,y+height]],place(inner)) as ['M',Point];
      clip=[p[0],p[1],q[0],q[1]];
    }
    if(element.localName==='text')words(element as SVGTextElement,place(element as SVGTextElement),opacityOf(element),clip);
    else if(element instanceof SVGGeometryElement)shape(element,place(element),opacityOf(element),clip);
    else for(const child of element.children)visit(child,clip);
  }
  visit(svg);
  return giveRoom(attachIndices(marks));
}
