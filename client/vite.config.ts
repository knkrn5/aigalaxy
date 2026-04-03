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
    /* proxy: {
      '/api': {
        target: 'http://localhost:8000',
        //   changeOrigin: true,
      },
    }, */
  },
})
