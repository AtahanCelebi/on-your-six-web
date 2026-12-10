#!/usr/bin/env node
/**
 * Static link and asset checker for website/dist. For every HTML (and the manifest/sitemaps) it
 * resolves each internal href / src / srcset / content URL against the configured base path and
 * fails when a target file does not exist, when a root-relative URL escapes the base (the classic
 * GitHub Pages project-site bug), or when an in-page #fragment has no matching id.
 * No dependencies. Usage (same env as the build):
 *   BASE_PATH=tacticalGame SITE_URL=https://owner.github.io node scripts/check-links.mjs
 */
import { readdir, readFile, stat } from 'node:fs/promises';
import { join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('../dist', import.meta.url)));
const rawBase = (process.env.BASE_PATH || '/').trim().replace(/^\/+|\/+$/g, '');
const base = rawBase ? `/${rawBase}/` : '/';
const siteUrl = (process.env.SITE_URL || 'http://localhost:4321').replace(/\/+$/, '');
const siteOrigin = new URL(siteUrl).origin;

const walk = async (dir) => {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
};

const exists = async (p) => {
  try {
    await stat(p);
    return true;
  } catch {
    return false;
  }
};

const files = await walk(root);
const pages = files.filter((f) => f.endsWith('.html'));
const extra = files.filter((f) => /\.(xml|webmanifest)$/.test(f));
const problems = [];
let checked = 0;
const idsByFile = new Map();

const idsOf = async (file) => {
  if (!idsByFile.has(file)) {
    const html = await readFile(file, 'utf8');
    idsByFile.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return idsByFile.get(file);
};

/** Map a site URL path to a file in dist, or null when it is outside the base. */
const toFile = async (pathname) => {
  if (!pathname.startsWith(base)) return { outside: true };
  const rel = decodeURIComponent(pathname.slice(base.length));
  let target = join(root, rel);
  if (pathname.endsWith('/')) target = join(target, 'index.html');
  if (await exists(target)) {
    const s = await stat(target);
    if (s.isDirectory()) return { file: null, dirNoSlash: true };
    return { file: target };
  }
  if (!pathname.endsWith('/') && (await exists(join(target, 'index.html')))) return { file: join(target, 'index.html'), redirect: true };
  return { file: null };
};

const check = async (from, raw, kind) => {
  const value = raw.trim();
  if (!value || /^(mailto:|tel:|data:|javascript:)/i.test(value)) return;
  const pageUrl = new URL(`${siteOrigin}${base}${relative(root, from).split(sep).join('/')}`.replace(/index\.html$/, ''));
  let url;
  try {
    url = new URL(value, pageUrl);
  } catch {
    problems.push(`${relative(root, from)}: unparsable ${kind} "${value}"`);
    return;
  }
  if (url.origin !== siteOrigin) return; // external links are not fetched (none are expected)
  checked += 1;
  const res = await toFile(url.pathname);
  if (res.outside) {
    problems.push(`${relative(root, from)}: ${kind} "${value}" points outside the base path ${base}`);
    return;
  }
  if (!res.file) {
    problems.push(`${relative(root, from)}: ${kind} "${value}" -> missing ${url.pathname}`);
    return;
  }
  if (res.redirect && kind === 'href') {
    problems.push(`${relative(root, from)}: href "${value}" lacks a trailing slash (would redirect)`);
  }
  if (url.hash && res.file.endsWith('.html')) {
    const id = decodeURIComponent(url.hash.slice(1));
    if (id && !(await idsOf(res.file)).has(id)) problems.push(`${relative(root, from)}: "${value}" -> no element with id "${id}"`);
  }
};

for (const page of pages) {
  const html = await readFile(page, 'utf8');
  for (const m of html.matchAll(/\s(href|src|poster)="([^"]*)"/g)) await check(page, m[2], m[1]);
  for (const m of html.matchAll(/\ssrcset="([^"]*)"/g)) {
    for (const part of m[1].split(',')) await check(page, part.trim().split(/\s+/)[0] ?? '', 'srcset');
  }
  for (const m of html.matchAll(/<meta[^>]+(?:property|name)="(?:og:image|og:url|twitter:image)"[^>]+content="([^"]*)"/g)) {
    await check(page, m[1], 'meta');
  }
  for (const m of html.matchAll(/url\(([^)]+)\)/g)) await check(page, m[1].replace(/['"]/g, ''), 'css-url');
  if (!/<title>[^<]+<\/title>/.test(html)) problems.push(`${relative(root, page)}: missing <title>`);
  if (!/<meta name="description" content="[^"]+"/.test(html)) problems.push(`${relative(root, page)}: missing meta description`);
  if ((html.match(/<h1[\s>]/g) || []).length !== 1) problems.push(`${relative(root, page)}: expected exactly one <h1>`);
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt(="|[\s/>])/.test(m[0])) problems.push(`${relative(root, page)}: <img> without alt`);
  }
}

for (const file of extra) {
  const text = await readFile(file, 'utf8');
  for (const m of text.matchAll(/<loc>([^<]+)<\/loc>/g)) await check(file, m[1], 'sitemap');
  for (const m of text.matchAll(/"(?:src|start_url|scope)":\s*"([^"]+)"/g)) await check(file, m[1], 'manifest');
}

// CSS files: fonts and images referenced from stylesheets.
for (const css of files.filter((f) => f.endsWith('.css'))) {
  const text = await readFile(css, 'utf8');
  for (const m of text.matchAll(/url\(([^)]+)\)/g)) {
    const v = m[1].replace(/['"]/g, '');
    if (v.startsWith('data:') || v.startsWith('#')) continue;
    const target = v.startsWith('/') ? v : `${base}${relative(root, join(css, '..', v)).split(sep).join('/')}`;
    checked += 1;
    const res = await toFile(new URL(target, siteOrigin).pathname);
    if (res.outside || !res.file) problems.push(`${relative(root, css)}: url(${v}) is missing or outside ${base}`);
  }
}

console.log(`Base path: ${base}  Site: ${siteUrl}`);
console.log(`Pages: ${pages.length}  Other files scanned: ${extra.length}  Internal URLs checked: ${checked}`);
if (problems.length) {
  console.error(`\n${problems.length} problem(s):`);
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}
console.log('No broken internal links or assets.');
