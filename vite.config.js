import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // The dev server is also opened through a preview host (e.g. *.e2b.app),
  // which is not localhost. Accepting these hosts keeps the live preview working.
  server: {
    host: '0.0.0.0',
    allowedHosts: true,
  },
})
