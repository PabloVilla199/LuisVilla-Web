// Mapa de «Cómo llegar». Pesa, así que ComoLlegar.astro solo lo pide al acercarse a la sección.
import { LngLatBounds, Map, Marker, NavigationControl, setWorkerUrl, type StyleSpecification } from 'maplibre-gl';
import estilos from 'maplibre-gl/dist/maplibre-gl.css?url';
import worker from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import { negocio } from '../data/negocio';
import { puntos, rutaA, type Modo } from '../data/transporte';

const TESELAS = 'https://tiles.openfreemap.org';
const local: [number, number] = [negocio.geo.lon, negocio.geo.lat];

const calles = (clases: string[]) => ['in', ['get', 'class'], ['literal', clases]];
const PRINCIPALES = ['motorway', 'trunk', 'primary', 'secondary', 'tertiary'];
const MENORES = ['minor', 'service', 'busway', 'pedestrian'];
const ancho = (a: number, b: number) => ['interpolate', ['exponential', 1.4], ['zoom'], 13, a, 18, b];

// Mapa propio, en los tonos del morado de la marca
const estilo = {
  version: 8,
  glyphs: `${TESELAS}/fonts/{fontstack}/{range}.pbf`,
  sources: { mapa: { type: 'vector', url: `${TESELAS}/planet` } },
  layers: [
    { id: 'fondo', type: 'background', paint: { 'background-color': '#f8f5f9' } },
    { id: 'verde', type: 'fill', source: 'mapa', 'source-layer': 'landcover', filter: calles(['grass', 'wood']), paint: { 'fill-color': '#e7ebe1' } },
    { id: 'parque', type: 'fill', source: 'mapa', 'source-layer': 'park', paint: { 'fill-color': '#e7ebe1' } },
    { id: 'agua', type: 'fill', source: 'mapa', 'source-layer': 'water', paint: { 'fill-color': '#d3cfe4' } },
    { id: 'edificios', type: 'fill', source: 'mapa', 'source-layer': 'building', minzoom: 14, paint: { 'fill-color': '#ebe2ee' } },
    { id: 'peatonal', type: 'line', source: 'mapa', 'source-layer': 'transportation', minzoom: 15, filter: calles(['path']), paint: { 'line-color': '#d9cbde', 'line-width': 1, 'line-dasharray': [3, 2] } },
    { id: 'menores-borde', type: 'line', source: 'mapa', 'source-layer': 'transportation', filter: calles(MENORES), layout: { 'line-cap': 'round' }, paint: { 'line-color': '#ddd0e1', 'line-width': ancho(1.5, 17) } },
    { id: 'principales-borde', type: 'line', source: 'mapa', 'source-layer': 'transportation', filter: calles(PRINCIPALES), layout: { 'line-cap': 'round' }, paint: { 'line-color': '#c9b2cf', 'line-width': ancho(3.5, 28) } },
    { id: 'menores', type: 'line', source: 'mapa', 'source-layer': 'transportation', filter: calles(MENORES), layout: { 'line-cap': 'round' }, paint: { 'line-color': '#ffffff', 'line-width': ancho(0.8, 14) } },
    { id: 'principales', type: 'line', source: 'mapa', 'source-layer': 'transportation', filter: calles(PRINCIPALES), layout: { 'line-cap': 'round' }, paint: { 'line-color': '#ffffff', 'line-width': ancho(2.2, 24) } },
    { id: 'tren', type: 'line', source: 'mapa', 'source-layer': 'transportation', filter: calles(['rail', 'transit']), paint: { 'line-color': '#b9a9be', 'line-width': 1 } },
    {
      id: 'nombres', type: 'symbol', source: 'mapa', 'source-layer': 'transportation_name', minzoom: 14,
      layout: { 'symbol-placement': 'line', 'text-field': ['coalesce', ['get', 'name:es'], ['get', 'name']], 'text-font': ['Noto Sans Regular'], 'text-size': 12 },
      paint: { 'text-color': '#55485a', 'text-halo-color': '#ffffff', 'text-halo-width': 1.5 },
    },
  ],
} as unknown as StyleSpecification;

