import type { APIRoute } from 'astro';
import { site } from '~/config/site';
import { href } from '~/lib/url';

/** Web app manifest with base-path-correct icon URLs (a static file in public/ could not know the base). */
export const GET: APIRoute = () =>
  new Response(
    JSON.stringify(
      {
        name: site.title,
        short_name: site.title,
        start_url: href(''),
        scope: href(''),
        display: 'browser',
        background_color: site.themeColor,
        theme_color: site.themeColor,
        icons: [
          { src: href('icon-192.png'), sizes: '192x192', type: 'image/png' },
          { src: href('icon-512.png'), sizes: '512x512', type: 'image/png' },
        ],
      },
      null,
      2,
    ),
    { headers: { 'Content-Type': 'application/manifest+json' } },
  );
