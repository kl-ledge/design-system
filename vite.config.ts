import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  root: 'site',
  base: process.env.DS_BASE ?? '/design-system/',
  server: { fs: { allow: ['..'] } },
  plugins: [react()],
  // The bundle carries every source file as raw text (CodeTabs), on purpose: the limit is raised so that is not flagged.
  build: { outDir: '../dist', emptyOutDir: true, chunkSizeWarningLimit: 800 }
});
