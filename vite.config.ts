import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  // Relative asset paths so the build also works from a subfolder (e.g. /dist/ on a static server)
  base: './',
  plugins: [react()],
})
