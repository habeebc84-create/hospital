import { defineConfig } from 'vitest/config';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    include: ['**/*.test.{ts,tsx}'],
    reporters: ['verbose', 'json'],
    coverage: {
      reporter: ['text', 'json', 'html'],
      exclude: ['src/test/', '*.test.ts', '*.test.tsx'],
    },
  },
  plugins: [tsconfigPaths()],
});