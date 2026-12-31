import assert from 'node:assert/strict';
import {mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {test} from 'node:test';
import {hooks, rules, source, check, issue} from '../scripts/check.mjs';

/* The daily check (scripts/check.mjs): every hook a sheet aims at is listed and looked for in a release's source, read as
   text. On a made-up sheet and release: each kind found its own way, the sheet's own variables skipped, a library's hooks found through
   its package.json, and what is gone named with its rules' lines and what they do, in the issue's title and body. */
test('the check: every hook the sheet aims at is found in the release or named in the issue, with its rules and what TV viewers lose', async () => {
  const sheet = `/* The whole sheet. */
html[data-tv] {
  /* The app's focus colour. */
  --ring: white;
  --tv-fill: white;
}

/* ---------- Cards ---------- */

/* Cards in focus: a ring inside the edge. */
html[data-tv] [data-ui="poster-card"]:focus-visible [data-focus-frame] {
  box-shadow: inset 0 0 0 2px var(--tv-fill);
}
html[data-tv] [data-name='play'].UI-Button__root:not(.bg-white) {
  color: var(--muted);
}
@media (min-width: 1600px) {
  /* The shelf's words a size up. */
  html[data-tv] [data-page="shelf"] .UI-Shelf__root { font-size: 150%; }
}

html[data-tv] [data-sonner-toaster] .UI-Switch__root[data-state="checked"] { --offset-top: 2rem; }
`;
  const root = mkdtempSync(join(tmpdir(), 'tvlook-')), at = (...path) => join(root, ...path);
  try {
    mkdirSync(at('packages', 'web', 'src'), {recursive: true}); mkdirSync(at('packages', 'ui', 'src'), {recursive: true});
    writeFileSync(at('packages', 'web', 'src', 'tv.ts'), "document.documentElement.dataset.tv = '';\nconst card = <div data-ui=\"poster-card\"><i data-focus-frame /></div>;\nconst name = 'play';\n");
    writeFileSync(at('packages', 'web', 'src', 'styles.css'), ':root { --muted: grey; --ring: blue; }\n.x { @apply bg-white; }\n');
    writeFileSync(at('packages', 'ui', 'src', 'button.tsx'), "const root = cva('UI-Button__root flex');\n");
    writeFileSync(at('packages', 'web', 'package.json'), JSON.stringify({dependencies: {sonner: '2.0.5'}}));
    assert.deepEqual([...hooks(sheet).keys()].sort(), ['--muted', '--offset-top', '--ring', '.UI-Button__root', '.UI-Shelf__root', '.UI-Switch__root', '.bg-white',
      'data-focus-frame', 'data-name="play"', 'data-page="shelf"', 'data-sonner-toaster', 'data-state', 'data-tv', 'data-ui="poster-card"']);
    const missing = check(sheet, source(root));
    // Gone: the page and the shelf's class, data-state (no Radix listed) and the switch class; sonner's two are there through package.json.
    // A comment explains the rules under it up to a blank line, or the end of its block; past that, a rule says its section.
    assert.deepEqual(missing.map(({hook, used}) => [hook, used.map(use => [use.line, use.note])]), [
      ['data-page="shelf"', [[19, "The shelf's words a size up."]]], ['.UI-Shelf__root', [[19, "The shelf's words a size up."]]],
      ['data-state', [[22, 'Part of the look’s cards.']]], ['.UI-Switch__root', [[22, 'Part of the look’s cards.']]]]);
    const {title, body} = issue(missing, 'v9.9.9');
    assert.equal(title, 'AIOStreams v9.9.9: the TV look lost 4 part(s)');
    assert.ok(body.includes('### `data-page="shelf"`\n\n- Line 19: `html[data-tv] [data-page="shelf"] .UI-Shelf__root`  \n  On a TV, people lose this: The shelf\'s words a size up.'), body);
    // A hook most rules start with loses the whole look; the variable's own comment explains it.
    writeFileSync(at('packages', 'web', 'src', 'tv.ts'), '');
    writeFileSync(at('packages', 'web', 'src', 'styles.css'), '');
    const all = check(sheet, source(root)), tv = all.find(({hook}) => hook === 'data-tv'), ring = all.find(({hook}) => hook === '--ring');
    assert.ok(tv.everywhere && issue(all, 'v9.9.9').body.includes('On a TV, people lose the whole look: 5 of its rules start with it.'));
    assert.deepEqual(ring.used.map(use => [use.line, use.note]), [[2, "The app's focus colour."]]);
  } finally {rmSync(root, {recursive: true, force: true});}
});

/* The sheet itself: every rule starts with the app's TV root, so phones, tablets and computers never wear it, and the opening comment
   explains the sheet, not its first rule. */
test('every rule in tv.css starts with the TV root', () => {
  const sheet = readFileSync(new URL('../tv.css', import.meta.url), 'utf8'), all = rules(sheet);
  assert.ok(all.length > 100, `${all.length} rules`);
  // Each selector in a list, split on the commas outside brackets and quotes.
  const parts = selector => {const out = ['']; let depth = 0, quote = ''; for (const char of selector) {if (quote) {if (char === quote) quote = '';} else if (char === '"' || char === "'") quote = char; else if ('(['.includes(char)) depth++; else if (')]'.includes(char)) depth--; else if (char === ',' && !depth) {out.push(''); continue;} out[out.length - 1] += char;} return out.map(part => part.trim());};
  // An animation's steps (0%, 100%, from, to) sit inside its @keyframes and select nothing on the page.
  const step = /^(from|to|\d+(\.\d+)?%)$/;
  const strays = all.flatMap(rule => parts(rule.selector).filter(part => !part.startsWith('html[data-tv]') && !step.test(part)).map(part => `line ${rule.line}: ${part}`));
  assert.deepEqual(strays, []);
  assert.equal(all[0].note, '');
});
