import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// base './' để bản build chạy được ở mọi đường dẫn con (GitHub Pages, thư mục tĩnh...).
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { target: 'es2020' },
  test: { environment: 'node', include: ['src/**/*.test.ts'] },
});
