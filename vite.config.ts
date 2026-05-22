import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    target: 'esnext',
    cssCodeSplit: true,
    modulePreload: {
      resolveDependencies(url, deps) {
        return deps.filter(dep => !dep.includes('framer') && !dep.includes('markdown'));
      }
    },
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'framer': ['framer-motion'],
          'lucide': ['lucide-react'],
          'markdown': ['react-markdown'],
        },
      },
    },
  },
  optimizeDeps: {},
});
