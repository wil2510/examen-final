import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: 'examen-final', // cambia esto por el nombre exacto de tu repositorio en GitHub
})