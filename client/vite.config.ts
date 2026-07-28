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
        "default-src 'self' https://accounts.google.com",
        "script-src 'self' 'unsafe-eval' https://accounts.google.com https://*.google.com https://*.gstatic.com 'sha256-L9vosn1vgQN8f8ftZtk79WWLW4/MTnVkeymGxYU4rmE=' 'sha256-Ww3MdkpHxRWSJHNEcn9zinJ7p2fg29LirXewYINi/Po='",
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://accounts.google.com",
        "img-src 'self' data: blob: https://accounts.google.com https://*.google.com",
        "connect-src 'self' ws: wss: localhost:* https://accounts.google.com",
        "font-src 'self' data: https://fonts.gstatic.com",
        "frame-src https://accounts.google.com",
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
