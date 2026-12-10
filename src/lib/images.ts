import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

/** Width steps for responsive screenshots; never upscales past the source. */
const STEPS = [480, 768, 1024, 1440, 1920, 2400] as const;

export function widthsFor(image: ImageMetadata, max: number = 2400): number[] {
  const cap = Math.min(image.width, max);
  const list: number[] = STEPS.filter((w) => w < cap);
  list.push(cap);
  return list;
}

/** Large WebP used by the lightbox and as the no-JS link target. */
export async function fullSize(image: ImageMetadata): Promise<string> {
  const out = await getImage({ src: image, format: 'webp', width: Math.min(image.width, 2400), quality: 82 });
  return out.src;
}
