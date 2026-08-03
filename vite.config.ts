import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig(({ mode }) => ({
  base: mode === 'production' ? '/cms-app/' : '/',
  plugins: [
    react(),
    federation({
      name: 'cmsApp',
      filename: 'remoteEntry.js',
      exposes: {
        './CmsDashboard': './src/components/CmsDashboard/index.tsx',
        './ContentManager': './src/components/ContentManager/index.tsx',
      },
      shared: ['react', 'react-dom'],
    }),
  ],
  build: {
    target: 'esnext',
    minify: false,
  },
}));
