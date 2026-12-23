import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

import { staticRoutes } from './build/static-routes';

export default defineConfig({
  plugins: [react(), staticRoutes()],
  // @react-pdf is a lazy chunk, loaded only when a CV is exported.
  build: { chunkSizeWarningLimit: 1600 },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test-setup.ts',
  },
});
