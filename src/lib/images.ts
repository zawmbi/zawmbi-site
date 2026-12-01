/* Screenshots live in src/assets/ so astro:assets can resize them and ship
   webp/avif. Data files refer to them by their path under src/assets
   (e.g. 'attendize/forecast.png'). A path with no file behind it returns
   undefined, and the components render nothing for it. */
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/**/*.{png,jpg,jpeg,webp}',
  { eager: true },
);

export function asset(path: string | undefined): ImageMetadata | undefined {
  if (!path) return undefined;
  return files[`/src/assets/${path.replace(/^\/+/, '')}`]?.default;
}
