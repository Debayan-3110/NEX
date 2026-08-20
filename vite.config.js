import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './', // Ensures relative assets so index.html works anywhere (file:// or http://)
  server: {
    host: true, // Listens on 0.0.0.0 so http://localhost:3000 and local IP work
    port: 3000,
    open: true
  }
});
