import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api/news": {
        target: "https://api.coingecko.com",
        changeOrigin: true,
        rewrite: (path) => path.replace("/api/news", "/api/v3/news"),
      },
    },
  },
})
