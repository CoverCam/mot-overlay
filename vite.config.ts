import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // GitHub Pages serves the project from a subfolder.
  base: process.env.GITHUB_ACTIONS ? '/mot-overlay/' : '/',
  server: { port: 5175 },
  plugins: [react()],
  worker: { format: 'es' },
  build: { chunkSizeWarningLimit: 1500 },
})
