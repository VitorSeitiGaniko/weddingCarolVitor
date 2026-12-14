import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true,
    proxy: {
      // '/api': 'http://localhost:3000',
      '/api': 'https://server-wedding-carol-vitor.vercel.app/',
    },
    watch: {
      usePolling: true,
      interval: 300,
    },
  },
});
