import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/relationship_website_mobile/',
  plugins: [react()],
})