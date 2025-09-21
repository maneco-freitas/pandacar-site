// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

import playformCompress from '@playform/compress';

import playformInline from '@playform/inline';

// https://astro.build/config
export default defineConfig({
  site: 'https://pandacar.com.br',
  vite: {
    plugins: [tailwindcss()],
    build: {
      cssCodeSplit: true,
      rollupOptions: {
        output: {
          manualChunks: {
            'vendor': ['react', 'react-dom']
          }
        }
      }
    }
  },
  build: {
    inlineStylesheets: 'auto'
  },
  image: {
    domains: ['pandacar.com.br'],
    remotePatterns: [{
      protocol: 'https'
    }]
  },
  integrations: [
    react(),
    playformCompress({
      CSS: true,
      HTML: true,
      Image: true,
      JavaScript: true,
      SVG: true
    }),
    playformInline({
      CSS: true,
      JavaScript: true
    })
  ]
});