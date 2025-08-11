import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vitejs.dev/config/
export default defineConfig({
  base: './', // or '/cicd-jenkins/' if you want absolute
  plugins: [react()],
  build: {
    outDir: 'dist'
  }
})
