// The README's copy of Babel has no server. It answers the sentences of the twelve books it holds.
// The box shows its sentence as a pale guide to type over, and Analyse wakes once a sentence it can answer is there.
// Each picture in the README is a door: #sentence waits at the box, #library walks in, #book takes the first book from
// its shelf, #desk copies it.
(() => {
  const real = window.fetch.bind(window), base = location.pathname;
  const reply = (status, body) => new Response(JSON.stringify(body), {status, headers: {'Content-Type': 'application/json'}});
  const plain = s => String(s).normalize('NFC').toLowerCase().replace(/[‘’]/g, "'").replace(/[\s.?!。？！؟]+/g, ' ').trim();
  const books = real(base + 'library/crimson-hexagon.json').then(r => r.json()).then(r => r.contents);
  let known = ['The farmer ate the pig.'];
  books.then(({works}) => { known = [...known, ...works.map(w => w.sentence)]; }).catch(() => {});
  const answer = async sentence => {
    const {works, records} = await books;
    const work = works.find(w => plain(w.sentence) === plain(sentence)), payload = id => records.find(r => r.id === id).payload;
    return work ? reply(200, {...payload(work.contextId), sentence, analyses: work.analysisIds.map(payload)})
      : reply(503, {});
  };
  window.fetch = (url, options) => String(url?.url ?? url).endsWith('/api/parse') ? answer(JSON.parse(options.body).sentence) : real(url, options);

  const ready = text => !!plain(text) && known.some(s => plain(s) === plain(text));
  // Only the sentence box is limited to those sentences. The Library's own forms, a book's title and note, stay as they are.
  const form = 'form[novalidate]';
  const css = document.head.appendChild(document.createElement('style'));
  css.textContent = `.guide{position:absolute;inset:0;border:1px solid #0000;pointer-events:none;overflow:hidden;white-space:pre-wrap;color:#6ee7b799}
    .guide i{color:#0000;font-style:inherit}
    ${form} button[type=submit]{transition:filter .5s,opacity .5s,box-shadow .5s,transform .15s!important}
    ${form} button[type=submit]:disabled{opacity:.55!important;filter:saturate(.35) brightness(.6);cursor:default}
    ${form} button[type=submit]:enabled{box-shadow:0 0 38px #34d399a6}`;
  const tend = () => {
    const box = document.querySelector(form + ' textarea'), button = box?.form.querySelector('button[type=submit]');
    if (!button) return;
    let guide = box.parentElement.querySelector('.guide');
    if (!guide) {
      guide = box.parentElement.appendChild(document.createElement('div')); guide.className = 'guide'; guide.setAttribute('aria-hidden', 'true');
      box.placeholder = ''; box.setAttribute('aria-label', 'Type the sentence: ' + known[0]);
      if (door === '#sentence') box.focus();
    }
    if (guide.of !== box.value || guide.among !== known) {
      const text = guide.of = box.value, whole = known.find(s => s.toLowerCase().startsWith(text.toLowerCase())), style = getComputedStyle(box);
      guide.among = known;
      for (const k of ['fontFamily', 'fontSize', 'fontStyle', 'fontWeight', 'letterSpacing', 'lineHeight', 'padding', 'direction', 'textAlign']) guide.style[k] = style[k];
      const typed = document.createElement('i'); typed.textContent = text; guide.replaceChildren(typed);
      if (whole) guide.append(whole.slice(text.length));
    }
    if (button.disabled === ready(box.value)) button.disabled = !ready(box.value);
  };
  addEventListener('input', () => setTimeout(tend), true); setInterval(tend, 150);
  addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.shiftKey && event.target.matches?.(form + ' textarea') && !ready(event.target.value)) { event.preventDefault(); event.stopImmediatePropagation(); }
  }, true);

  // Any other address after the # is Babel's own, such as a shared tree.
  const door = ['#sentence', '#library', '#book', '#desk'].find(name => name === location.hash);
  if (door) history.replaceState(history.state, '', base);
  const hands = ['pointerdown', 'keydown'];
  const library = b => /^library/i.test(b), named = name => b => b === name;
  const walk = [library, named('Open catalogue'), named('Read The farmer ate the pig.')];
  const steps = [...({'#library': [library], '#book': walk, '#desk': [...walk, named('Edit')]}[door] ?? [])];
  if (!steps.length) return;
  const stop = () => { steps.length = 0; };
  for (const kind of hands) addEventListener(kind, stop, {once: true, capture: true});
  const timer = setInterval(() => {
    if (!steps.length) { clearInterval(timer); return; }
    const button = [...document.querySelectorAll('button')].find(b => steps[0]((b.getAttribute('aria-label') || b.innerText).trim()));
    if (!button || button.disabled || button.closest('[inert]')) return;
    const box = button.getBoundingClientRect(), top = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
    if (!top || !(button.contains(top) || top.contains(button))) return;
    steps.shift(); button.click();
  }, 120);
})();
