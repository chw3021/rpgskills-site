import { defineConfig } from 'vite';

// The static project hub imports this browser-only entry from the same Pages origin.
export default defineConfig({
  build: {
    emptyOutDir: false,
    lib: {
      entry: 'src/lib/support-client.ts',
      formats: ['es'],
      fileName: () => 'support-client-v1.js',
    },
    minify: 'oxc',
  },
});
