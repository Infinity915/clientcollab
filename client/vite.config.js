import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url' // Import new helpers

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // This is the most robust way to define the alias
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})