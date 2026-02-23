import { defineConfig } from 'vite';

export default defineConfig({
  root: '.',
  publicDir: 'public',
  test: {
    environment: 'happy-dom',
    include: ['src/**/*.test.js', 'src/**/*.spec.js'],
    exclude: ['**/node_modules/**', '**/e2e/**'],
    globals: true,
  },
});
