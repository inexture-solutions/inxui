import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const workspaceSrc = (pkg: string) =>
  fileURLToPath(new URL(`../../@core/${pkg}/src/index.ts`, import.meta.url));

export default defineConfig({
  resolve: {
    // Test against workspace sources so the suite does not need a prior build.
    alias: {
      '@inexture/core': workspaceSrc('core'),
      '@inexture/dropzone': workspaceSrc('dropzone'),
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['src/**/__tests__/*.test.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      include: ['src/components/upload/**/*.{ts,tsx}'],
    },
  },
});
