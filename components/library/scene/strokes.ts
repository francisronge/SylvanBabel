import { clamp, interval, mix, smooth } from './architecture.ts';

// The order in which the copyist writes a page, measured on its own ink:
// first the sentence, then the tree in strokes that run down the page and
// step across it. The nib follows this plan, and each mark appears as the
// nib passes it. Positions run from 0 to 1 across the open spread and up
// from its foot.
export type Stroke={edge:number;top:number;foot:number;start:number};
export type Strokes={from:number;to:number;heading:number;columns:Stroke[]};

export const COLUMNS=9;
// The rest of each stroke lifts the nib back to the head of the next one.
export const DOWN=.66;
// The sentence is written in this part of its time. The nib then moves on.
export const SPOKEN=.84;
export const HEADING={foot:.815,line:.852};
// Running heads, rules and page numbers are printed in every blank book.
export const PRINTED={head:.9,title:.822,foot:.09};

const SHEET={width:225,height:174};
const TREE={top:.187,foot:.782};
const NARROWEST=.066;

const across=(from:number,to:number,n:number)=>Array.from({length:n},(_,i)=>from+(to-from)*(i+1)/n);
export const PLAIN:Strokes={from:.04,to:.2,heading:.2,columns:across(.06,.94,7).map((edge,i)=>({edge,top:.74-.05*i,foot:.52-.03*i,start:.2+.8*i/7}))};

/** `inked` tells whether a cell of a sheet of this size carries any ink. */
export function planStrokes(inked:(x:number,y:number)=>boolean,width:number,height:number):Strokes {
  let from=1,to=0;
  for(let y=Math.floor(.11*height);y<.178*height;y++)for(let x=0;x<width/2;x++)if(inked(x,y)){
    from=Math.min(from,x/width);to=Math.max(to,(x+1)/width);
  }
  if(to<=from){from=PLAIN.from;to=PLAIN.to;}
  const rows=Array.from({length:width},(_,x)=>{
    const ink:number[]=[];
    for(let y=Math.floor(TREE.top*height);y<TREE.foot*height;y++)if(inked(x,y))ink.push(y);
    return ink;
  });
  const left=rows.findIndex(ink=>ink.length),right=width-1-rows.slice().reverse().findIndex(ink=>ink.length);
  const heading=.13+.12*clamp((to-from)/.44);
  if(left<0)return {from,to,heading,columns:[{edge:1,top:.6,foot:.5,start:heading}]};
  // A tall tree takes fewer, longer strokes in the same time.
  const middling=rows.filter(ink=>ink.length).map(ink=>(ink[ink.length-1]-ink[0])/height).sort((a,b)=>b-a);
  const tall=middling[Math.floor(middling.length*.3)]??0;
  const n=Math.max(1,Math.min(Math.round(mix(COLUMNS,6,interval(tall,.12,.36))),Math.round((right-left+1)/(NARROWEST*width))));
  const step=(right-left+1)/n;
  // Lift the nib where there is least to cut through, not in a word.
  const edges=Array.from({length:n},(_,i)=>{
    if(i===n-1)return right+1;
    const at=left+step*(i+1);
    let best=Math.round(at);
    for(let x=Math.ceil(at-step*.36);x<=at+step*.36;x++){
      if(rows[x].length+.12*Math.abs(x-at)<rows[best].length+.12*Math.abs(best-at))best=x;
    }
    return best;
  });
  const spans=edges.map((edge,i)=>{
    const ink=rows.slice(i?edges[i-1]:left,edge).flat();
    return ink.length?{edge:edge/width,top:1-Math.min(...ink)/height,foot:1-(Math.max(...ink)+1)/height}:undefined;
  });
  const columns:Stroke[]=[];
  const weigh=(s:{top:number;foot:number})=>.13+s.top-s.foot;
  const written=spans.filter(s=>s!==undefined),total=written.reduce((sum,s)=>sum+weigh(s),0);
  let start=heading;
  for(const s of written){
    columns.push({...s,start});
    start+=(1-heading)*weigh(s)/total;
  }
  return {from,to,heading,columns};
}

