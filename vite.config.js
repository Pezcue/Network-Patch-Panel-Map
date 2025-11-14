import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    host: true, // listen on 0.0.0.0 for LAN access
    port: 5173,
    strictPort: false,
    cors: true,
    // Uncomment and set your LAN IP if HMR needs it:
    // hmr: { host: '192.168.1.100', port: 5173 },
  },
  preview: {
    host: true,
    port: 4173,
  },
})
