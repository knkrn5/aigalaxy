// <reference types="vite/client" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// const apiUrl = import.meta.env.VITE_SERVER_URL;

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // host: true,
    port: 5173,
    headers: {
      "Content-Security-Policy": [
        "default-src 'self'",
        "script-src 'self' 'unsafe-inline' 'unsafe-eval' ",
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        "img-src 'self' data: blob:",
        "connect-src 'self' ws: wss: localhost:*",
        "font-src 'self' data: https://fonts.gstatic.com",
        "report-uri http://localhost:3000/csp",
      ].join("; "),
    },
    /* proxy: {
      '/api': {
        target: 'http://localhost:8000',
        //   changeOrigin: true,
      },
    }, */
  },
})
