#!/usr/bin/env node
/**
 * Store readiness: what the Apple App Store and Google Play need from this website before a submission.
 * Reads the built site in dist/ (run `npm run build` first) and src/config/site.ts.
 * Exit code 1 while anything required is missing. It is NOT part of `npm run qa`: the site can be
 * deployed before the store fields exist.
 *
 * Checked:
 *  - App Store Connect needs a Privacy Policy URL and a Support URL that lead to real contact information.
 *  - Google Play needs a privacy policy URL (an active, public, non-PDF page) and a developer contact email.
 *  - The privacy policy covers support requests (what is collected, retention, deletion).
 *  - If the support form is built in, it posts over HTTPS (not a local test backend) and the privacy policy names
 *    the service that receives it.
 * Sources and the full store checklist: docs/STORE_LISTING_REQUIREMENTS.md.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const config = readFileSync(join(root, 'src/config/site.ts'), 'utf8');

const results = [];
const check = (ok, label, fix) => results.push({ ok, label, fix });

const field = (re) => {
  const m = config.match(re);
  return m ? m[1] : null;
};

const developer = field(/^\s*developer:\s*(null|'[^']*')/m);
const email = field(/email:\s*(null|'[^']*')/m);

check(developer !== null && developer !== 'null', 'Developer name set (site.developer)', 'Set developer in src/config/site.ts');
check(email !== null && email !== 'null', 'Contact email set (site.contact.email)', 'Set contact.email in src/config/site.ts');

if (!existsSync(dist)) {
  check(false, 'Built site exists', 'Run npm run build first');
} else {
  for (const [page, name] of [
    ['privacy/index.html', 'Privacy policy page'],
    ['support/index.html', 'Support page'],
  ]) {
    const file = join(dist, page);
    const exists = existsSync(file);
    check(exists, `${name} built (${page})`, 'Build the page');
    if (exists) {
      const html = readFileSync(file, 'utf8');
      check(/mailto:/.test(html), `${name} shows a contact email`, 'Fill contact.email, then rebuild');
      check(!/noindex/.test(html), `${name} is not noindex`, 'Remove noindex from the page');
      if (page.startsWith('privacy')) {
        check(/id="support-requests"/.test(html), 'Privacy policy covers support requests', 'Restore the Support requests section');
      }
    }
  }

  const support = join(dist, 'support/index.html');
  const privacy = join(dist, 'privacy/index.html');
  if (existsSync(support) && existsSync(privacy)) {
    const action = readFileSync(support, 'utf8').match(/<form[^>]*data-support-form[^>]*>/)?.[0].match(/action="([^"]+)"/)?.[1];
    if (action) {
      check(/^https:\/\//.test(action), `Support form posts over HTTPS (${action})`, 'Build with the real SUPPORT_FORM_ENDPOINT');
      const processor = config.match(/processor:\s*\{\s*name:\s*'([^']+)'/)?.[1];
      check(
        !!processor && readFileSync(privacy, 'utf8').includes(processor),
        'Privacy policy names the form service',
        'Set site.supportForm.processor and rebuild',
      );
    } else {
      console.log('INFO  No support form in this build (SUPPORT_FORM_ENDPOINT not set); email contact is used instead.');
    }
  }
}

let failed = 0;
for (const r of results) {
  if (!r.ok) failed++;
  console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.label}${r.ok ? '' : `  ->  ${r.fix}`}`);
}
console.log(
  failed
    ? `\n${failed} item(s) missing. The privacy and support pages are not ready for a store submission.`
    : '\nReady: privacy and support pages carry a developer name and contact email.',
);
console.log('Also needed, outside this check: the public URL must be live (deployed) and reachable without login,');
console.log('and both stores want a privacy policy link inside the game itself (see docs/STORE_LISTING_REQUIREMENTS.md).');
process.exit(failed ? 1 : 0);
