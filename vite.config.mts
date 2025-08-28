import {defineConfig} from 'vite';
import cssSourcemap from 'vite-plugin-css-sourcemap';

export default defineConfig({
  plugins: [
    cssSourcemap(),
  ],
  build: {
    sourcemap: true,
    manifest: true,
    rollupOptions: {
      input: {
        base: 'scss/base.scss',
      },
    },
  },
  css: {
    devSourcemap: true,
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler',
        // sourceMapIncludeSources: true,
        // sourceMap: true,
        // style: 'expanded',
      }
    },
  },
});
