import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { imagetools } from 'vite-imagetools';

const WIDTHS = [480, 800, 1200, 1600, 1920];

export default defineConfig({
  plugins: [
    react(),
    imagetools({
      /**
       * Import any photo with `?pic` to get responsive AVIF/WebP/JPEG sources.
       * `&max=1200` caps the largest width. Widths never exceed the original,
       * so small source photos are not upscaled.
       */
      defaultDirectives: async (url, metadata) => {
        if (!url.searchParams.has('pic')) return new URLSearchParams();
        const { width } = await metadata();
        const cap = Math.min(width, Number(url.searchParams.get('max')) || 1920);
        const widths = WIDTHS.filter((w) => w <= cap);
        if (!widths.length || widths[widths.length - 1] < cap * 0.9) widths.push(cap);
        return new URLSearchParams({
          format: 'avif;webp;jpg',
          w: widths.join(';'),
          quality: '64',
          as: 'picture',
        });
      },
      removeMetadata: true,
    }),
  ],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/gsap') || id.includes('node_modules/@gsap') || id.includes('node_modules/lenis')) return 'motion';
          if (id.includes('node_modules/react') || id.includes('node_modules/scheduler')) return 'react';
          return undefined;
        },
      },
    },
  },
});
