/**
 * Decides whether heavy media (video) should load.
 *
 * Video is on by default — the hero film and the scroll-scrubbed walkthrough
 * are core to the experience. It is only skipped when the visitor has asked to
 * save data (Data Saver) or is on a 2G-class connection.
 *
 * Testing override: add `?media=full` or `?media=lite` to the URL.
 */
export function canLoadRichMedia() {
  if (typeof navigator === 'undefined') return false;
  const override = new URLSearchParams(window.location.search).get('media');
  if (override === 'full') return true;
  if (override === 'lite') return false;
  const c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (!c) return true; // Safari/Firefox don't expose this; assume OK.
  if (c.saveData) return false;
  return !['slow-2g', '2g'].includes(c.effectiveType);
}
