import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

/* A release is one step: the version at the top of CHANGELOG.md is the one package.json, the README and the page name, and the
   site's copy of the sheet is tv.css as it is. */
test('the site and the README name the latest release, and the site serves tv.css as it is', () => {
  const version = /^## (\d+\.\d+\.\d+) /m.exec(read('CHANGELOG.md'))?.[1];
  assert.ok(version, 'CHANGELOG.md starts with a "## x.y.z (date)" heading');
  assert.equal(JSON.parse(read('package.json')).version, version, 'package.json version');
  const address = `raw.githubusercontent.com/miraclx/aio-tv/v${version}/tv.css`;
  for (const file of ['README.md', 'public/index.html']) {
    const named = [...read(file).matchAll(/aio-tv\/v(\d+\.\d+\.\d+)\/tv\.css/g)].map(m => m[1]);
    assert.ok(named.length, `${file} names the tag address`);
    assert.deepEqual([...new Set(named)], [version], `${file} names ${address}`);
  }
  assert.ok(read('public/tv.css') === read('tv.css'), 'public/tv.css is a copy of tv.css (cp tv.css public/tv.css)');
});
