/**
 * Renders an imagetools `?pic` import as <picture> with AVIF/WebP/JPEG
 * sources. Width/height are always set so the browser reserves space
 * (no layout shift). Below-the-fold images lazy-load by default.
 */
export function Picture({
  src,
  alt,
  sizes = '100vw',
  loading = 'lazy',
  priority = false,
  className,
  imgClassName,
  style,
  imgStyle,
  ...rest
}) {
  if (!src) return null;
  const common = {
    alt,
    loading: priority ? 'eager' : loading,
    decoding: priority ? 'sync' : 'async',
    fetchPriority: priority ? 'high' : undefined,
    className: imgClassName,
    style: imgStyle,
    ...rest,
  };

  if (typeof src === 'string') return <img src={src} {...common} />;

  const { sources, img } = src;
  const order = ['avif', 'webp'];
  return (
    <picture className={className} style={style}>
      {order
        .filter((f) => sources[f])
        .map((format) => (
          <source key={format} type={`image/${format}`} srcSet={sources[format]} sizes={sizes} />
        ))}
      <img src={img.src} srcSet={sources.jpeg || sources.jpg} sizes={sizes} width={img.w} height={img.h} {...common} />
    </picture>
  );
}

/** Largest fallback URL of a `?pic` import (for CSS backgrounds / meta tags). */
export const pictureUrl = (src) => (typeof src === 'string' ? src : src?.img?.src);
