import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/MyWebSite/',
  plugins: [react(), tailwindcss()],
    // ...其他配置
  server: {
    host: '0.0.0.0', // 关键：允许局域网访问
    port: 5174,
  },
})
