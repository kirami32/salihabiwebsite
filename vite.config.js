import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    outDir: 'dist',
    target: 'es2020',
    cssCodeSplit: false,
  },
  server: {
    port: 5173,
    open: true,
  },
});
