import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base must match your GitHub repo name for project pages, e.g. '/portfolio-website/'
// For a user/org site (username.github.io with no sub-path), use '/'
export default defineConfig({
  plugins: [react()],
  base: './',
})
