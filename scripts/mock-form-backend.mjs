#!/usr/bin/env node
/**
 * Fake support-form backend for local QA. Sends no email: it logs each post and answers like
 * form-backend/apps-script/Code.gs would. CORS is open, as with the Apps Script web app.
 *   POST /submit -> {"ok": true}   (honeypot or valid input)  /  {"ok": false, "error": "invalid"}
 *   POST /busy   -> {"ok": false, "error": "busy"}
 *   POST /fail   -> HTTP 500
 * Usage: node scripts/mock-form-backend.mjs   (PORT=4401 by default)
 */
import { createServer } from 'node:http';

const port = Number(process.env.PORT || 4401);
const send = (res, status, body) => {
  res.writeHead(status, { 'content-type': 'application/json', 'access-control-allow-origin': '*' });
  res.end(JSON.stringify(body));
};

createServer((req, res) => {
  if (req.method !== 'POST') return send(res, 405, { ok: false, error: 'post_only' });
  let raw = '';
  req.on('data', (c) => (raw += c));
  req.on('end', () => {
    const p = Object.fromEntries(new URLSearchParams(raw));
    console.log(new Date().toISOString(), req.url, req.headers['content-type'], JSON.stringify(p));
    if (req.url === '/fail') return send(res, 500, { ok: false, error: 'server' });
    if (req.url === '/busy') return send(res, 200, { ok: false, error: 'busy' });
    if (p._gotcha) return send(res, 200, { ok: true });
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(p.email || '') && (p.message || '').length >= 10;
    return send(res, 200, valid ? { ok: true } : { ok: false, error: 'invalid' });
  });
}).listen(port, () => console.log(`mock form backend on http://localhost:${port}/submit`));
