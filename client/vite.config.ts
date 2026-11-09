// <reference types="vite/client" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// const apiUrl = import.meta.env.VITE_SERVER_URL;

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true,
    //  https: true,
    allowedHosts: ["app.local.com", "local.com", "127.0.0.5"],
    port: 5173,
    headers: {
      "X-Frame-Options": "SAMEORIGIN",
      "Content-Security-Policy": [
        "default-src 'self' https://accounts.google.com",
        "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://accounts.google.com https://*.google.com https://*.gstatic.com https://*.razorpay.com",
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://accounts.google.com",
        "img-src 'self' data: blob: https://accounts.google.com https://*.google.com http://localhost:3000 http://localhost:* https://aidebate.s3.ap-south-1.amazonaws.com",
        "connect-src 'self' ws: wss: blob: http://localhost:3000 http://localhost:* https://accounts.google.com https://aidebate.s3.ap-south-1.amazonaws.com https://*.razorpay.com",
        "font-src 'self' data: https://fonts.gstatic.com",
        "frame-src 'self' https://accounts.google.com http://localhost:3000 http://localhost:* blob: https://*.razorpay.com",
        "object-src 'self' blob: data: http://localhost:3000 http://localhost:* https://aidebate.s3.ap-south-1.amazonaws.com",
        "worker-src 'self' blob: http://localhost:3000 http://localhost:*",
        "media-src 'self' blob: http://localhost:3000 http://localhost:*",
        "report-uri http://localhost:3000/security/csp",
      ].join("; "),
    },
    /* proxy: {
      '/api': {
        target: 'http://localhost:8000',
        //   changeOrigin: true,
      },
    }, */
  },
  build: {
    chunkSizeWarningLimit: 2000,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom", "react-router"],
          // add other heavy libs you use: charting, editor, etc.
        },
      },
    },
  },
});
