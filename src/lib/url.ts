/**
 * Base-path-safe URLs. GitHub Pages project sites live under /<repo>/, so every internal link
 * and every file in public/ must go through these helpers instead of a bare "/path".
 */
const BASE: string = import.meta.env.BASE_URL;

/** Base path that always ends with exactly one slash: "/" or "/repo/". */
export const basePath: string = BASE.endsWith('/') ? BASE : `${BASE}/`;

/**
 * Internal page or public-file URL.
 *  href('')               -> "/repo/"
 *  href('gameplay/')      -> "/repo/gameplay/"
 *  href('og-default.jpg') -> "/repo/og-default.jpg"
 *  href('media/#gallery') -> "/repo/media/#gallery"
 */
export function href(path: string = ''): string {
  return basePath + path.replace(/^\/+/, '');
}

/** Absolute URL (canonical, Open Graph, sitemap) for a path below the base. */
export function absolute(path: string, site: URL | undefined): string {
  const origin = site ? site.origin : 'http://localhost:4321';
  return new URL(href(path), origin).toString();
}

/** Path of the current page relative to the base, e.g. "gameplay/". Used for active-nav state. */
export function relativePath(pathname: string): string {
  const p = pathname.startsWith(basePath) ? pathname.slice(basePath.length) : pathname.replace(/^\/+/, '');
  return p;
}
