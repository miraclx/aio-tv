// Builds the site's screens from a folder of picture pairs, on a Mac (it uses sips):
//
//   node scripts/site.mjs <folder>
//
// The folder holds <n>-<screen>-without.png and <n>-<screen>-with.png (<n> may carry a letter: 0b-signin), the same moment
// without and with the look. site/screens.json sets the order, by the journey: each screen's group, its name, its line and a
// description of each picture. A screen with no pictures yet is left out. The pictures are
// written to public/shots as JPEG (a full size and a 960-wide one for phones), and the screens' markup goes into
// public/index.html between the "screens" markers. Re-run it whenever a picture is retaken or a pair is added.
import {execFileSync} from 'node:child_process';
import {mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const OUT = join(ROOT, 'public/shots');
const PAGE = join(ROOT, 'public/index.html');
const FULL = 1600;
const SMALL = 960;
const QUALITY = '80';

const from = process.argv[2];
if (!from) fail('Usage: node scripts/site.mjs <folder of <n>-<screen>-{without,with}.png pairs>');

const screens = JSON.parse(readFileSync(join(ROOT, 'site/screens.json'), 'utf8'));
const found = new Map();
for (const file of readdirSync(from)) {
  const m = /^(\d+)[a-z]?-([a-z0-9-]+)-(without|with)\.png$/.exec(file); // 7b-… sits after 7-…
  if (!m) continue;
  const [, n, screen, kind] = m;
  const pair = found.get(screen) ?? {n: Number(n), screen};
  pair[kind] = join(from, file);
  found.set(screen, pair);
}
const order = Object.keys(screens);
const pairs = [...found.values()].sort((a, b) => order.indexOf(a.screen) - order.indexOf(b.screen));
const problems = [];
for (const p of pairs) {
  if (!p.with || !p.without) problems.push(`${p.screen}: has only its "${p.with ? 'with' : 'without'}" picture`);
  if (!screens[p.screen]) problems.push(`${p.screen}: add its name, line and descriptions to site/screens.json`);
}
if (problems.length) fail(problems.join('\n'));
if (!pairs.length) fail(`No <n>-<screen>-{without,with}.png pairs in ${from}`);
for (const name of Object.keys(screens)) {
  if (!found.has(name)) console.warn(`note: ${name} is in site/screens.json but has no pictures yet, so it is left out`);
}

rmSync(OUT, {recursive: true, force: true});
mkdirSync(OUT, {recursive: true});
let before = 0;
let after = 0;
for (const p of pairs) {
  const sizes = {};
  for (const kind of ['without', 'with']) {
    const src = p[kind];
    const {width, height} = dimensions(src);
    const base = `${p.n}-${p.screen}-${kind}`;
    const full = Math.min(width, FULL);
    jpeg(src, join(OUT, `${base}.jpg`), full, width);
    const small = width > SMALL ? SMALL : null;
    if (small) jpeg(src, join(OUT, `${base}-${SMALL}.jpg`), small, width);
    const bytes = statSync(join(OUT, `${base}.jpg`)).size;
    const original = statSync(src).size;
    if (bytes >= original) console.warn(`note: ${base}.jpg is no smaller than its PNG`);
    before += original;
    after += bytes;
    sizes[kind] = {base, full, small, height: Math.round((height * full) / width)};
  }
  if (sizes.with.full !== sizes.without.full || sizes.with.height !== sizes.without.height) {
    fail(`${p.screen}: its two pictures differ in size; retake them at one size`);
  }
  p.sizes = sizes;
}

const markup = render(pairs);
const page = readFileSync(PAGE, 'utf8');
const start = '<!-- screens:start -->';
const end = '<!-- screens:end -->';
const i = page.indexOf(start);
const j = page.indexOf(end);
if (i < 0 || j < i) fail(`public/index.html needs the ${start} and ${end} markers`);
writeFileSync(PAGE, page.slice(0, i + start.length) + '\n' + markup + '\n      ' + page.slice(j));

console.log(`${pairs.length} screens: ${pairs.map((p) => p.screen).join(', ')}`);
console.log(`full-size pictures: ${kb(after)}, from ${kb(before)} of PNG`);

function render(list) {
  const groups = [];
  for (const p of list) {
    const g = screens[p.screen].group;
    if (groups.at(-1)?.name !== g) groups.push({name: g, id: `group-${slug(g)}`, items: []});
    groups.at(-1).items.push(p);
  }
  const first = list[0].screen;
  const tabs = groups
    .map((g) => {
      const head = `        <span class="group" id="${g.id}" aria-hidden="true">${esc(g.name)}</span>`;
      const items = g.items.map((p) => {
        const on = p.screen === first;
        return `        <button type="button" role="tab" id="tab-${p.screen}" aria-controls="screen-${p.screen}" aria-describedby="${g.id}" aria-selected="${on}" tabindex="${on ? 0 : -1}">${esc(screens[p.screen].name)}</button>`;
      });
      return [head, ...items].join('\n');
    })
    .join('\n');
  const panels = list
    .map((p, k) => {
      const s = screens[p.screen];
      const img = (kind) => {
        const z = p.sizes[kind];
        const srcset = z.small ? ` srcset="/shots/${z.base}-${SMALL}.jpg ${SMALL}w, /shots/${z.base}.jpg ${z.full}w" sizes="(min-width: 1288px) 980px, (min-width: 960px) calc(100vw - 308px), calc(100vw - 32px)"` : '';
        const load = k === 0 && kind === 'with' ? 'fetchpriority="high"' : 'loading="lazy"';
        return `          <img class="shot shot-${kind}" src="/shots/${z.base}.jpg"${srcset} width="${z.full}" height="${z.height}" ${load} decoding="async" draggable="false" alt="${esc(s[kind])}">`;
      };
      return [
        `      <div class="screen" role="tabpanel" id="screen-${p.screen}" aria-labelledby="tab-${p.screen}"${k === 0 ? '' : ' hidden'}>`,
        `        <div class="frame" style="aspect-ratio: ${p.sizes.with.full} / ${p.sizes.with.height}">`,
        img('without'),
        img('with'),
        `        </div>`,
        `        <p class="line">${esc(s.line)}</p>`,
        `      </div>`,
      ].join('\n');
    })
    .join('\n');
  return `      <div class="tabs" role="tablist" aria-label="Screens" aria-orientation="vertical">\n${tabs}\n      </div>\n${panels}`;
}

function slug(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function dimensions(file) {
  const out = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', file], {encoding: 'utf8'});
  return {width: Number(/pixelWidth: (\d+)/.exec(out)[1]), height: Number(/pixelHeight: (\d+)/.exec(out)[1])};
}

function jpeg(src, dest, width, original) {
  const args = ['-s', 'format', 'jpeg', '-s', 'formatOptions', QUALITY];
  if (width !== original) args.push('--resampleWidth', String(width));
  execFileSync('sips', [...args, src, '--out', dest], {stdio: 'ignore'});
}

function esc(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function kb(bytes) {
  return `${Math.round(bytes / 1024)} KB`;
}

function fail(message) {
  console.error(message);
  process.exit(1);
}
