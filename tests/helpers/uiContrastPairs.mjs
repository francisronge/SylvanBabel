import { LIBRARY_CONTRAST_PAIRS } from './libraryContrast.mjs';

// Every text and control color of the app's own interface (not the tree
// renderer), with the background it is painted on. `snippet` is the class text
// in `file` that sets the color, so the table cannot drift from the code.
// Backgrounds use the lightest point of the page gradient, so a pair that passes
// here passes everywhere on the page. Disabled controls are exempt (WCAG 1.4.3)
// and are not listed. `min` is 4.5 for text, 3 for large text (24px, or 18.66px
// bold) and for icons that alone identify a control (WCAG 1.4.11).

const SHELL = ['#03100c', 'rgba(16,185,129,0.1)', 'rgba(16,185,129,0.05)', 'rgba(6,95,70,0.07)', 'rgba(16,185,129,0.03)'];
const HEADER = [...SHELL, 'black/60'];
const GLASS = [...SHELL, 'black/60'];
const FOOTER = [...SHELL, 'black/80'];
const REPLAY_PANEL = ['#04140e', 'rgba(2,8,6,0.96)'];
const TREE = ['#04140e'];
const FAILURE = [...GLASS, 'rose-500/10'];
// The model menu paints its accent at 0x1f/255 alpha behind accent-colored text.
const accent = color => ({ fg: `[${color}]`, bg: [...HEADER, `[${color}]/[${(0x1f / 255).toFixed(4)}]`] });

const TEXT = 4.5, LARGE = 3, ICON = 3;

