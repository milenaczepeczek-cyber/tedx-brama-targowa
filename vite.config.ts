import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: './',
  server: {
    port: 5631,
    proxy: {
      '/api': 'http://localhost:5630',
    },
  },
  preview: { port: 5630 },
  build: {
    assetsInlineLimit: 150000,
    cssCodeSplit: false,
    rollupOptions: {
      output: {
        format: 'iife',
        inlineDynamicImports: true,
      },
    },
  },
})