export function strokesOn(sheet:HTMLCanvasElement):Strokes {
  const {width,height}=SHEET;
  const small=document.createElement('canvas');
  small.width=width;
  small.height=height;
  const pen=small.getContext('2d',{willReadFrequently:true})!;
  pen.drawImage(sheet,0,0,width,height);
  const {data}=pen.getImageData(0,0,width,height);
  return planStrokes((x,y)=>data[4*(y*width+x)+2]<238,width,height);
}

const end=(plan:Strokes,i:number)=>plan.columns[i+1]?.start??1;
const leftOf=(plan:Strokes,i:number)=>i?plan.columns[i-1].edge:plan.columns[0].edge-(plan.columns[1]?plan.columns[1].edge-plan.columns[0].edge:.06);

// A hand does not cross the whole page for each stroke of a tall tree. It
// covers the middle of a long one and the ink runs on a little beyond it.
const travel=({top,foot}:Stroke)=>{
  const long=top-foot,over=.36*Math.max(0,long-.18);
  return {top:top-over-.03*long,foot:foot+over+.03*long};
};

/** Where the nib is at a moment from 0 to 1, and how far it is lifted, from 0 to 1. */
export function nibAt(plan:Strokes,at:number) {
  const t=clamp(at);
  const head=(i:number)=>{const s=plan.columns[i];return {x:mix(leftOf(plan,i),s.edge,.3),y:travel(s).top};};
  const over=(a:{x:number;y:number},b:{x:number;y:number},p:number)=>
    ({x:mix(a.x,b.x,smooth(p)),y:mix(a.y,b.y,smooth(p)),up:Math.sin(Math.PI*p)});
  if(t<plan.heading){
    const p=t/plan.heading/SPOKEN;
    if(p>1)return over({x:plan.to,y:HEADING.line},head(0),(p-1)/(1/SPOKEN-1));
    // Letters: small upright strokes along the line.
    const beat=2*Math.PI*Math.max(4,Math.round((plan.to-plan.from)*34))*p;
    const live=interval(p,0,.05)*interval(p,1,.95);
    return {x:mix(plan.from,plan.to,p)+.0022*live*Math.cos(beat),y:HEADING.line+.0085*live*Math.sin(beat),up:0};
  }
  let i=plan.columns.length-1;
  while(i&&plan.columns[i].start>t)i--;
  const {edge,start}=plan.columns[i];
  const p=(t-start)/(end(plan,i)-start);
  const from=head(i),to={x:mix(leftOf(plan,i),edge,.72),y:travel(plan.columns[i]).foot};
  if(p>DOWN&&i<plan.columns.length-1)return over(to,head(i+1),(p-DOWN)/(1-DOWN));
  const d=Math.min(1,p/DOWN),run=mix(d,smooth(d),.6);
  // The nib works across a little at each label on its way down.
  return {x:mix(from.x,to.x,run)+.006*Math.sin(Math.PI*3*d)*Math.sin(Math.PI*d),y:mix(from.y,to.y,run),up:0};
}

/** The same plan for the shader: how long after the start each point of the page is written. */
export const strokeOrder=`
  uniform vec4 strokes[${COLUMNS+1}];
  uniform vec3 heading;
  float writtenAt(vec2 page){
    if(page.y>${PRINTED.head}||page.y<${PRINTED.foot}||page.x>.5&&page.y>${PRINTED.title})return -1.;
    if(page.y>${HEADING.foot})return ${SPOKEN}*heading.z*clamp((page.x-heading.x)/(heading.y-heading.x),0.,1.);
    for(int i=0;i<${COLUMNS};i++){
      vec4 s=strokes[i];
      if(page.x<s.x||i==${COLUMNS-1})
        return mix(s.w,strokes[i+1].w,${DOWN}*clamp((s.y-page.y)/max(.001,s.y-s.z),0.,1.));
    }
    return 1.;
  }
`;
/** The rows of the table above: edge, top, foot and start. Unused rows repeat the last. */
export function strokeTable(plan:Strokes) {
  const last=plan.columns[plan.columns.length-1];
  const rows=Array.from({length:COLUMNS+1},(_,i)=>{
    const s=plan.columns[i];
    if(!s)return [2,last.top,last.foot,1];
    // Ink beyond the last stroke belongs to it.
    return [i===plan.columns.length-1?2:s.edge,s.top,s.foot,s.start];
  });
  return {rows,heading:[plan.from,plan.to,plan.heading]};
}
