import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// /api/health on the frontend reaches /health on the backend
const proxy = {
  '/api': {
    target: process.env.BACKEND_URL || 'http://localhost:8030',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/api/, ''),
  },
}

export default defineConfig({
  plugins: [react()],
  server: { proxy },
  preview: { proxy },
})
