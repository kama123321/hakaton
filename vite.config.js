import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const folders = [
  'components',
  'containers',
  'constants',
  'hooks',
  'store',
  'styles',
  'types',
  'utils',
];
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: Object.fromEntries(
      folders.map((name) => [name, fileURLToPath(new URL('./src/' + name, import.meta.url))]),
    ),
  },
});