export const UI_CONTRAST_PAIRS = [
  // Header
  { where: 'Header subtitle "Generative Grammar Arboretum"', file: 'components/workspace/BabelTitle.tsx', snippet: 'text-emerald-500/80 leading-none', fg: 'emerald-500/80', bg: HEADER, min: TEXT },
  // Workspace
  { where: 'Public: Library label, closed', file: 'components/workspace/TreeBankBranch.tsx', snippet: "'text-emerald-50/85 group-hover:text-white'", fg: 'emerald-50/85', bg: HEADER, min: TEXT },
  { where: 'Public: parse progress in the library', file: 'components/workspace/TreeBankBranch.tsx', snippet: 'text-emerald-200 text-[11px] leading-none', fg: 'emerald-200', bg: HEADER, min: TEXT },
  { where: 'Public: title while the Library is open', file: 'components/workspace/BabelTitle.tsx', snippet: "'text-white/50'", fg: 'white/50', bg: HEADER, min: TEXT },
  { where: 'Public: "Press F for fullscreen" hint', file: 'publicApp/PublicApp.tsx', snippet: 'tracking-wide text-emerald-100/70', fg: 'emerald-100/70', bg: TREE, min: TEXT },
  { where: 'Parse selector, unselected', file: 'components/workspace/WorkspaceStates.tsx', snippet: "'text-white/60 hover:text-emerald-300'", fg: 'white/60', bg: [...SHELL, 'black/50'], min: TEXT },
  { where: 'Parse selector, selected', file: 'components/workspace/WorkspaceStates.tsx', snippet: "'moss-gradient text-white border border-emerald-400/50'", fg: 'white', bg: ['#065f46'], min: TEXT },
  { where: 'Loading: "Deep Parsing … Structures"', file: 'components/workspace/WorkspaceStates.tsx', snippet: 'text-emerald-500/75 font-black uppercase text-[9px]', fg: 'emerald-500/75', bg: [...SHELL, 'rgba(2,8,6,0.95)'], min: TEXT },
  { where: 'Waiting tree: the sentence', file: 'components/workspace/WaitingTree.tsx', snippet: 'leading-snug text-emerald-50 text-center', fg: 'emerald-50', bg: [...SHELL, 'rgba(2,8,6,0.95)'], min: TEXT },
  { where: 'Waiting tree: "Usually about a minute…"', file: 'components/workspace/WaitingTree.tsx', snippet: 'leading-relaxed text-emerald-300/90 text-center', fg: 'emerald-300/90', bg: [...SHELL, 'rgba(2,8,6,0.95)'], min: TEXT },
  { where: 'Waiting and failure trees: branches', file: 'components/workspace/syntaxTreeArt.ts', snippet: "export const BARK = '#c9a46a'", fg: '#c9a46a', bg: [...SHELL, 'rgba(2,8,6,0.95)'], min: ICON },
  { where: 'Failure screen: the sentence', file: 'components/workspace/FailureScreen.tsx', snippet: 'leading-snug text-emerald-50 max-w-xl', fg: 'emerald-50', bg: [...SHELL, 'rgba(2,8,6,0.95)'], min: TEXT },
  { where: 'Failure screen: what happened', file: 'components/workspace/FailureScreen.tsx', snippet: 'leading-tight text-emerald-50', fg: 'emerald-50', bg: [...SHELL, 'rgba(2,8,6,0.95)'], min: TEXT },
  { where: 'Failure screen: why, and what to do', file: 'components/workspace/FailureScreen.tsx', snippet: 'leading-relaxed text-emerald-300/90', fg: 'emerald-300/90', bg: [...SHELL, 'rgba(2,8,6,0.95)'], min: TEXT },
  { where: 'Failure screen: first action ("Try again", "Open the Library")', file: 'components/workspace/FailureScreen.tsx', snippet: 'bg-[#a7f3d0] text-[#04261b]', fg: '[#04261b]', bg: ['#a7f3d0'], min: TEXT },
  { where: 'Failure screen: second action ("Edit sentence")', file: 'components/workspace/FailureScreen.tsx', snippet: 'text-[#a7f3d0] border border-[#a7f3d0]/45', fg: '[#a7f3d0]', bg: [...SHELL, 'rgba(2,8,6,0.95)'], min: TEXT },
  { where: 'Failure screen: second action border', file: 'components/workspace/FailureScreen.tsx', snippet: 'border-[#a7f3d0]/45', fg: '[#a7f3d0]/45', bg: [...SHELL, 'rgba(2,8,6,0.95)'], min: ICON },
  { where: 'Public: Privacy notice', file: 'styles.css', snippet: 'color: #6e897c', fg: '#6e897c', bg: ['#062018'], min: TEXT },
  { where: 'Public: Privacy link', file: 'styles.css', snippet: 'color: #7d9d90', fg: '#7d9d90', bg: ['#062018'], min: TEXT },
  { where: 'Public: slash in the parse counter', file: 'publicApp/parseBough.css', snippet: 'font-style: normal; color: #78a693;', fg: '#78a693', bg: ['#062018'], min: TEXT },
  { where: 'Empty workspace: "Type a sentence…"', file: 'components/workspace/WorkspaceStates.tsx', snippet: 'text-emerald-500/85 font-black uppercase text-[9px] md:text-[10px] tracking-[0.5em] md:tracking-[0.8em]', fg: 'emerald-500/85', bg: SHELL, min: TEXT },

  // Sentence console
  { where: 'Sentence text', file: 'components/workspace/SentenceForm.tsx', snippet: 'text-emerald-50 serif italic', fg: 'emerald-50', bg: [...GLASS, 'black/40'], min: TEXT },
  { where: 'Sentence placeholder', file: 'components/workspace/SentenceForm.tsx', snippet: 'placeholder:text-emerald-500/75', fg: 'emerald-500/75', bg: [...GLASS, 'black/40'], min: TEXT },
  // Footer
  // View failure notice
  { where: 'View failure title', file: 'components/workspace/FailureScreen.tsx', snippet: '<p role="alert" className="serif text-[22px] md:text-[24px] md:roomy:text-[34px] leading-tight text-emerald-50">', fg: 'emerald-50', bg: SHELL, min: TEXT },
  { where: 'View failure message', file: 'components/workspace/FailureScreen.tsx', snippet: 'leading-relaxed text-emerald-300/90 max-w-[24rem] md:roomy:max-w-[32rem]', fg: 'emerald-300/90', bg: SHELL, min: TEXT },
  { where: 'View failure details', file: 'components/ViewErrorBoundary.tsx', snippet: 'text-[13px] text-emerald-100/60', fg: 'emerald-100/60', bg: SHELL, min: TEXT },

  // Generation failure panel
  { where: 'Failure panel text', file: 'components/FailurePanel.tsx', snippet: 'px-4 py-3 text-xs text-rose-300', fg: 'rose-300', bg: FAILURE, min: TEXT },
  { where: 'Failure message', file: 'components/FailurePanel.tsx', snippet: 'serif italic text-rose-200', fg: 'rose-200', bg: FAILURE, min: TEXT },
  { where: 'Failure field names (Class, Rule …)', file: 'components/FailurePanel.tsx', snippet: 'text-rose-400/80', fg: 'rose-400/80', bg: FAILURE, min: TEXT },
  { where: 'Failure raw output', file: 'components/FailurePanel.tsx', snippet: 'text-rose-100/80', fg: 'rose-100/80', bg: [...FAILURE, 'black/20'], min: TEXT },
  { where: 'Failure download buttons', file: 'components/FailurePanel.tsx', snippet: 'bg-rose-500/15 px-3 py-2 font-black uppercase tracking-widest text-[9px] text-rose-100', fg: 'rose-100', bg: [...FAILURE, 'rose-500/15'], min: TEXT },
  { where: 'Failure dismiss icon', file: 'components/FailurePanel.tsx', snippet: 'p-1.5 text-rose-300/70', fg: 'rose-300/70', bg: FAILURE, min: ICON },
  { where: 'Failed output inspection text', file: 'components/FailurePanel.tsx', snippet: 'bg-[#06130e] p-4 text-emerald-100', fg: 'emerald-100', bg: ['#06130e'], min: TEXT },
  { where: 'Failed output inspection warnings', file: 'components/FailedOutputInspection.tsx', snippet: 'text-xs text-amber-200', fg: 'amber-200', bg: ['#06130e'], min: TEXT },

  // Replay panel and header
  { where: 'Replay Prev, Next and Fit icons', file: 'components/ReplayPanel.tsx', snippet: 'text-white/75 enabled:hover:text-white', fg: 'white/75', bg: REPLAY_PANEL, min: ICON },
  { where: 'Replay star, kept', file: 'components/ReplayPanel.tsx', snippet: "const KEPT = '#c9a46a'", fg: '#c9a46a', bg: REPLAY_PANEL, min: ICON },
  { where: 'Replay Play and Pause icon', file: 'components/ReplayPanel.tsx', snippet: 'bg-emerald-200 text-[#052e1f]', fg: '#052e1f', bg: ['emerald-200'], min: ICON },
  { where: 'Replay detail labels', file: 'components/ReplayPanel.tsx', snippet: 'text-emerald-300/90', fg: 'emerald-300/90', bg: REPLAY_PANEL, min: TEXT },
  { where: 'Replay detail text', file: 'components/ReplayPanel.tsx', snippet: 'text-white/88', fg: 'white/88', bg: REPLAY_PANEL, min: TEXT },
  { where: 'Replay relation values and Stage Record', file: 'components/ReplayPanel.tsx', snippet: 'text-white/85 whitespace-pre-line', fg: 'white/85', bg: REPLAY_PANEL, min: TEXT },
  { where: 'Replay relation values', file: 'components/ReplayPanel.tsx', snippet: 'text-emerald-50 whitespace-pre-wrap border-l', fg: 'emerald-50', bg: REPLAY_PANEL, min: TEXT },
  { where: 'Replay construction line beside the heading', file: 'components/ReplayPanel.tsx', snippet: 'text-[12px] text-emerald-300/90', fg: 'emerald-300/90', bg: REPLAY_PANEL, min: TEXT },
  { where: 'Replay stage statement', file: 'components/ReplayPanel.tsx', snippet: 'leading-snug text-emerald-300/90', fg: 'emerald-300/90', bg: REPLAY_PANEL, min: TEXT },
  { where: 'Replay workspace names WS and LA', file: 'components/ReplayWorkspace.tsx', snippet: 'text-[15px] text-emerald-300', fg: 'emerald-300', bg: REPLAY_PANEL, min: TEXT },
  { where: 'Replay step count', file: 'components/ReplayPanel.tsx', snippet: 'font-black uppercase text-emerald-500 tabular-nums', fg: 'emerald-500', bg: REPLAY_PANEL, min: TEXT },
  { where: 'Replay workspace words', file: 'components/ReplayWorkspace.tsx', snippet: "'text-white/55' : 'text-emerald-50'", fg: 'emerald-50', bg: REPLAY_PANEL, min: TEXT },
  { where: 'Replay workspace silent words', file: 'components/ReplayWorkspace.tsx', snippet: "node.silent ? 'text-white/55'", fg: 'white/55', bg: REPLAY_PANEL, min: TEXT },
  { where: 'Replay workspace category labels', file: 'components/ReplayWorkspace.tsx', snippet: "marked ? '' : 'text-white/85'", fg: 'white/85', bg: REPLAY_PANEL, min: TEXT },
  { where: 'Replay header title', file: 'components/TreeVisualizer.tsx', snippet: "sentenceCheck ? 'text-amber-400' : 'text-emerald-500'", fg: 'emerald-500', opacity: 0.75, bg: TREE, min: TEXT },
  { where: 'Replay header title, invalid analysis', file: 'components/TreeVisualizer.tsx', snippet: "sentenceCheck ? 'text-amber-400' : 'text-emerald-500'", fg: 'amber-400', opacity: 0.75, bg: TREE, min: TEXT },
  { where: 'Sentence check line labels', file: 'components/TreeVisualizer.tsx', snippet: 'tracking-[0.3em] text-emerald-100/80', fg: 'emerald-100/80', opacity: 0.75, bg: TREE, min: TEXT },
  { where: 'Sentence check words', file: 'components/TreeVisualizer.tsx', snippet: 'serif italic text-[15px] text-emerald-50/80', fg: 'emerald-50/80', opacity: 0.75, bg: TREE, min: TEXT },
  { where: 'Sentence check words out of order', file: 'components/TreeVisualizer.tsx', snippet: "outOfOrderSpan ? 'text-amber-400'", fg: 'amber-400', opacity: 0.75, bg: TREE, min: TEXT },
  { where: 'Undrawable tree: title', file: 'components/workspace/FailureScreen.tsx', snippet: 'leading-tight text-emerald-50', fg: 'emerald-50', bg: [...TREE, 'rgba(3,19,14,0.9)'], min: TEXT },
  { where: 'Undrawable tree: message', file: 'components/workspace/FailureScreen.tsx', snippet: 'leading-relaxed text-emerald-300/90', fg: 'emerald-300/90', bg: [...TREE, 'rgba(3,19,14,0.9)'], min: TEXT },

  // Library
  ...LIBRARY_CONTRAST_PAIRS,
];
