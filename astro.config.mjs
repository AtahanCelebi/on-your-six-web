// @ts-check
import { defineConfig, envField } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * Site URL and base path come from the environment so the same source builds for:
 *  - GitHub Pages (project site):  SITE_URL=https://<owner>.github.io  BASE_PATH=/<repo>
 *  - GitHub Pages (user/org site): SITE_URL=https://<owner>.github.io  BASE_PATH=/
 *  - local development:            nothing set -> http://localhost:4321 and "/"
 *
 * The deploy workflow (.github/workflows/deploy-website.yml) fills both values from
 * actions/configure-pages, so nothing about the repository is hard-coded here.
 */
const SITE_URL = (process.env.SITE_URL || 'http://localhost:4321').replace(/\/+$/, '');
const rawBase = (process.env.BASE_PATH || '/').trim();
const BASE_PATH = rawBase === '' || rawBase === '/' ? '/' : `/${rawBase.replace(/^\/+|\/+$/g, '')}`;

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  output: 'static',
  // GitHub Pages serves folders as "/page/" (and redirects "/page" there): match it everywhere.
  trailingSlash: 'always',
  build: {
    format: 'directory',
    assets: '_assets',
  },
  integrations: [
    sitemap({
      // The 404 page must not be indexed.
      filter: (page) => !/\/404\/?$/.test(page),
    }),
  ],
  env: {
    schema: {
      // Where the support form posts (a form backend such as the Apps Script web app in form-backend/).
      // A public URL, not a secret: it ends up in the HTML. The recipient address is never here; it lives in
      // the backend's own settings. Unset -> the support page shows no form. Set in CI from the repository
      // variable SUPPORT_FORM_ENDPOINT (see the deploy workflow).
      SUPPORT_FORM_ENDPOINT: envField.string({ context: 'server', access: 'public', optional: true, url: true }),
    },
  },
  devToolbar: { enabled: false },
  prefetch: false,
});
