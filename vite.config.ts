import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves the app from /counting-of-literature/
  base: '/counting-of-literature/',
  server: {
    // 5172-5173 are taken by the ddev-router Docker container on 127.0.0.1
    port: 5180,
    strictPort: true,
  },
})
