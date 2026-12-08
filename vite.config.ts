import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react'
import * as path from "node:path";
// import mkcert from 'vite-plugin-mkcert';

export default defineConfig({
  server: {
    port: 3000,
    // https: true,
  },
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/__tests__/setup.ts',
  },
});
