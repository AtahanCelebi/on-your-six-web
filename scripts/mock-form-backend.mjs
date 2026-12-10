#!/usr/bin/env node
/**
 * Fake support-form backend for local QA. Sends no email: it logs each post and answers like
 * form-backend/apps-script/Code.gs would. CORS is open, as with the Apps Script web app.
 *   POST /submit -> {"ok": true, "status": "mail_sent"}  (honeypot or valid input)
 *                   {"ok": false, "status": "validation_failed", "invalid": [...]}
 *   POST /busy   -> {"ok": false, "status": "busy"}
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
    if (req.url === '/fail') return send(res, 500, { ok: false, status: 'mail_failed' });
    if (req.url === '/busy') return send(res, 200, { ok: false, status: 'busy' });
    if (p._gotcha) return send(res, 200, { ok: true, status: 'mail_sent' });
    const invalid = [];
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(p.email || '')) invalid.push('email');
    if (!['bug', 'gameplay', 'privacy', 'other'].includes(p.topic)) invalid.push('topic');
    if ((p.message || '').length < 10) invalid.push('message');
    return send(res, 200, invalid.length ? { ok: false, status: 'validation_failed', invalid } : { ok: true, status: 'mail_sent' });
  });
}).listen(port, () => console.log(`mock form backend on http://localhost:${port}/submit`));
