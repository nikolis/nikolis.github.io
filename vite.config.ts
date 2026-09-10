import react from '@vitejs/plugin-react'
import { LikeC4VitePlugin } from 'likec4/vite-plugin'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // User site served from the domain root: https://nikolis.github.io/
  base: '/',
  plugins: [
    react(),
    LikeC4VitePlugin({}),
  ],
})