const textos = {
  'Map.Title': 'Mapa de la zona de la barbería',
  'NavigationControl.ZoomIn': 'Acercar',
  'NavigationControl.ZoomOut': 'Alejar',
  'CooperativeGesturesHandler.WindowsHelpText': 'Usa Ctrl + rueda para acercar el mapa',
  'CooperativeGesturesHandler.MacHelpText': 'Usa ⌘ + rueda para acercar el mapa',
  'CooperativeGesturesHandler.MobileHelpText': 'Usa dos dedos para mover el mapa',
};

function cargarEstilos() {
  return new Promise<void>((bien, mal) => {
    const link = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: estilos, onload: () => bien(), onerror: mal });
    document.head.append(link);
  });
}

/** Crea el mapa dentro de la caja. Si algo falla, rechaza y se queda a la vista la dirección. */
export async function crearMapa(caja: HTMLElement, marca: HTMLElement, inicial: Modo) {
  await cargarEstilos();
  setWorkerUrl(new URL(worker, location.href).href);
  const mapa = new Map({
    container: caja, style: estilo, center: local, zoom: 16, minZoom: 12, maxZoom: 18,
    attributionControl: { compact: false }, cooperativeGestures: true, dragRotate: false, pitchWithRotate: false, locale: textos,
  });
  mapa.touchZoomRotate.disableRotation();
  // En el móvil, a la derecha están los accesos rápidos
  const movil = matchMedia('(max-width: 720px)').matches;
  mapa.addControl(new NavigationControl({ showCompass: false }), movil ? 'bottom-left' : 'bottom-right');
  new Marker({ element: marca, anchor: 'bottom' }).setLngLat(local).addTo(mapa);

  let marcas: Marker[] = [];
  const mostrar = (modo: Modo) => {
    marcas.forEach((m) => m.remove());
    const lista = puntos(modo);
    marcas = lista.map(({ lugar }, i) => {
      const element = Object.assign(document.createElement('a'), { className: 'punto', href: rutaA(modo, lugar), textContent: String(i + 1) });
      const m = new Marker({ element }).setLngLat(lugar).addTo(mapa);
      // La lista tiene los mismos enlaces: con teclado o lector de pantalla basta con ella
      element.setAttribute('aria-hidden', 'true');
      element.removeAttribute('role');
      element.tabIndex = -1;
      return m;
    });
    const zona = lista.reduce((z, { lugar }) => z.extend(lugar), new LngLatBounds(local, local));
    const animate = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    // En pantallas anchas, la lista (360 px) va encima del mapa
    const conLista = matchMedia('(min-width: 1001px)').matches;
    // Si el local es el punto más a la izquierda o a la derecha, hace falta sitio para el logo
    const lado = (borde: number, libre: number) => (!movil || borde === local[0] ? 72 : libre);
    const padding = conLista
      ? { top: 110, bottom: 70, left: 460, right: 90 }
      : { top: 130, bottom: 60, left: lado(zona.getWest(), 28), right: lado(zona.getEast(), 50) };
    mapa.fitBounds(zona, { padding, maxZoom: movil ? 17 : 16, duration: 500, animate });
  };
  mostrar(inicial);

  await new Promise<void>((bien, mal) => {
    let fallos = 0;
    const tope = setTimeout(() => mal(new Error('El mapa tarda demasiado')), 15_000);
    mapa.on('error', () => fallos++);
    mapa.once('load', () => {
      clearTimeout(tope);
      if (fallos && !mapa.queryRenderedFeatures().length) mal(new Error('No llegan las teselas'));
      else bien();
    });
  }).catch((e) => { mapa.remove(); throw e; });
  return mostrar;
}
