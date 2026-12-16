import { defineConfig } from 'vite';

// GitHub Pages 项目站点地址：https://zideer.github.io/joye-k3sv/
export default defineConfig({
  base: '/joye-k3sv/',
  server: {
    port: 5181,
    open: false
  },
  preview: {
    port: 4181
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 900
  }
});
