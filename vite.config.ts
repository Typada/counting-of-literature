import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // 5172-5173 are taken by the ddev-router Docker container on 127.0.0.1
    port: 5180,
    strictPort: true,
  },
})
