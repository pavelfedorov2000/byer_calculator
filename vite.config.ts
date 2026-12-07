import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    // Aliases come from `paths` in tsconfig.app.json
    tsconfigPaths: true,
  },
  css: {
    preprocessorOptions: {
      // Lets every component stylesheet do `@use 'vars'` / `@use 'mixins'` without relative paths
      scss: { loadPaths: [fileURLToPath(new URL('./src/styles', import.meta.url))] },
    },
  },
});
