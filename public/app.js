// The screens, the compare control, the copy buttons, and arrow keys that move around the page the way a remote does.
const stage = document.getElementById('look');
const tabs = [...stage.querySelectorAll('[role="tab"]')];
const radios = [...stage.querySelectorAll('[role="radio"]')];
const status = document.querySelector('.status');

// ---------- Screens ----------
function choose(tab) {
  for (const t of tabs) {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  }
  load(tab);
  load(tabs[tabs.indexOf(tab) + 1]);
}

// A screen's pictures load when you head for its tab, so they're there when it opens.
function load(tab) {
  if (!tab) return;
  for (const img of document.getElementById(tab.getAttribute('aria-controls')).querySelectorAll('img')) img.loading = 'eager';
}

for (const t of tabs) {
  t.addEventListener('click', () => {
    choose(t);
    history.replaceState(null, '', '#' + t.getAttribute('aria-controls').replace(/^screen-/, ''));
  });
  t.addEventListener('pointerenter', () => load(t));
}

// A link can open on one screen: /#pin, /#player.
const linked = tabs.find((t) => t.getAttribute('aria-controls').replace(/^screen-/, '') === location.hash.slice(1));
if (linked) choose(linked);

// ---------- Without and with ----------
function show(which) {
  stage.dataset.show = which;
  for (const r of radios) {
    const on = r.dataset.show === which;
    r.setAttribute('aria-checked', String(on));
    r.tabIndex = on ? 0 : -1;
  }
  for (const img of stage.querySelectorAll('.shot')) {
    img.setAttribute('aria-hidden', String(!img.classList.contains(`shot-${which}`)));
  }
}
const other = () => (stage.dataset.show === 'with' ? 'without' : 'with');
for (const r of radios) r.addEventListener('click', () => show(r.dataset.show));
show(stage.dataset.show);

// On the picture: a click or tap swaps it; holding shows the other one until you let go.
let held = null;
let peeking = false;
let base = null;
stage.addEventListener('pointerdown', (e) => {
  if (!e.target.closest('.frame') || e.button !== 0) return;
  base = stage.dataset.show;
  peeking = false;
  clearTimeout(held);
  held = setTimeout(() => {
    peeking = true;
    stage.dataset.show = other();
  }, 250);
});
stage.addEventListener('pointerup', (e) => {
  if (base === null || !e.target.closest('.frame')) return end();
  clearTimeout(held);
  show(peeking ? base : base === 'with' ? 'without' : 'with');
  base = null;
});
stage.addEventListener('pointercancel', end);
stage.addEventListener('pointerleave', end);
stage.addEventListener('contextmenu', (e) => e.target.closest('.frame') && e.preventDefault());
function end() {
  clearTimeout(held);
  if (base !== null) show(base);
  base = null;
}

// ---------- Copy ----------
let sheet = null;
for (const b of document.querySelectorAll('[data-copy]')) {
  b.addEventListener('click', async () => {
    const label = b.textContent;
    try {
      let text;
      if (b.dataset.copy === 'sheet') {
        sheet ??= await fetch('/tv.css').then((r) => (r.ok ? r.text() : Promise.reject(r.status)));
        text = sheet;
      } else {
        text = document.getElementById(b.dataset.copy).textContent.trim();
      }
      await navigator.clipboard.writeText(text);
      b.textContent = 'Copied';
      status.textContent = b.dataset.copy === 'sheet' ? 'The sheet is copied.' : 'The address is copied.';
    } catch {
      b.textContent = 'Copy failed';
      status.textContent = 'Copying didn’t work. Select it and copy it yourself.';
    }
    setTimeout(() => (b.textContent = label), 2000);
  });
}

// ---------- Arrow keys, as on a TV ----------
// Left and Right walk a row of tabs or the compare control, choosing as they go; past a row's end, and for Up and Down,
// the nearest thing in that direction on screen gets the white.
const KEYS = {ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0]};

function focusables() {
  return [...document.querySelectorAll('a[href], button')].filter((el) => {
    if (el.closest('[hidden]')) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden';
  });
}

// The next row in that direction first, then whatever in it sits closest to where you are.
function nearest(from, [dx, dy]) {
  const a = from.getBoundingClientRect();
  const ay = a.top + a.height / 2;
  const options = [];
  for (const el of focusables()) {
    if (el === from) continue;
    // A row of tabs or radios is one stop for Up and Down: its chosen one.
    if (dy && el.tabIndex < 0) continue;
    const b = el.getBoundingClientRect();
    const by = b.top + b.height / 2;
    let along;
    let across;
    if (dy) {
      along = dy > 0 ? b.top - a.bottom : a.top - b.bottom;
      across = b.right < a.left ? a.left - b.right : b.left > a.right ? b.left - a.right : 0;
    } else {
      along = dx > 0 ? b.left - a.right : a.left - b.right;
      if (Math.abs(by - ay) > Math.max(a.height, b.height) / 2) continue;
      across = Math.abs(by - ay);
    }
    if (along >= -4) options.push({el, along: Math.max(along, 0), across});
  }
  if (!options.length) return null;
  const row = Math.min(...options.map((o) => o.along)) + 24;
  return options.filter((o) => o.along <= row).sort((p, q) => p.across - q.across || p.along - q.along)[0].el;
}

function go(el) {
  el.focus({preventScroll: true});
  el.scrollIntoView({block: 'nearest', inline: 'nearest'});
  const r = el.getBoundingClientRect();
  if (r.top < 80) window.scrollBy({top: r.top - 80});
  else if (r.bottom > innerHeight - 80) window.scrollBy({top: r.bottom - innerHeight + 80});
}

document.addEventListener('keydown', (e) => {
  const dir = KEYS[e.key];
  if (!dir || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
  let here = document.activeElement;
  if (!here || here === document.body) {
    // Nothing chosen yet: start on what's in view, as a TV app starts on its first row.
    here = focusables().find((el) => {
      const r = el.getBoundingClientRect();
      return r.top >= 0 && r.bottom <= innerHeight && el.tabIndex >= 0;
    });
    if (!here) return;
    e.preventDefault();
    go(here);
    return;
  }
  const row = here.matches('[role="tab"]') ? tabs : here.matches('[role="radio"]') ? radios : null;
  if (row && dir[0]) {
    const next = row[row.indexOf(here) + dir[0]];
    if (next) {
      e.preventDefault();
      go(next);
      next.click();
      return;
    }
  }
  const target = nearest(here, dir);
  e.preventDefault();
  if (target) go(target);
  else if (dir[1] < 0) window.scrollTo({top: 0});
  else if (dir[1] > 0) window.scrollTo({top: document.documentElement.scrollHeight});
});
