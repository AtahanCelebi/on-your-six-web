import type { APIRoute } from 'astro';
import { absolute } from '~/lib/url';

/**
 * robots.txt. Note: on a GitHub Pages *project* site this file lives at /<repo>/robots.txt, which
 * crawlers do not read (they only read the host root). It is still correct for a user/org site or a
 * custom domain, and the sitemap is also linked from every page's <head>.
 */
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${absolute('sitemap-index.xml', site)}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
