/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { bundleGuard } from './buildtools/bundle-guard.ts';

// Same-origin API (W3-D24, provisional): the dev server proxies /api to the
// local Go API, so the browser never makes cross-origin requests.
export default defineConfig({
  plugins: [react(), tailwindcss(), bundleGuard()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
    proxy: {
      '/api': { target: 'http://127.0.0.1:8081', changeOrigin: false },
    },
  },
  preview: { host: '127.0.0.1', port: 4173, strictPort: true },
  // No source maps in the production build: nothing consumes them yet (the
  // error-reporting vendor is W3-D12, open) and public maps would publish the
  // full source. When a vendor is chosen, switch to 'hidden' and upload the
  // maps to it from CI instead of serving them. The FG-7 guard enforces this.
  build: { sourcemap: false },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}', 'buildtools/**/*.test.ts', 'scripts/**/*.test.mjs'],
    exclude: ['legacy/**', 'guard-fixtures/**', 'node_modules/**', 'dist/**'],
    restoreMocks: true,
    // Node's fetch needs absolute URLs; tests use a fixed origin that MSW intercepts.
    env: { VITE_API_BASE_URL: 'http://api.test/api/v1' },
  },
});
