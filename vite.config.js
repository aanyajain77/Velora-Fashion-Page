import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // The original stylesheets are shipped as-is, not minified or rewritten.
    cssMinify: false,
  },
});
