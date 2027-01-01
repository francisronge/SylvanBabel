// Whether an edit to an interface file changed nothing but its look: colours,
// type, spacing, size and the words on screen. Such an edit leaves everything
// the interface does alone, so scripts/ciChangeScope.mjs asks nothing of it.

const PALETTE = '(?:(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\\d{2,3}|white|black|transparent|current)';
const VALUE = '(?:#[\\da-fA-F]{3,8}\\b|(?:rgb|hsl)a?\\([^()]*\\))';
const PROPERTY = '(?:bg|text|from|via|to|border(?:-[xytrblse])?|ring(?:-offset)?|outline|fill|stroke|decoration|caret|accent|divide|placeholder)';
const UTILITY = `${PROPERTY}-(?:${PALETTE}|\\[${VALUE}\\])(?:/(?:\\d+|\\[[\\d.]+%?\\]))?|bg-gradient-to-[trbl]{1,2}`;
const SIZE = '(?:\\d+(?:\\.\\d+)?(?:/\\d+)?|px|auto|full|none|\\[[\\w.%()+*/,-]+\\])';
const NAMED = '(?:xs|sm|md|lg|[2-9]?xl|base|none|full|tight(?:er)?|snug|normal|relaxed|loose|wide(?:r|st)?)';
// Nothing here hides, stacks, positions or disables a control.
const LOOK = [
  `-?(?:p|m)[xytrbl]?-${SIZE}`, `(?:gap|space)(?:-[xy])?-${SIZE}`, `(?:min-|max-)?[wh]-(?:${SIZE}|${NAMED})`,
  `(?:text|leading|tracking|rounded(?:-[trbl]{1,2})?)-(?:${NAMED}|${SIZE})`, 'rounded', 'border(?:-[xytrbl])?(?:-\\d)?',
  'font-(?:thin|light|normal|medium|semibold|bold|extrabold|black)', 'text-(?:left|center|right|balance|pretty)',
  'serif', 'mono', 'italic', 'not-italic', 'uppercase', 'normal-case', `shadow(?:-(?:${NAMED}|inner|\\[[^\\]\\s]+\\]))?`
].join('|');
const PAINT = /^(?:color|background|background-color|background-image|border(?:-(?:top|right|bottom|left))?-color|fill|stroke)$/;

// The specs read colours from the tree, the Library and its notes.
const JUDGED_IN_BROWSER = /^components\/(?:library|annotations|renderer)\/|^components\/(?:Async|Lazy)?TreeVisualizer\.tsx$/;
const JUDGED_SELECTOR = /\.(?:lib|ann|babel)\b|\[data-/;

const rules = css => [...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{};]+)\{([^{}]*)\}/g)]
  .map(([, selector, body]) => ({ selector: selector.trim(), body }));
const declarations = body => body.split(';').map(part => part.trim()).filter(Boolean)
  .map(part => [part.slice(0, part.indexOf(':')).trim(), part]);

/** Classes of our own, such as `.moss-gradient`, whose every rule only sets a colour. */
export function colourClasses(css) {
  const painted = new Map();
  for (const { selector, body } of rules(css)) {
    const paints = declarations(body).every(([name]) => PAINT.test(name));
    for (const [, name] of selector.matchAll(/\.([\w-]+)/g)) painted.set(name, (painted.get(name) ?? true) && paints);
  }
  return [...painted].filter(([, paints]) => paints).map(([name]) => name);
}

/** The source without the classes in `utilities`, and without the spaces that set them apart. */
function withoutClasses(source, utilities) {
  const token = `(?:(?:[\\w-]+|\\[[^\\]\\s]+\\]):)*(?:${utilities})(?![\\w/:.\\[-])`;
  return source.replace(new RegExp(`(^|['"\`\\s])${token}(?:\\s+${token})*(\\s*)(?=(['"\`])|)`, 'gm'),
    (_, before, _after, quote) => /\s/.test(before) && quote ? '' : before);
}

function withoutColourValues(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/([^{};]+)\{([^{}]*)\}/g, (rule, selector, body) =>
    JUDGED_SELECTOR.test(selector) ? rule : `${selector}{${body.split(';').map(part =>
      PAINT.test(part.slice(0, part.indexOf(':')).trim()) ? part.replace(new RegExp(VALUE, 'g'), 'colour') : part).join(';')}}`);
}

// Words between an opening and a closing tag. Code cannot stand before "</".
const withoutWording = source => source.replace(/(?<!=)>[^<>{}]*[^<>{}\s][^<>{}]*<\//g, '>words</');

/** True when `before` and `after` are the same file apart from its look. With
 * `coloursOnly`, for a component whose size Replay measures, only colours count. */
export function onlyLookChanged(file, before, after, { classes = [], coloursOnly = false } = {}) {
  if (typeof before !== 'string' || typeof after !== 'string' || JUDGED_IN_BROWSER.test(file)) return false;
  if (file === 'styles.css') return withoutColourValues(before) === withoutColourValues(after);
  if (!file.endsWith('.tsx')) return false;
  const strip = coloursOnly ? source => withoutClasses(source, [UTILITY, ...classes].join('|'))
    : source => withoutWording(withoutClasses(source, [UTILITY, LOOK, ...classes].join('|')));
  return strip(before) === strip(after);
}
