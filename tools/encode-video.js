/**
 * Browser-side re-encode of the property film (alternative to scripts/process-video.mjs
 * when ffmpeg is not available). Uses WebCodecs via mediabunny.
 *
 *  story.mp4  7.4 s → end, key frame every 0.2 s (6 frames) so scroll-scrubbing seeks stay cheap
 *  hero.mp4   0 → 7.3 s exterior loop, key frame every 1 s, small file
 *
 * Results are POSTed to a local save endpoint, then src/data/video.json is updated by hand/README step.
 */
import { BlobSource, BufferTarget, Conversion, Input, Mp4OutputFormat, Output, ALL_FORMATS } from 'mediabunny';

const SAVE = 'http://127.0.0.1:5199/?name=';
const log = (msg) => {
  document.getElementById('log').textContent += `\n${msg}`;
  console.log(msg);
};

// Pick jobs with ?only=story or ?only=hero; default runs both.
const ONLY = new URLSearchParams(location.search).get('only');
const JOBS = [
  // ~1 Mbit/s keeps the in-memory download around 6 MB; a key frame every 0.25 s (≤7 frames)
  // keeps every scrub seek cheap.
  { name: 'story.mp4', trim: { start: 7.4 }, keyFrameInterval: 0.25, bitrate: 950_000 },
  { name: 'hero.mp4', trim: { start: 0, end: 7.3 }, keyFrameInterval: 1, bitrate: 1_100_000 },
].filter((j) => !ONLY || j.name.startsWith(ONLY));

async function encode(blob, job) {
  const input = new Input({ source: new BlobSource(blob), formats: ALL_FORMATS });
  const output = new Output({ format: new Mp4OutputFormat({ fastStart: 'in-memory' }), target: new BufferTarget() });
  const conversion = await Conversion.init({
    input,
    output,
    trim: job.trim,
    video: { codec: 'avc', bitrate: job.bitrate, keyFrameInterval: job.keyFrameInterval, forceTranscode: true },
    audio: { discard: true },
  });
  if (!conversion.isValid) throw new Error(`Invalid conversion: ${JSON.stringify(conversion.discardedTracks.map((t) => t.reason))}`);
  let last = -1;
  conversion.onProgress = (p) => {
    const pct = Math.floor(p * 100);
    if (pct >= last + 10) {
      last = pct;
      log(`  ${job.name}: ${pct}%`);
    }
  };
  await conversion.execute();
  return output.target.buffer;
}

(async () => {
  try {
    const src = await fetch('/media/rovie-estates.mp4').then((r) => r.blob());
    log(`Source: ${(src.size / 1e6).toFixed(2)} MB`);
    for (const job of JOBS) {
      const t0 = performance.now();
      const buffer = await encode(src, job);
      log(`Encoded ${job.name}: ${(buffer.byteLength / 1e6).toFixed(2)} MB in ${((performance.now() - t0) / 1000).toFixed(1)} s`);
      await fetch(SAVE + job.name, { method: 'POST', mode: 'no-cors', body: new Blob([buffer], { type: 'text/plain' }) });
      log(`Saved ${job.name}`);
    }
    document.title = 'done';
    log('DONE');
  } catch (err) {
    document.title = 'error';
    log(`ERROR: ${err.message}`);
  }
})();
