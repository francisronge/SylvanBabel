// Local drawing proportions. Tree size and camera fitting do not select them;
// measured glyphs and branch clearance may require a larger fork.
export const TREE_ROW_HEIGHT = 220;
export const SCREEN_SIBLING_GAP = 375;
/** The least distance between sisters in this layout. A printed page asks for
 * less than the screen. Only a layout worker, which lives for one job, sets it. */
export let TREE_SIBLING_GAP = SCREEN_SIBLING_GAP;
export const setTreeSiblingGap = (gap: number) => { TREE_SIBLING_GAP = gap; };
