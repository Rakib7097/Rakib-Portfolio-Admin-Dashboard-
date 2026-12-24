import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Root base so /admin loads the same bundle; public asset paths in markup
// are relative "assets/..." served from public/assets/.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/',
  server: { port: 5173, proxy: { '/api': 'http://localhost:5000' } },
});
