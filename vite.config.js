import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Nombre de tu repositorio de GitHub Pages — debe coincidir exacto
  // (con las barras) para que las rutas de los archivos funcionen.
  base: '/eros-restaurant/',
})