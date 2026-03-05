import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

const builds = {
  desktop: { entry: 'src/ts/desktop/desktop.tsx', file: 'desktop_bundle.js' },
  config: { entry: 'src/ts/config/config.tsx', file: 'config_bundle.js' },
  mobile: { entry: 'src/ts/mobile/mobile.tsx', file: 'mobile_bundle.js' },
};

export default defineConfig(({ mode }) => {
  const target = process.env.BUILD_TARGET as keyof typeof builds;

  if (!target || !builds[target]) {
    throw new Error('Set BUILD_TARGET=desktop|config|mobile');
  }

  const { entry, file } = builds[target];

  return {
    plugins: [react(), tailwindcss()],
    define: {
      'process.env.NODE_ENV': JSON.stringify('production'),
    },
    build: {
      minify: false,
      outDir: 'src/dist',
      emptyOutDir: false,
      watch:
        mode === 'watch' ? { exclude: ['src/dist/**', 'release/**'] } : null,
      lib: {
        entry: path.resolve(__dirname, entry),
        formats: ['iife'],
        fileName: () => file,
        name: file.replace('.js', ''),
      },
    },
    resolve: {
      alias: { '@': path.resolve(__dirname, 'src') },
    },
  };
});
