import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { jsxI18nPlugin } from './scripts/vite-plugin-jsx-i18n';

export default defineConfig({
  plugins: [jsxI18nPlugin(), react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/testSetup.ts'],
    css: false,
  },
});
