import { extent, opticalSize, settle, type Box, type Command, type Ink, type InkName, type Mark, type Point, type Run, type Words } from './paperMarks.ts';

/** The page's inks. A writer can redefine them to suit a journal or a dark slide. */
export const PAPER_INKS:Record<InkName,string>={leaf:'0B7A56',bark:'8A6236',text:'000000',grey:'6B776E',rust:'9C3B1B',wash:'F3F8F5',paper:'FFFFFF'};
const colour=(name:InkName)=>'babel'+name;

const ESCAPES:Record<string,string>={
  '\\':'\\textbackslash{}','{':'\\{','}':'\\}','%':'\\%','$':'\\$','#':'\\#','&':'\\&','_':'\\_','~':'\\textasciitilde{}','^':'\\textasciicircum{}',
  '<':'\\textless{}','>':'\\textgreater{}','|':'\\textbar{}','"':"''",'`':'\\textasciigrave{}','\u00a0':'~','·':'\\textperiodcentered{}',
};
const SYMBOLS:Record<string,string>={
  '′':"'",'″':"''",'‴':"'''",'∅':'\\emptyset','⟨':'\\langle','⟩':'\\rangle','√':'\\surd','×':'\\times','−':'-','±':'\\pm','→':'\\rightarrow','←':'\\leftarrow',
  '↔':'\\leftrightarrow','⇒':'\\Rightarrow','⇐':'\\Leftarrow','↑':'\\uparrow','↓':'\\downarrow','≠':'\\neq','≤':'\\leq','≥':'\\geq','≈':'\\approx','≡':'\\equiv',
  '∀':'\\forall','∃':'\\exists','¬':'\\neg','∧':'\\wedge','∨':'\\vee','∈':'\\in','∉':'\\notin','⊂':'\\subset','⊆':'\\subseteq','∪':'\\cup','∩':'\\cap',
  '≻':'\\succ','≺':'\\prec','∞':'\\infty','∘':'\\circ','•':'\\bullet','✓':'\\surd','✔':'\\surd','✗':'\\times','✕':'\\times','✖':'\\times','★':'\\star','⋆':'\\star','✱':'\\ast','∗':'\\ast',
  'α':'\\alpha','β':'\\beta','γ':'\\gamma','δ':'\\delta','ε':'\\varepsilon','η':'\\eta','θ':'\\theta','ι':'\\iota','κ':'\\kappa','λ':'\\lambda','μ':'\\mu','π':'\\pi',
  'ρ':'\\rho','σ':'\\sigma','τ':'\\tau','φ':'\\varphi','ϕ':'\\phi','χ':'\\chi','ψ':'\\psi','ω':'\\omega','Γ':'\\Gamma','Δ':'\\Delta','Θ':'\\Theta','Λ':'\\Lambda','Π':'\\Pi','Σ':'\\Sigma','Φ':'\\Phi','Ψ':'\\Psi','Ω':'\\Omega',
};

