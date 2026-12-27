import { SCREEN_SIBLING_GAP } from '../../replay/treeSpacing.ts';
import { extent, opticalSize, type Mark } from './paperMarks.ts';
import { LABEL, labelSize, ROOM, SLIDE_LABEL, TEXT_WIDTH } from './tikz.ts';

export type Page='FIGURE'|'SLIDES';
/** The type size of a tree's words, the renderer's TERMINAL_LABEL. Importing it
 * would bring the drawing's measurements into the Library. */
export const WORD_SIZE=56;
/** Sisters any closer would run their words together. */
const CLOSEST=120;
/** The part of a tree's width that its spacing does not change: words and relation boxes. */
const FIXED=650;

/**
 * A screen can be panned and a page cannot. Babel's spacing would print a wide
 * tree in letters too small to read, so on paper its sisters stand only as far
 * apart as the page allows. A tree that fits keeps the spacing it has on screen.
 * `finished` is the whole tree at that spacing.
 */
export function paperSpacing(finished:Mark[],page:Page):number|undefined{
  const letter=WORD_SIZE*opticalSize('tree'),unit=letter/labelSize(finished);
  const [left,top,right,bottom]=extent(finished),width=(right-left)*unit,depth=(bottom-top)*unit;
  const room=page==='FIGURE'?TEXT_WIDTH/LABEL*letter:Math.max(ROOM[0]/SLIDE_LABEL*letter,depth*ROOM[0]/ROOM[1]);
  if(!(width>room))return;
  return Math.max(CLOSEST,Math.round(SCREEN_SIBLING_GAP*(room-FIXED)/(width-FIXED)));
}
