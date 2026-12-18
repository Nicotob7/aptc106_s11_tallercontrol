import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// La compilación deja la salida en docs/ porque GitHub Pages publica esa
// carpeta y Netlify tambien lee esa misma carpeta.
// La base es la ruta desde la que el navegador pide los archivos y cambia
// segun el servicio: en GitHub Pages es el nombre del repositorio y en
// Netlify es la raiz del dominio. Por eso se lee de la variable de entorno
// VITE_BASE y si no viene queda el valor de GitHub Pages.
const base = process.env.VITE_BASE || '/aptc106_s11_tallercontrol/';

export default defineConfig({
  plugins: [react()],
  base,
  build: {
    outDir: 'docs',
    emptyOutDir: true,
  },
});
