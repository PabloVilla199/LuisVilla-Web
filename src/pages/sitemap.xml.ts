import type { APIRoute } from 'astro';
import { negocio } from '../data/negocio';
import { ruta } from '../scripts/ruta';

const paginas = ['/', negocio.condiciones, '/cookies/'];

export const GET: APIRoute = ({ site }) =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paginas.map((p) => `  <url><loc>${new URL(ruta(p), site)}</loc></url>`).join('\n')}
</urlset>
`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
