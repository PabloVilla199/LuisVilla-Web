import { defineConfig } from 'astro/config';

export default defineConfig({
  // La web de pruebas (GitHub Pages) pone SITIO y BASE; la de verdad no necesita nada
  site: process.env.SITIO ?? 'https://luisvilla.es',
  base: process.env.BASE ?? '/',
  build: { inlineStylesheets: 'always' },
  // Sin esto, «astro check» borra el mapa de la caché del servidor local y deja de cargar
  vite: { optimizeDeps: { include: ['maplibre-gl'] } },
});
