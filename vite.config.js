// Configuración de Vite: la herramienta que arranca el servidor de desarrollo
// y genera la versión final de la web (carpeta "dist") para subirla a Netlify.
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()]
})
