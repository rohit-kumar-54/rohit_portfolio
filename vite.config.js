import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // 1. Allow all CORS origins (adds Access-Control-Allow-Origin: *)
    cors: true, 
    
    // 2. Required for Vite 6+ if using custom domains/tunnels
    allowedHosts: true 
  }
})
