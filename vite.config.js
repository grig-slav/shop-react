import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Keep CSS processing compatible with the project's existing CSS animations.
export default defineConfig({
  plugins: [react()],
  build: {
    cssMinify: false,
  },
})
