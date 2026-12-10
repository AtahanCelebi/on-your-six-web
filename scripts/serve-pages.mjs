#!/usr/bin/env node
/**
 * Serves website/dist the way GitHub Pages serves a project site, for local QA:
 *   - the site lives under /<base>/ (BASE_PATH, default "/"), nothing else exists on the host
 *   - "/<base>/page" redirects (301) to "/<base>/page/" when page/index.html exists
 *   - unknown paths under the base get <base>/404.html with status 404
 * No dependencies. Usage:
 *   BASE_PATH=tacticalGame PORT=4400 node scripts/serve-pages.mjs
 */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('../dist', import.meta.url)));
const rawBase = (process.env.BASE_PATH || '/').trim().replace(/^\/+|\/+$/g, '');
const base = rawBase ? `/${rawBase}/` : '/';
const port = Number(process.env.PORT || 4400);

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

const isFile = async (p) => {
  try {
    return (await stat(p)).isFile();
  } catch {
    return false;
  }
};

const send = async (res, status, file) => {
  const body = await readFile(file);
  res.writeHead(status, { 'Content-Type': types[extname(file)] || 'application/octet-stream' });
  res.end(body);
};

const notFound = async (res) => {
  const page = join(root, '404.html');
  if (await isFile(page)) return send(res, 404, page);
  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('404');
};

createServer(async (req, res) => {
  try {
    const url = new URL(req.url || '/', 'http://localhost');
    let path = decodeURIComponent(url.pathname);
    if (!path.startsWith(base) && `${path}/` !== base) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      return res.end(`Not under ${base} (GitHub Pages serves only the project path)`);
    }
    if (`${path}/` === base) {
      res.writeHead(301, { Location: base + url.search });
      return res.end();
    }
    const rel = normalize(path.slice(base.length)).replace(/^([/\\])+/, '');
    if (rel.startsWith('..')) return notFound(res);
    const target = join(root, rel);
    if (await isFile(target)) return send(res, 200, target);
    if (path.endsWith('/') && (await isFile(join(target, 'index.html')))) return send(res, 200, join(target, 'index.html'));
    if (!path.endsWith('/') && (await isFile(join(target, 'index.html')))) {
      res.writeHead(301, { Location: `${path}/${url.search}` });
      return res.end();
    }
    return notFound(res);
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'text/plain' });
    res.end(String(err));
  }
}).listen(port, () => {
  console.log(`Serving ${root} at http://localhost:${port}${base}`);
});
