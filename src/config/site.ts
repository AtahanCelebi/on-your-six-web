import { SUPPORT_FORM_ENDPOINT } from 'astro:env/server';

/**
 * Central site configuration. Everything the studio has not decided yet stays `null`
 * here and the pages render an honest "not announced" state instead of an invented value.
 *
 * An App Store / Google Play submission needs `developer` and `contact`
 * (`npm run check:store` fails while either is missing; both were set in 2026-12).
 */
export interface SiteConfig {
  /** Game title as shown on the site. */
  title: string;
  /** Two-line wordmark, mirroring the in-game main menu title treatment. */
  wordmark: { small: string; large: string };
  /** True while the title is a working title (shown as a label next to it). */
  isWorkingTitle: boolean;
  /** Short line under the title (the in-game main menu tagline). */
  tagline: string;
  /** One-sentence description used for meta tags and the press fact sheet. */
  description: string;
  /** Default UI language of the site. Turkish strings can be added later (see README). */
  locale: 'en';
  /** Developer name, as on the store listings and in the copyright line. */
  developer: string | null;
  /** Who the developer is, in a few words. Shown in the privacy policy and the press kit. */
  developerNote: string | null;
  /** Public contact for support and privacy requests. Required by Apple (Support URL) and Google Play. */
  contact: { email: string | null; supportNote: string | null };
  /**
   * Support form. `endpoint` comes from the build environment (SUPPORT_FORM_ENDPOINT); null hides the form.
   * The recipient address is never part of the site: it is set in the form backend (form-backend/README.md).
   * `processor` is the service that receives the form and delivers it by email; the privacy policy names it.
   * `retention` is how long support messages are kept; the privacy policy quotes it.
   */
  supportForm: {
    endpoint: string | null;
    processor: { name: string; privacyUrl: string };
    retention: string;
  };
  /** Public source or community links. None exist yet — never invent social accounts. */
  links: { label: string; href: string }[];
  /** Current build identifier as written in export_presets.cfg. */
  build: { version: string; stage: string };
  /** Terms for using press images. Null until the team decides them. */
  pressImageTerms: string | null;
  /** Date of the last edit to the privacy policy (ISO). */
  privacyUpdated: string;
  /** Theme color for browser UI (matches the game's deepest UI tone). */
  themeColor: string;
}

export const site: SiteConfig = {
  // Final name, decided by the developer on 2026-12-11 (no App Store title clash found by the developer).
  title: 'Pointman Tactics',
  wordmark: { small: 'Pointman', large: 'Tactics' },
  isWorkingTitle: false,
  tagline: 'SWAT urban operations',
  description:
    'A top-down tactical SWAT game in development. Plan every move of a four-operator team, then watch both sides act at the same time.',
  locale: 'en',
  // Decided by the developer on 2026-12-11 (relayed by the coordinator session): an individual, no company.
  developer: 'Atahan Çelebi',
  developerNote: 'Individual developer, not a company',
  // Public developer contact, decided by the developer on 2026-12-10. Google Play shows it on the store listing.
  // (The support form's recipient is set separately, only in the form backend: form-backend/README.md.)
  contact: { email: 'atahancelebi98@gmail.com', supportNote: null },
  supportForm: {
    endpoint: checkedEndpoint(SUPPORT_FORM_ENDPOINT),
    // Matches the backend in form-backend/apps-script. Change both together if another form service is used.
    processor: { name: 'Google (Apps Script and Gmail)', privacyUrl: 'https://policies.google.com/privacy' },
    // Proposed; confirm before a store submission (see CONTENT_INVENTORY.md).
    retention: 'until your request is resolved, and no longer than 12 months after our last reply',
  },
  links: [],
  build: { version: '0.1.0', stage: 'Early build, prototype' },
  pressImageTerms: null,
  privacyUpdated: '2026-12-11',
  themeColor: '#0b0e12',
};

/** HTTPS only, except a local test backend on localhost. A bad value fails the build instead of shipping a broken form. */
function checkedEndpoint(value: string | undefined): string | null {
  if (!value) return null;
  const url = new URL(value);
  const local = url.hostname === 'localhost' || url.hostname === '127.0.0.1';
  if (url.protocol !== 'https:' && !(local && url.protocol === 'http:')) {
    throw new Error(`SUPPORT_FORM_ENDPOINT must be an https:// URL, got ${url.protocol}`);
  }
  if (url.username || url.password) throw new Error('SUPPORT_FORM_ENDPOINT must not contain credentials');
  return url.href;
}

/** True when everything the app stores require is filled in. */
export const storeReady = (): boolean => site.developer !== null && site.contact.email !== null;
