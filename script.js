/* Lens switcher: highlights the work that fits one area (AI, Research,
   Full-stack, Testing) and rewrites the diff's added line to match.
   Without this script every item simply shows. */

const LENSES = {
  all:          { name: 'All',        line: 'writes code, then tries to break it' },
  ai:           { name: 'AI',         line: 'builds AI that people actually use' },
  research:     { name: 'Research',   line: 'researches why tests lie' },
  'full-stack': { name: 'Full-stack', line: 'ships full-stack apps, sign-in to database' },
  testing:      { name: 'Testing',    line: 'breaks its own code on purpose' },
};

const buttons = document.querySelectorAll('.lens-buttons button');
const items   = document.querySelectorAll('[data-lens]:not(button)');
const addLine = document.getElementById('diff-add-text');
const status  = document.querySelector('.lens-status');

function setLens(lens, { updateUrl = true } = {}) {
  if (!LENSES[lens]) lens = 'all';

  document.documentElement.dataset.lens = lens;
  buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lens === lens)));
  addLine.textContent = LENSES[lens].line;

  let shown = 0;
  items.forEach(item => {
    const match = lens === 'all' || item.dataset.lens.split(' ').includes(lens);
    item.classList.toggle('is-faded', !match);
    if (match) shown++;
  });

  status.textContent = lens === 'all'
    ? ''
    : `Showing ${shown} of ${items.length} for ${LENSES[lens].name}`;

  if (updateUrl) {
    const url = lens === 'all' ? location.pathname + location.search : '#' + lens;
    history.replaceState(null, '', url);
  }
}

buttons.forEach(b => b.addEventListener('click', () => setLens(b.dataset.lens)));

/* A shared link such as oluwaseyisalisu.com/#ai opens on that lens. */
function lensFromHash() {
  const hash = location.hash.slice(1);
  if (LENSES[hash]) setLens(hash, { updateUrl: false });
}
window.addEventListener('hashchange', lensFromHash);
lensFromHash();
