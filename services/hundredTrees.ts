import type { ParseBundle } from '../types.ts';
import type { Book, Gallery } from './libraryShelf.ts';
import type { Term } from './libraryVocabulary.ts';
import type { TreeBankEntrySummary } from './treeBankStore.ts';

// A gallery of a hundred finished trees that belongs to the building, not to
// the reader. Its books are files on the site and never enter the browser's
// storage, so they cannot delay a save, fill a backup or appear among the
// reader's own trees. The list arrives after the Library has opened, and a
// tree only when somebody takes it down. scripts/buildHundredTrees.mjs binds
// them.
export const HUNDRED:Gallery={id:'gallery-hundred',name:'Hexagon of Tongues',number:100};
export const HUNDRED_BOOK='hundred-';
export const HUNDRED_FOLDER='/library/hundred/';
export const inHundred=(id:string)=>id.startsWith(HUNDRED_BOOK);

async function read<T>(file:string):Promise<T>{
  const response=await fetch(HUNDRED_FOLDER+file+'.json');
  if(!response.ok)throw new Error(`This tree could not be fetched (${response.status}). Try again.`);
  return response.json();
}

// The books keep one identity for the life of the page. A return from Replay
// finds them at once, and the search remembers what it has read of them.
let shelved:Book[]=[];
let arriving:Promise<Book[]>|undefined;
export const hundredShelved=()=>shelved;
export function shelveHundred(){
  return arriving??=read<Book[]>('catalogue').then(books=>shelved=books,error=>{arriving=undefined;throw error;});
}

export async function readHundred(id:string){
  const saved=await read<{entry:TreeBankEntrySummary;bundle:ParseBundle}>(id.slice(HUNDRED_BOOK.length));
  if(saved.entry.id!==id)throw new Error('Another tree is at this address.');
  return {...saved,view:'tree' as const,replayStep:null,abstractionMode:false};
}

let words:Promise<Map<string,Term[]>>|undefined;
export function hundredTerms(){
  return words??=read<Record<string,Term[]>>('terms').then(terms=>new Map(Object.entries(terms)),error=>{words=undefined;throw error;});
}
