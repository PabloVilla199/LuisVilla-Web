# Web de Peluquería Luis Villa

Página estática hecha con Astro.

| Comando | Qué hace |
| --- | --- |
| `npm install` | Instala las dependencias (solo la primera vez) |
| `npm run dev` | Abre la web en local: http://localhost:4321 |
| `npm run build` | Genera la web final en `dist/` |

## Qué editar

- **Precios y servicios:** `src/data/servicios.ts`
- **Horario, festivos y vacaciones:** `src/data/horario.ts`. De ahí salen la tabla, el «Abierto ahora» y los datos para Google. Después de cambiarlo hay que volver a publicar. Los festivos de Zaragoza se calculan solos cada año (`src/scripts/festivos.ts`); a mano solo van las vacaciones, los días sueltos y los festivos en que se abre.
- **Teléfono, dirección, correos y coordenadas:** `src/data/negocio.ts`
- **Reseñas de Google:** `src/data/negocio.ts`, apartado `google`. La nota y el número de opiniones se actualizan a mano.
- **Textos:** `src/data/textos.ts`
- **Condiciones generales:** `src/data/condiciones-generales.md`
- **Fotos:** sustituye `interior.jpg`, `sala.jpg` y `neon.jpg` (carrusel de la portada, apaisadas) y `local.jpg` (fachada), `certificado.jpg` (por qué escogernos) y `sillones.jpg` (cierre) en `src/assets/`, con el mismo nombre. Mejor de 1600 px de ancho o más.
- **Cookies:** el texto del aviso está en `src/data/textos.ts` (apartado `cookies`) y la página en `src/data/cookies.md`. Si añades contenido de otra empresa, cárgalo con `conPermiso` (`src/scripts/cookies.ts`) y cítalo en esa página.
- **Equipo:** nombres, textos y fotos en `src/data/equipo.ts`; las fotos están en `src/assets/equipo/`.
- **Cómo llegar:** paradas, estaciones Bizi y parkings en `src/data/transporte.ts`. El mapa es de OpenFreeMap: gratis, sin clave y sin cookies.
- **Marcas:** `src/data/marcas.ts`; los logos están en `src/assets/marcas/`.
- **Logo:** `src/assets/logo.png`. El icono de la pestaña es `public/favicon.png`.
- **Instagram:** es el widget oficial y se actualiza solo. La cuenta se cambia en `src/data/negocio.ts` y «Más de 1100 seguidores» en `src/data/textos.ts`. Quien no acepta las cookies ve las fotos fijas de `src/data/instagram.ts`.

## Publicar en IONOS

1. `npm run build`
2. Sube el contenido de `dist/` a la carpeta del dominio, incluido `.htaccess` (es un archivo oculto).

`.htaccess` redirige las direcciones de la web antigua a la nueva y pone las cabeceras de seguridad. Si añades una página, ponla también en `src/pages/sitemap.xml.ts`.

## GitHub

Cada cambio que se sube pasa por `.github/workflows/web.yml`: comprueba el código y construye la web. En la página de cada ejecución se puede descargar `web-para-ionos`, lista para subir. Los cambios de `main` se publican en la web de pruebas (GitHub Pages) si la variable `PUBLICAR` del repositorio vale `si`. Esa web no sale en buscadores.
