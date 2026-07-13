import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// `base: './'` keeps built asset paths relative so the build works out of the
// box on GitHub Pages, Vercel, Netlify, or any static file host/subpath.
export default defineConfig({
  plugins: [react()],
  base: './',
})
