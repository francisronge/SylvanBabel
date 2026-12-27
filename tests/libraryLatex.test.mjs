import assert from 'node:assert/strict';
import test from 'node:test';
import { figureFile, Fonts, shareParts, slidesFile } from '../components/library/tikz.ts';
import { paperSpacing, WORD_SIZE } from '../components/library/paperSpacing.ts';
import { TERMINAL_LABEL } from '../replay/rendererMetrics.ts';
import { attachIndices, settle, stopShort } from '../components/library/paperMarks.ts';

const ink = {name:'text',opacity:1};
const words = (text,x,more={}) => ({kind:'words',at:[x,100],anchor:'middle',size:20,width:60,face:'tree',halo:4,ink,
  runs:[{text,italic:false,ink}],boxes:[[x-30,85,x+30,105]],...more});
const line = (from,to) => ({kind:'shape',d:[['M',from],['L',to]],stroke:{name:'bark',opacity:1,width:2}});
const balanced = tex => {
  const open=[];
  for(const [,kind,name] of tex.matchAll(/\\(begin|end)\{(\w+)\}/g)){
    if(kind==='begin')open.push(name);
    // The figure closes its own document through a macro.
    else if(name!=='document')assert.equal(open.pop(),name);
  }
  const depth=tex.replace(/\\[\\{}%]/g,'').replace(/%.*$/gm,'');
  assert.equal(depth.split('{').length,depth.split('}').length,'every brace closes');
};

test('a label prints as it was written, whatever TeX makes of its characters',()=>{
  const set = value => new Fonts(value).text(value);
  assert.equal(set('50% of A_B & #1 {x}'),'50\\% of A\\_B \\& \\#1 \\{x\\}');
  assert.equal(set('[CASE 2: --]'),'[CASE 2: -{}-]','two hyphens are not a dash');
  assert.equal(set('"a" and \'b\', John\'s v\''),'“a” and ‘b’, John\'s v\'');
  assert.equal(set('t₁ → vP'),'t\\textsubscript{1} \\ensuremath{\\rightarrow} vP');
});

test('letters the paper\'s typeface lacks bring a face of their own, and only those',()=>{
  const set = value => {const fonts=new Fonts(value);return [fonts.text(value),fonts.unicode,[...fonts.used].map(face=>face.name)];};
  assert.deepEqual(set('O menino viu'),['O menino viu',false,[]],'pdfLaTeX is enough for Latin letters');
  assert.deepEqual(set('ما قرأت')[2],['babelarabic']);
  assert.match(set('ما قرأت')[0],/^\\babelrtl\{\\babelarabic ما قرأت\}$/,'one phrase keeps its reading order');
  assert.match(set('قرأ₁')[0],/^\\textsubscript\{1\}\\babelrtl/,'its number stands on the left, as in Replay');
  assert.deepEqual(['买书','買書','猫が','책을'].map(value=>set(value)[2][0]),['babelhan','babelkana','babelkana','babelhangul'],
    'characters are drawn as the language of the sentence draws them');
  assert.deepEqual(set('ʃt̪')[2],['babelother']);
});

test('a line stops where words stand and goes on after them',()=>{
  const cut=stopShort(line([0,0],[100,0]),[{boxes:[[40,-5,60,5]],reach:4}]);
  assert.equal(cut.length,2);
  assert.ok(Math.abs(cut[0].d.at(-1)[1][0]-35)<.1&&Math.abs(cut[1].d[0][1][0]-65)<.1);
  assert.deepEqual(stopShort(line([0,20],[100,20]),[{boxes:[[40,-5,60,5]],reach:4}])[0].d,line([0,20],[100,20]).d);
});

test('a strike through a small word leaves the word readable',()=>{
  const strike=width=>({...line([65,95],[135,95]),stroke:{name:'leaf',opacity:1,width}});
  const [,thin]=settle([words('DP',100),strike(4)]);
  assert.ok(thin.stroke.width<=20*.07);
  assert.deepEqual(settle([words('DP',100),strike(1)])[1],strike(1),'a strike in proportion stays as it is');
});

test('a sliver of line between two words is left out',()=>{
  const at=(l,r)=>({boxes:[[l,-5,r,5]],reach:0});
  assert.equal(stopShort({...line([0,0],[100,0])},[at(20,40),at(45,60)]).length,2);
  assert.equal(stopShort({...line([0,0],[100,0])},[at(20,40),at(60,70)]).length,3,'a stretch long enough to see stays');
});

