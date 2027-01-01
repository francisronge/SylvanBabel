// Whether an edit to an interface file changed nothing but colours. Such an
// edit cannot move, rename or break a control, so CI needs its contrast tests
// and a build, not the browser specs that reach the file.

const PALETTE = '(?:(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\\d{2,3}|white|black|transparent|current)';
const VALUE = '(?:#[\\da-fA-F]{3,8}\\b|(?:rgb|hsl)a?\\([^()]*\\))';
const PROPERTY = '(?:bg|text|from|via|to|border(?:-[xytrblse])?|ring(?:-offset)?|outline|fill|stroke|decoration|caret|accent|divide|placeholder)';
const UTILITY = `${PROPERTY}-(?:${PALETTE}|\\[${VALUE}\\])(?:/(?:\\d+|\\[[\\d.]+%?\\]))?|bg-gradient-to-[trbl]{1,2}`;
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

/** The source without its colour classes, and without the spaces that set them apart. */
function withoutColourClasses(source, classes) {
  const own = classes.length ? `|${classes.join('|')}` : '';
  const token = `(?:[\\w-]+:)*(?:${UTILITY}${own})(?![\\w/:\\[-])`;
  return source.replace(new RegExp(`(^|['"\`\\s])${token}(?:\\s+${token})*(\\s*)(?=(['"\`])|)`, 'gm'),
    (_, before, _after, quote) => /\s/.test(before) && quote ? '' : before);
}

function withoutColourValues(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/([^{};]+)\{([^{}]*)\}/g, (rule, selector, body) =>
    JUDGED_SELECTOR.test(selector) ? rule : `${selector}{${body.split(';').map(part =>
      PAINT.test(part.slice(0, part.indexOf(':')).trim()) ? part.replace(new RegExp(VALUE, 'g'), 'colour') : part).join(';')}}`);
}

/** True when `before` and `after` are the same file apart from its colours. */
export function onlyColoursChanged(file, before, after, classes = []) {
  if (typeof before !== 'string' || typeof after !== 'string' || JUDGED_IN_BROWSER.test(file)) return false;
  if (file === 'styles.css') return withoutColourValues(before) === withoutColourValues(after);
  return /\.tsx$/.test(file) && withoutColourClasses(before, classes) === withoutColourClasses(after, classes);
}
