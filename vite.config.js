import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ command }) => ({
  // GitHub Pages serves this project site at /studyflow/.
  base: command === 'build' ? '/studyflow/' : '/',
  plugins: [react(), tailwindcss()],
  server: { host: '0.0.0.0', port: 3001, strictPort: true },
  preview: { host: '0.0.0.0', port: 3001, strictPort: true },
}));
