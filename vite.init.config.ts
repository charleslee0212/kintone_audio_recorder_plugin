import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import tailwindcss from '@tailwindcss/vite';

function kintonePackerPlugin() {
  return {
    name: 'kintone-packer',
    closeBundle() {
      const { execSync } = require('child_process');
      try {
        execSync('kintone-plugin-packer --out release/plugin.zip src');
        const { execSync: exec2 } = require('child_process');
        exec2('mv release/*.ppk ./private.ppk');
      } catch (e) {
        console.error('Packer failed', e);
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), kintonePackerPlugin()],
  build: {
    outDir: 'src/dist',
    emptyOutDir: false,
    rollupOptions: {
      input: {
        desktop: 'src/ts/desktop/desktop.tsx',
        config: 'src/ts/config/config.tsx',
        mobile: 'src/ts/mobile/mobile.tsx',
      },
      output: {
        format: 'es',
        entryFileNames: '[name]_bundle.js',
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
});
