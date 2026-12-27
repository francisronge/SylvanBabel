import type { Caption } from './Press';
import { checkCancelled } from './cancellation.ts';
import { extent, opticalSize, settle, type Command, type InkName, type Mark, type Point, type Run } from './paperMarks.ts';
import { bookFace } from './printFonts.ts';
import { paperSpacing, type Page } from './paperSpacing.ts';
import { figureFile, PAPER_INKS, slidesFile, type Slide } from './tikz.ts';
import { trace } from './tracing.ts';

type Request={sentence:string;credit?:string};
/** TeX reads files by name, so keep to letters every system agrees on. */
export function texName(sentence:string){
  const words=sentence.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').replace(/^(.{0,48})(?:-.*)?$/,'$1');
  return 'babel-'+(words||'tree');
}
export const spacingOf=(finished:SVGSVGElement,page:Page)=>paperSpacing(trace(finished),page);
export function figureExport(svg:SVGSVGElement,request:Request){
  const name=texName(request.sentence);
  return {name:name+'.tex',text:figureFile(trace(svg),{...request,name})};
}
export async function slidesExport(total:number,frame:(index:number)=>Promise<Caption&{svg:SVGSVGElement}>,request:Request,
  signal:AbortSignal,progress:(count:number)=>void){
  const slides:Slide[]=[];
  for(let i=0;i<total;i++){
    checkCancelled(signal);
    const {svg,...caption}=await frame(i);
    slides.push({...caption,marks:trace(svg)});
    if(!signal.aborted)progress(i+1);
  }
  const name=texName(request.sentence)+'-slides';
  return {name:name+'.tex',text:slidesFile(slides,{...request,name})};
}

const NS='http://www.w3.org/2000/svg';
/** The book face sets lowered numbers on the line. */
const lowered=(run:Run):Run[]=>run.text.split(/([₀-₉]+)/u).filter(Boolean).map(text=>
  /[₀-₉]/u.test(text)?{...run,text:text.normalize('NFKC'),small:'below'}:{...run,text});
/** The same marks LaTeX receives, set in Babel's book face for the preview. */
export function proofOf(svg:SVGSVGElement,caption?:Caption):SVGSVGElement{
  const element=(tag:string,attributes:Record<string,string|number>,parent:Element)=>{
    const node=document.createElementNS(NS,tag);
    for(const [key,value] of Object.entries(attributes))node.setAttribute(key,String(value));
    parent.append(node);
    return node as SVGElement;
  };
  const colour=(name:InkName)=>'#'+PAPER_INKS[name];
  const page=document.createElementNS(NS,'svg'),marks=trace(svg);
  page.setAttribute('viewBox','0 0 1920 1080');
  element('rect',{width:1920,height:1080,fill:colour('paper')},page);
  const words=(x:number,y:number,size:number,text:string,fill:string,parent:Element,italic=false)=>{
    const node=element('text',{x,y,fill,'text-anchor':'middle'},parent);
    node.style.fontFamily=bookFace;node.style.fontSize=size+'px';if(italic)node.style.fontStyle='italic';
    node.textContent=text;
  };
  const top=caption?150:0;
  if(caption?.stage)words(960,68,44,caption.stage,colour('leaf'),page,true);
  if(caption?.step)words(960,122,32,caption.step,colour('grey'),page);
  const [l,t,r,b]=extent(marks),k=Math.min(1820/(r-l),(1000-top)/(b-t),1.7);
  const sheet=element('g',{transform:'translate('+(960-k*(l+r)/2)+' '+((1080+top)/2-k*(t+b)/2)+') scale('+k+')'},page);
  const path=(d:Command[])=>d.map(([letter,...points])=>letter+(points as Point[]).map(p=>p.map(n=>n.toFixed(2)).join(',')).join(' ')).join('');
  settle(marks).forEach((mark:Mark,index)=>{
    let parent:Element=sheet;
    if(mark.clip){
      const [x,y,right,bottom]=mark.clip,id='babel-window-'+index;
      element('rect',{x,y,width:right-x,height:bottom-y},element('clipPath',{id},sheet));
      parent=element('g',{'clip-path':'url(#'+id+')'},sheet);
    }
    if(mark.kind==='shape'){
      const {stroke,fill}=mark;
      element('path',{d:path(mark.d),fill:fill?colour(fill.name):'none','fill-opacity':fill?.opacity??1,'fill-rule':fill?.evenOdd?'evenodd':'nonzero',
        ...stroke&&{stroke:colour(stroke.name),'stroke-opacity':stroke.opacity,'stroke-width':stroke.width*1.12,'stroke-dasharray':stroke.dash?.join(' ')??'none',
          'stroke-dashoffset':stroke.phase??0,'stroke-linecap':stroke.round?'round':'butt','stroke-linejoin':stroke.joined?'round':'miter'}},parent);
      return;
    }
    const size=mark.size*opticalSize(mark.face),hanging=mark.runs.filter(run=>run.hanging);
    const set=(runs:typeof mark.runs,attributes:Record<string,string|number>)=>{
      const node=element('text',{...attributes,fill:colour(mark.ink.name),'fill-opacity':mark.ink.opacity},parent) as SVGTextElement;
      node.style.fontFamily=bookFace;node.style.fontSize=size+'px';
      let dropped=0;
      for(const {text,italic,ink,small,underlined} of runs.flatMap(lowered)){
        const shift=small==='below'?size*.2:small==='above'?-size*.36:0;
        const span=element('tspan',{fill:colour(ink.name),dy:shift-dropped},node);
        dropped=shift;
        span.style.fontFamily=bookFace;span.style.fontSize=(small?size*.7:size)+'px';if(italic)span.style.fontStyle='italic';
        if(underlined)span.style.textDecoration='underline';
        span.textContent=text;
      }
      return node;
    };
    const [x,y]=mark.at,turn:Record<string,string>=mark.turn?{transform:'rotate('+mark.turn+' '+x+' '+y+')'}:{};
    set(mark.runs.filter(run=>!run.hanging),{x,y,'text-anchor':mark.anchor,...turn});
    if(hanging.length)set(hanging,{x:mark.anchor==='middle'?x+mark.width/2:x+mark.width,y,...turn});
  });
  return page;
}
