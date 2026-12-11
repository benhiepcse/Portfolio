import type { ImgHTMLAttributes } from 'react';
import type { ResponsiveImage } from '../data/portfolio';

/** <picture> with AVIF and WebP srcsets built from `<base>-<width>.(avif|webp)` files in public/. */
export function ResponsivePicture({ src, responsive, sizes, ...img }: ImgHTMLAttributes<HTMLImageElement> & {
  src: string; responsive?: ResponsiveImage; sizes: string;
}) {
  const base = import.meta.env.BASE_URL;
  const set = (ext: string) => responsive?.widths.map(w => `${base}${responsive.base}-${w}.${ext} ${w}w`).join(', ');
  return (
    <picture>
      {responsive && <source type="image/avif" srcSet={set('avif')} sizes={sizes} />}
      {responsive && <source type="image/webp" srcSet={set('webp')} sizes={sizes} />}
      <img src={base + src} {...img} />
    </picture>
  );
}
