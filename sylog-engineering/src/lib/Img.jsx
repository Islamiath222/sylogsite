import { imageMeta } from './imageMeta.js';

/**
 * Responsive, lazy-loaded image from /public/images.
 * `name` is the file stem (e.g. "cctv-crawler-pipe-interior").
 * Use priority for above-the-fold (LCP) images.
 */
export default function Img({ name, alt, className = '', sizes = '100vw', priority = false, style }) {
  const m = imageMeta[name];
  if (!m) return null;
  const hasMd = m.md < m.full;
  return (
    <img
      src={`/images/${name}.webp`}
      srcSet={hasMd ? `/images/${name}-md.webp ${m.md}w, /images/${name}.webp ${m.full}w` : undefined}
      sizes={hasMd ? sizes : undefined}
      width={m.full}
      height={m.h}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchpriority={priority ? 'high' : undefined}
      className={className}
      style={style}
    />
  );
}