test('an index letter is printed on the label it was painted beside, never on a nearer one',()=>{
  const words=(text,x,fields)=>({kind:'words',at:[x,0],anchor:'middle',size:50,width:60,runs:[{text,italic:true,ink}],ink,halo:0,boxes:[],face:'tree',...fields});
  const printed=attachIndices([words('i',142,{anchor:'start',size:24,width:8,at:[142,20],beside:'terminal a'}),words('him',100,{label:'terminal a'}),words('her',110,{label:'terminal b'})]);
  assert.deepEqual(printed.map(mark=>mark.runs.map(run=>run.text).join('')),['himi','her']);
  const apart=[words('him',100,{label:'terminal a'}),words('i',142,{anchor:'start',size:24,width:8,at:[142,20],beside:'terminal c'})];
  assert.deepEqual(attachIndices(apart),apart,'a letter whose label is elsewhere keeps its place');
});

test('an arrowhead stands clear of a printed label instead of hiding under it',()=>{
  // The arrow was aimed at x=132, beside the screen's letters; the printed ones reach 130 and need room.
  const head={kind:'shape',d:[['M',[140,95]],['L',[129,97]],['L',[140,99]]],head:{back:[1,0],at:'end'},stroke:{name:'leaf',opacity:1,width:1}};
  const [,arrow,tip]=settle([words('DP',100),line([300,97],[129,97]),head]);
  const [x]=tip.d[1][1];
  assert.ok(x>130&&x<140,'the tip clears the letters: '+x);
  assert.equal(tip.d[0][1][0]-x,11,'the head keeps its shape');
  assert.ok(Math.abs(arrow.d.at(-1)[1][0]-x)<.01,'its line still ends at the tip');
});

test('a faded letter on a bright word keeps its own strength',()=>{
  const file=figureFile([words('she',100,{runs:[{text:'she',italic:true,ink},{text:'j',italic:true,ink:{name:'leaf',opacity:.45},small:'below',hanging:true}]})],{sentence:'She slept.'});
  assert.match(file,/\\babelshade\{0\.45\}\{1\}\{/);
});

test('slides that share parts still show every mark of every step in its order',()=>{
  const steps=[['a','b'],['a','b','c'],['a','x','b','c'],['a','x','b','c','c'],['b','a'],[]];
  const {parts,slides}=shareParts(steps);
  assert.deepEqual(slides.map(slide=>slide.flatMap(part=>parts[part].lines)),steps);
  const long=Array.from({length:30},(_,i)=>'mark '+i);
  const grown=shareParts([long,[...long,'new'],[...long,'new','newer']]);
  assert.equal(grown.parts.length,3,'what stays together is drawn once');
});

test('a tree wider than its page stands closer together, down to where words would touch',()=>{
  assert.equal(WORD_SIZE,TERMINAL_LABEL.fontSize,'the page is measured in the words the renderer paints');
  // Two words this far apart, in the units Replay lays a tree out in.
  const tree=(across,down=400)=>[words('Mia',0,{size:56}),words('left',across,{size:56,at:[across,down]})];
  assert.equal(paperSpacing(tree(2000),'FIGURE'),undefined,'a tree that fits keeps its spacing');
  const wide=paperSpacing(tree(5000),'FIGURE');
  assert.ok(wide>120&&wide<250,String(wide));
  assert.equal(paperSpacing(tree(40000),'FIGURE'),120);
  assert.ok(paperSpacing(tree(5000,3000),'SLIDES')===undefined,'a deep tree already sets the size of its slide');
});

test('the files are whole: a figure names its sentence and slides name each step\'s stage',()=>{
  const marks=[line([0,0],[0,80]),words('Mia',0)];
  const figure=figureFile(marks,{sentence:'Mia left.',name:'babel-mia-left'});
  balanced(figure);
  assert.match(figure,/^% Mia left\./);
  assert.match(figure,/\\input\{babel-mia-left\}/);
  const slides=slidesFile([
    {marks,step:'Select Mia',stage:'Build the subject'},
    {marks:[...marks,words('left',90)],step:'Agree'},
    {marks:[...marks,words('left',90)],stage:'Finish',record:'Why 100% of it moved.'},
  ],{sentence:'Mia left.'});
  balanced(slides);
  assert.deepEqual([...slides.matchAll(/\\begin\{frame\}\[t\](.*)/g)].map(match=>match[1]),
    ['{Build the subject}{Select Mia}','{Finish}{Agree}','{Finish}']);
  assert.match(slides,/\\note\{Why 100\\% of it moved\.\}/);
  assert.equal(slides.split('{\\babelfit').length-1,2,'a word that stays is written once');
});
