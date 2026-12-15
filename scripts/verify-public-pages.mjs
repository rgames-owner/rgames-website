// Run after npm run build. Check the exported documents a visitor will receive.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = fileURLToPath(new URL('../out/', import.meta.url));
const files = readdirSync(out, { recursive: true }).filter(name =>
  name.endsWith('.html') && !name.startsWith('admin/') && !['404.html', '_not-found.html'].includes(name)
);
const pages = new Map(files.map(file => [
  file === 'index.html' ? '/' : '/' + file.slice(0, -5),
  readFileSync(join(out, file), 'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, ''),
]));

const required = {
  '/': ['games', 'news', 'cast', 'company', 'contact'],
  '/games/kings-pair': ['story', 'summon', 'hands', 'heroes', 'expedition', 'launch'],
  '/games/hunter-tower': ['download', 'gameplay', 'elements', 'gallery', 'support'],
  '/games/hunter-tower/support': [],
  '/games/hunter-tower/patch-notes': [],
  '/games/hunter-tower/privacy': [],
  '/games/hunter-tower/terms': [],
  '/games/hunter-tower/account-deletion': [],
  '/privacy': [],
  '/terms': [],
};
for (const [path, anchors] of Object.entries(required)) {
  const html = pages.get(path);
  assert.ok(html, 'Missing page ' + path);
  for (const id of anchors) assert.ok(html.includes('id="' + id + '"'), path + ' missing #' + id);
}
const archive = pages.get('/games/hunter-tower/patch-notes');
const versions = [...archive.matchAll(/href="#(v[\d.]+)"/g)].map(match => match[1]);
const rows = [...archive.matchAll(/<details id="(v[\d.]+)"[^>]*><summary>(.*?)<\/summary>(.*?)<\/details>/gs)];
assert.ok(versions.length, 'Missing patch note navigation');
assert.deepEqual(rows.map(row => row[1]), versions, 'Patch note rows must match version links');
for (const [, id, summary, body] of rows) {
  assert.ok(summary.includes(id) && /<span>[^<]+<\/span>/.test(summary), id + ' missing headline');
  assert.ok(body.replace(/<[^>]+>/g, '').trim(), id + ' missing full notes');
}
for (const [path, html] of pages) {
  assert.match(html, /<html lang="en"/, path + ' must start in English');
  assert.match(html, /class="studio-(?:home|game)\b/, path + ' missing shared page theme');
  assert.match(html, /<nav id="home-nav"/, path + ' missing shared navigation');
  assert.match(html, /<select aria-label="Language"/, path + ' missing language menu');
  assert.match(html, /<footer id="footer"/, path + ' missing shared footer');
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1, path + ' must have one main heading');
  for (const [, href] of html.matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)) {
    if (!href.startsWith('/') && !href.startsWith('#')) continue;
    const [route, id] = href.split('#');
    const target = pages.get(route || path);
    assert.ok(target, path + ' links to missing page ' + href);
    if (id) assert.ok(target.includes('id="' + decodeURIComponent(id) + '"'), path + ' links to missing anchor ' + href);
  }
  for (const [, src] of html.matchAll(/<img\b[^>]*?\ssrc="(\/[^"]+)"/g)) {
    assert.ok(existsSync(join(out, src)), path + ' missing image ' + src);
  }
}
console.log('Verified ' + pages.size + ' public pages, shared theme, navigation, anchors and images.');