// Fonts every full TeX installation carries, for letters the paper's own
// typeface lacks. `han` depends on the language the characters are read in.
type Script={name:string;test:RegExp;file:string;options?:string;rtl?:boolean};
const SCRIPTS:Script[]=[
  {name:'babelkana',test:/[\p{Script=Hiragana}\p{Script=Katakana}]/u,file:'HaranoAjiMincho-Regular.otf'},
  {name:'babelhangul',test:/\p{Script=Hangul}/u,file:'UnBatang.ttf'},
  {name:'babelhan',test:/[\p{Script=Han}\u3000-\u303f\uff00-\uffef]/u,file:'gbsn00lp.ttf'},
  {name:'babelarabic',test:/\p{Script=Arabic}/u,file:'Amiri-Regular.ttf',options:'Script=Arabic',rtl:true},
  {name:'babelhebrew',test:/\p{Script=Hebrew}/u,file:'FreeSerif.otf',options:'Script=Hebrew',rtl:true},
  {name:'babeldevanagari',test:/\p{Script=Devanagari}/u,file:'FreeSerif.otf',options:'Script=Devanagari'},
  {name:'babelbengali',test:/\p{Script=Bengali}/u,file:'FreeSerif.otf',options:'Script=Bengali'},
  {name:'babeltamil',test:/\p{Script=Tamil}/u,file:'FreeSerif.otf',options:'Script=Tamil'},
  // Phonetic letters too: few text faces have them.
  {name:'babelother',test:/[^\u0000-\u017f\p{Script=Latin}\p{Mn}\u2000-\u206f]|[\u0180-\u019f\u01a2-\u01ae\u01b1-\u02ff\u1d00-\u1dbf]/u,file:'FreeSerif.otf'},
];
/** The song face holds the simplified set. Traditional characters print from the Japanese one. */
let simplified:Set<string>|undefined;
function isSimplified(text:string){
  if(!simplified){
    const bytes=new Uint8Array(72*94*2);
    for(let i=0;i<72*94;i++){bytes[2*i]=0xb0+Math.floor(i/94);bytes[2*i+1]=0xa1+i%94;}
    simplified=new Set(new TextDecoder('gbk').decode(bytes));
  }
  return Array.from(text).every(letter=>!/\p{Script=Han}/u.test(letter)||simplified!.has(letter));
}
const symbol=/[\p{Sm}\p{So}′″√∅•✓✔✗✕✖★⋆✱]/u;

/** What the file asks of the document it is printed in. */
export class Fonts{
  readonly used=new Set<Script>();
  unicode=false;
  private han:string;
  constructor(sample=''){
    this.han=/[\p{Script=Hiragana}\p{Script=Katakana}]/u.test(sample)?'babelkana':/\p{Script=Hangul}/u.test(sample)?'babelhangul':isSimplified(sample)?'babelhan':'babelkana';
  }
  private scriptOf(letter:string){
    const script=SCRIPTS.find(({test})=>test.test(letter));
    return script?.name==='babelhan'?SCRIPTS.find(({name})=>name===this.han):script;
  }
  /** One run of text as LaTeX. */
  text(value:string):string{
    // Typed quotation marks open and close. A lone apostrophe stays one.
    value=value.normalize('NFC').replace(/"([^"]*)"/gu,'“$1”').replace(/(?<![\p{L}\p{N}\p{M}\])}'′])'([^'\s](?:[^']*[^'\s])?)'(?![\p{L}\p{N}'])/gu,'‘$1’');
    const lowered=/[₀-₉ₐ-ₜᵢ-ᵥⱼ₊₋]+/gu,raised=/[⁰-⁹¹²³ⁿⁱ⁺⁻]+/gu;
    const greekWord=/\p{Script=Greek}[\p{Script=Greek}\p{Mn}]+/gu;
    let out='',last=0;
    const special=new RegExp([lowered,raised,greekWord].map(({source})=>'('+source+')').join('|'),'gu');
    for(const match of value.matchAll(special)){
      out+=this.letters(value.slice(last,match.index));
      const plain=match[0].normalize('NFKC').replaceAll('\u2212','-');
      const set=match[1]?'\\textsubscript{'+this.letters(plain)+'}':match[2]?'\\textsuperscript{'+this.letters(plain)+'}':this.face(SCRIPTS.at(-1)!,match[0]);
      // After a word read from the right, a number stands on its left.
      const word=/^\d+$/.test(plain)?out.lastIndexOf('\\babelrtl{'):-1;
      out=word>=0&&/\}$/.test(out)?out.slice(0,word)+set+out.slice(word):out+set;
      last=match.index+match[0].length;
    }
    return out+this.letters(value.slice(last));
  }
  private face(script:Script,text:string){
    this.used.add(script);this.unicode=true;
    const words=Array.from(text,letter=>ESCAPES[letter]??letter).join('');
    return script.rtl?'\\babelrtl{\\'+script.name+' '+words+'}':'{\\'+script.name+' '+words+'}';
  }
  private letters(text:string){
    let out='',run='',current:Script|undefined;
    const flush=()=>{if(run&&current)out+=this.face(current,run);run='';current=undefined;};
    const all=Array.from(text);
    for(const [i,letter] of all.entries()){
      const known=ESCAPES[letter]??(SYMBOLS[letter]&&'\\ensuremath{'+SYMBOLS[letter]+'}');
      // An accent no single letter carries needs a face with loose accents.
      const script=known?undefined:this.scriptOf(letter)??(/\p{L}/u.test(letter)&&/\p{Mn}/u.test(all[i+1]??'')?SCRIPTS.at(-1):undefined);
      if(script){if(current!==script)flush();current=script;run+=letter;continue;}
      // Marks and spaces between two letters of a script belong to its run.
      if(current&&(/[\p{Mn}\p{Mc}\u200c\u200d]/u.test(letter)||/[\s\p{P}]/u.test(letter)&&
        this.scriptOf(all.slice(i).find(other=>!/[\s\p{P}]/u.test(other))??'')===current)){run+=letter;continue;}
      flush();
      if(!known&&(symbol.test(letter)||letter.codePointAt(0)!>0x17f&&!/[\u2010-\u2026]/u.test(letter)))this.unicode=true;
      // TeX would join two hyphens into a dash.
      out+=known??(letter==='-'&&out.endsWith('-')?'{}-':letter);
    }
    flush();
    return out;
  }
}

