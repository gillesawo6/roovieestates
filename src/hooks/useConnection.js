import videoManifest from '../data/video.json';

/**
 * Decides whether heavy media (video) should load.
 * Respects Data Saver and slow connections, which matter on mobile networks.
 *
 * - Data Saver or 2G: never.
 * - 3G-class: only once the optimised, low-bitrate encodes exist
 *   (`npm run media:video`); the original file is ~1.8 Mbit/s.
 * - Testing override: add `?media=full` or `?media=lite` to the URL.
 */
export function canLoadRichMedia() {
  if (typeof navigator === 'undefined') return false;
  const override = new URLSearchParams(window.location.search).get('media');
  if (override === 'full') return true;
  if (override === 'lite') return false;
  const c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (!c) return true; // Safari/Firefox don't expose this; assume OK.
  if (c.saveData) return false;
  if (['slow-2g', '2g'].includes(c.effectiveType)) return false;
  if (c.effectiveType === '3g') return videoManifest.optimized === true;
  return true;
}