const short=(value:number)=>{const text=value.toFixed(2).replace(/\.?0+$/,'');return text==='-0'?'0':text;};

function typeset(runs:Run[],own:Ink,fonts:Fonts){
  const parts=runs.map(run=>({...run}));
  parts[0].text=parts[0].text.trimStart();
  parts.at(-1)!.text=parts.at(-1)!.text.trimEnd();
  return parts.filter(({text})=>text).map(({text,italic,ink,small,hanging,underlined})=>{
    // A bar level is typed with an apostrophe as often as with a prime.
    let words=fonts.text(text.replace(/\s+/gu,' ').replace(/(?<=^\p{Lu}?\p{L}{0,5})'+$/u,bars=>'′'.repeat(bars.length)));
    if(italic)words='\\textit{'+words+'}';
    if(underlined)words='\\underline{'+words+'}';
    if(ink.name!==own.name)words='\\textcolor{'+colour(ink.name)+'}{'+words+'}';
    // Part of a word may stay bright when the rest has faded.
    if(ink.opacity!==own.opacity)words='\\babelshade{'+short(ink.opacity)+'}{'+short(own.opacity)+'}{'+words+'}';
    if(small)words=(small==='below'?'\\textsubscript{':'\\textsuperscript{')+words+'}';
    return hanging?'\\rlap{'+words+'}':words;
  }).join('');
}

type Drawn={line:string;clip:string};
/** Labels of one tree keep one size, so a short one may stand a little wider than on screen. */
const roomFor=({width,size,face}:Words)=>face==='tree'?width*1.15+size*.6:width*(face==='note'?1.12:1.06);
/** Each mark as one TikZ command. `unit` is the length of one of the drawing's pixels in points. */
function drawn(source:Mark[],unit:number,fonts:Fonts,[left,,,bottom]:Box):Drawn[]{
  const at=([x,y]:Point)=>'('+short((x-left)*unit)+','+short((bottom-y)*unit)+')';
  const steps=(d:Command[])=>d.map(command=>{
    if(command[0]==='Z')return ' -- cycle';
    if(command[0]==='C')return ' .. controls '+at(command[1])+' and '+at(command[2])+' .. '+at(command[3]);
    return (command[0]==='M'?' ':' -- ')+at(command[1]);
  }).join('').trim();
  const out:Drawn[]=[];
  for(const mark of settle(source)){
    const clip=mark.clip?at([mark.clip[0],mark.clip[3]])+' rectangle '+at([mark.clip[2],mark.clip[1]]):'';
    const put=(line:string)=>out.push({line:'  '+line,clip});
    if(mark.kind==='words'){
      const size=mark.size*unit*opticalSize(mark.face)/10;
      const words=typeset(mark.runs,mark.ink,fonts);
      if(!words||size<=0)continue;
      const options=['babel '+(mark.anchor==='middle'?'words':mark.anchor==='end'?'words left':'words right'),'text='+colour(mark.ink.name),'scale='+size.toFixed(3)];
      if(mark.ink.opacity<1)options.push('opacity='+short(mark.ink.opacity));
      if(mark.turn)options.push('rotate='+short(-mark.turn));
      put('\\node['+options.join(',')+'] at '+at(mark.at)+' {\\babelfit{'+short(Math.max(3,(mark.room??roomFor(mark))*unit/size))+'}{'+words+'}};');
      continue;
    }
    const {stroke,fill,rect}=mark,options:string[]=[];
    if(stroke){
      options.push((fill?'draw=':'')+colour(stroke.name),'line width='+short(Math.max(.2,stroke.width*unit*1.12))+'pt');
      if(stroke.opacity<1)options.push((fill?'draw opacity=':'opacity=')+short(stroke.opacity));
      if(stroke.dash){
        const dash=stroke.dash.length%2?[...stroke.dash,...stroke.dash]:stroke.dash;
        // A dash of no length with round ends is a dot.
        options.push('dash pattern='+dash.map((part,i)=>(i%2?'off ':'on ')+short(Math.max(i%2?.2:.05,part*unit))+'pt').join(' '));
        if(stroke.phase)options.push('dash phase='+short(stroke.phase*unit)+'pt');
      }
      if(stroke.round)options.push('line cap=round');
      if(stroke.joined)options.push('line join=round');
    }
    if(fill){
      options.push((stroke?'fill=':'')+colour(fill.name));
      if(fill.opacity<1)options.push((stroke?'fill opacity=':'opacity=')+short(fill.opacity));
      if(fill.evenOdd)options.push('even odd rule');
    }
    if(rect&&rect.radius*unit>.05)options.push('rounded corners='+short(rect.radius*unit)+'pt');
    const path=rect?at([rect.from[0],rect.to[1]])+' rectangle '+at([rect.to[0],rect.from[1]]):steps(mark.d);
    put('\\'+(stroke&&fill?'filldraw':stroke?'draw':'fill')+'['+options.join(',')+'] '+path+';');
  }
  return out;
}
const scoped=(clip:string,lines:string[])=>clip?['  \\begin{scope}','  \\clip '+clip+';',...lines,'  \\end{scope}']:lines;
const sizeOf=([left,top,right,bottom]:Box,unit:number)=>[short((right-left)*unit),short((bottom-top)*unit)];

/** One tikzpicture. */
export function picture(source:Mark[],unit:number,fonts:Fonts,frame:Box=extent(source)):string{
  const lines=['\\begin{tikzpicture}[x=1pt,y=1pt]','  \\useasboundingbox (0,0) rectangle ('+sizeOf(frame,unit).join()+');'];
  const marks=drawn(source,unit,fonts,frame);
  for(let i=0;i<marks.length;){
    const {clip}=marks[i],from=i;
    while(i<marks.length&&marks[i].clip===clip)i++;
    lines.push(...scoped(clip,marks.slice(from,i).map(({line})=>line)));
  }
  return [...lines,'\\end{tikzpicture}'].join('\n');
}

/**
 * Most of a step is the step before it. Marks that always stand together, in
 * the same order, form one part, which LaTeX sets once and lays on every slide
 * that shows it. A long Replay compiles several times faster, and a word
 * changed by hand changes on all its slides.
 */
export function shareParts(slides:string[][]):{parts:{lines:string[];shared:boolean}[];slides:number[][]}{
  const keyed=slides.map(lines=>{
    const seen=new Map<string,number>();
    return lines.map(line=>{const nth=(seen.get(line)??0)+1;seen.set(line,nth);return nth+line;});
  });
  // The one neighbour a mark has on every slide, or none.
  const beside=(step:1|-1)=>{
    const found=new Map<string,string|undefined>();
    for(const keys of keyed)keys.forEach((key,i)=>{
      const other=keys[i+step];
      found.set(key,!found.has(key)||found.get(key)===other?other:undefined);
    });
    return found;
  };
  const after=beside(1),before=beside(-1),uses=new Map<string,number>();
  for(const keys of keyed)for(const key of keys)uses.set(key,(uses.get(key)??0)+1);
  const parts:{lines:string[];shared:boolean}[]=[],place=new Map<string,number>();
  const order=keyed.map((keys,s)=>{
    const own:number[]=[];
    keys.forEach((key,i)=>{
      const previous=keys[i-1];
      const joined=previous!==undefined&&before.get(key)===previous&&after.get(previous)===key;
      if(!place.has(key)){
        if(joined)parts[place.get(previous)!].lines.push(slides[s][i]);
        else parts.push({lines:[slides[s][i]],shared:uses.get(key)!>1});
        place.set(key,joined?place.get(previous)!:parts.length-1);
      }
      if(!joined)own.push(place.get(key)!);
    });
    return own;
  });
  return {parts,slides:order};
}

/** Commands the pictures use. They stay inside the figure that reads the file. */
function commands(fonts:Fonts){
  return [
    ...Object.entries(PAPER_INKS).map(([name,hex])=>'\\providecolor{'+colour(name as InkName)+'}{HTML}{'+hex+'}'),
    '\\tikzset{babel words/.style={inner sep=0pt,outer sep=0pt,anchor=base,font=\\fontsize{10}{12}\\selectfont},',
    '  babel words right/.style={babel words,anchor=base west},babel words left/.style={babel words,anchor=base east}}',
    '% Words keep the paper\'s own typeface and shrink only if it is too wide.',
    '\\ifdefined\\babelbox\\else\\newsavebox\\babelbox\\fi',
    '\\providecommand\\babelshade[3]{\\pgfsetfillopacity{#1}#3\\pgfsetfillopacity{#2}}',
    '\\providecommand\\babelfit[2]{\\sbox\\babelbox{#2}\\ifdim\\wd\\babelbox>#1pt \\resizebox{#1pt}{!}{\\usebox\\babelbox}\\else\\usebox\\babelbox\\fi}',
    ...fonts.used.size?[
      '% Letters the typeface may lack, from fonts that come with TeX.',
      '\\providecommand\\babelface[3]{\\ifdefined\\setfontfamily\\IfFontExistsTF{#2}{\\setfontfamily#1[#3]{#2}}{\\let#1\\relax}%',
      '  \\else\\PackageError{babel-tree}{This tree needs XeLaTeX or LuaLaTeX with \\string\\usepackage{fontspec}}{}\\let#1\\relax\\fi}',
      ...[...fonts.used].map(({name,file,options=''})=>'\\babelface\\'+name+'{'+file+'}{'+options+'}'),
      ...[...fonts.used].some(({rtl})=>rtl)?['\\providecommand\\babelrtl[1]{{\\ifdefined\\TeXXeTstate\\TeXXeTstate=1 \\beginR#1\\endR\\else\\ifdefined\\textdir\\textdir TRT #1\\else#1\\fi\\fi}}']:[],
    ]:[],
  ];
}
const comment=(text:string)=>text.replace(/[\r\n]+/gu,' ').trim();
const engine=(fonts:Fonts)=>fonts.unicode?['% !TeX program = xelatex']:[];
// The paper that reads this file skips these lines, so they may only use
// conditions TeX itself knows.
const typefaces=[
  '\\ifdefined\\XeTeXversion\\usepackage{fontspec}\\else\\ifdefined\\directlua\\usepackage{fontspec}\\else\\usepackage[T1]{fontenc}\\usepackage{lmodern}\\fi\\fi',
];

/** `credit` is Babel's line about the analysis, when the reader asked for it. */
export type About={sentence:string;name:string;credit?:string};
/** The text of a common article is this wide, in points. */
export const TEXT_WIDTH=452;
/** A label's size in points when the tree has all the room it wants. */
export const LABEL=11,SLIDE_LABEL=13;
export const labelSize=(marks:Mark[])=>Math.max(...marks.map(mark=>mark.kind==='words'&&mark.face==='tree'&&mark.halo?mark.size*opticalSize('tree'):0),1);

/** A line that ends in the middle of a paragraph is a space to TeX. */
const sealed=(lines:string)=>/^%|%$|^\\begin\{tikzpicture/.test(lines)?lines:lines+'%';
/** A file that compiles by itself and can be read into a figure of a paper. */
export function figureFile(marks:Mark[],{sentence,name,credit}:About):string{
  const fonts=new Fonts(sentence),unit=LABEL/labelSize(marks),tree=picture(marks,unit,fonts),[left,,right]=extent(marks);
  return [
    ...engine(fonts),
    '% '+comment(sentence),
    '% '+comment(credit||'Babel')+' · https://sylvanbabel.com/',
    '%',
    '% This file compiles by itself. In a paper, load the '+(fonts.unicode?'packages tikz and fontspec':'package tikz')+' and write',
    '%   \\begin{figure}\\centering\\input{'+name+'}\\caption{...}\\end{figure}',
    '% The tree takes the typeface of the paper and never grows larger than its page.',
    ...(right-left)*unit>TEXT_WIDTH*1.35?['% It is a wide tree: \\usepackage{rotating} and a sidewaysfigure turn it on its side and print it larger.']:[],
    '\\makeatletter',
    '\\ifx\\documentclass\\@twoclasseserror\\let\\babelend\\relax\\else',
    '\\documentclass[border=6pt]{standalone}',
    ...typefaces,
    '\\usepackage{tikz}',
    '\\begin{document}\\hsize=\\maxdimen\\linewidth=\\maxdimen\\textwidth=\\maxdimen\\textheight=\\maxdimen',
    '\\def\\babelend{\\end{document}}',
    '\\fi',
    '\\makeatother',
    ...commands(fonts),
    '\\ifdefined\\babeltree\\else\\newsavebox\\babeltree\\fi',
    '\\begin{lrbox}{\\babeltree}%',
    tree+'%',
    '\\end{lrbox}',
    '\\ifdim\\wd\\babeltree>\\linewidth\\sbox\\babeltree{\\resizebox{\\linewidth}{!}{\\usebox\\babeltree}}\\fi',
    '% A deep tree leaves room for its caption, on an upright page or a turned one.',
    '\\edef\\babeldepth{\\the\\dimexpr.9\\ifdim\\linewidth>\\textwidth\\textwidth\\else\\textheight\\fi\\relax}',
    '\\ifdim\\ht\\babeltree>\\babeldepth\\sbox\\babeltree{\\resizebox{!}{\\babeldepth}{\\usebox\\babeltree}}\\fi',
    '\\usebox\\babeltree',
    '\\babelend',
  ].map(sealed).join('\n')+'\n';
}

/** What a widescreen slide leaves for the tree under its titles, in points. */
export const ROOM=[430,196];
export type Slide={marks:Mark[];stage?:string;step?:string;record?:string};
/** Every step of a Replay as one slide, framed alike. */
export function slidesFile(slides:Slide[],{sentence,credit}:About):string{
  const fonts=new Fonts(sentence);
  const frame=slides.map(({marks})=>extent(marks)).reduce((a,b)=>[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[2],b[2]),Math.max(a[3],b[3])] as Box);
  const unit=Math.min(ROOM[0]/(frame[2]-frame[0]),ROOM[1]/(frame[3]-frame[1]),SLIDE_LABEL/Math.max(...slides.map(({marks})=>labelSize(marks))));
  const steps=slides.map(({marks})=>drawn(marks,unit,fonts,frame).map(({line,clip})=>scoped(clip,[line]).join('\n')));
  const {parts,slides:order}=shareParts(steps),[width,height]=sizeOf(frame,unit);
  // Replay's panel names only the relation at its own moment. The stage it
  // belongs to ends with a step that names the stage.
  const stageOf=(i:number)=>slides.slice(i).find(({stage})=>stage)?.stage??'';
  const frames=slides.map(({step,record},i)=>[
    '\\begin{frame}[t]{'+fonts.text(comment(stageOf(i)))+'}'+(step?'{'+fonts.text(comment(step))+'}':''),
    '\\babelstep{%',
    ...order[i].map(part=>parts[part].shared?'\\babeluse{'+(part+1)+'}%':'\\babeldraw{%\n'+parts[part].lines.join('\n')+'}%'),
    '}',
    ...record?['\\note{'+fonts.text(comment(record))+'}']:[],
    '\\end{frame}',
  ].join('\n'));
  return [
    ...engine(fonts),
    '% '+comment(sentence),
    '% '+comment(credit||'Babel')+' · https://sylvanbabel.com/',
    '% The notes hold the explanation of each stage: \\setbeameroption{show notes} prints them.',
    '\\documentclass[aspectratio=169]{beamer}',
    ...typefaces,
    '\\usepackage{tikz}',
    '\\usefonttheme{serif}',
    '\\setbeamertemplate{navigation symbols}{}',
    ...commands(fonts),
    '\\setbeamercolor{frametitle}{fg=babelleaf}\\setbeamercolor{framesubtitle}{fg=babelgrey}',
    '\\setbeamerfont{frametitle}{shape=\\itshape,size=\\normalsize}\\setbeamerfont{framesubtitle}{size=\\footnotesize}',
    '% A part is drawn once and used by every slide that shows it.',
    '\\newcommand\\babelpicture[1]{\\begin{tikzpicture}[x=1pt,y=1pt]\\useasboundingbox (0,0) rectangle ('+width+','+height+');#1\\end{tikzpicture}}',
    '\\newcommand\\babelpart[2]{\\expandafter\\newsavebox\\csname babel part #1\\endcsname\\expandafter\\sbox\\csname babel part #1\\endcsname{\\babelpicture{#2}}}',
    '\\newcommand\\babeluse[1]{\\rlap{\\expandafter\\usebox\\csname babel part #1\\endcsname}}',
    '\\newcommand\\babeldraw[1]{\\rlap{\\babelpicture{#1}}}',
    '% Titles of one line or three leave the tree where it stands.',
    '\\setbeamertemplate{frametitle}{\\vbox to 42pt{\\vskip8pt\\usebeamerfont{frametitle}\\insertframetitle\\par{\\usebeamercolor[fg]{framesubtitle}\\usebeamerfont{framesubtitle}\\insertframesubtitle\\par}\\vss}}',
    '\\newcommand\\babelstep[1]{\\noindent\\makebox[\\textwidth][c]{\\vbox to '+ROOM[1]+'pt{\\vss\\hbox to '+width+'pt{#1\\hss}\\vss}}\\par}',
    '\\begin{document}',
    ...parts.flatMap(({lines,shared},i)=>shared?['\\babelpart{'+(i+1)+'}{%',lines.join('\n')+'}']:[]),
    ...frames,
    '\\end{document}',
    '',
  ].join('\n');
}
