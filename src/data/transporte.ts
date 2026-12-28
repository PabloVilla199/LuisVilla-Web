// Puntos del mapa. Nombres, líneas y coordenadas: datos abiertos del Ayuntamiento de Zaragoza
// (zaragoza.es, postes de autobús, estaciones Bizi y aparcamientos), consultados el 28/12/2026.
export type Modo = 'bus' | 'parking' | 'bici';

export interface Punto {
  nombre: string;
  detalle?: string;
  lineas?: string[];
  /** [longitud, latitud] */
  lugar: [number, number];
}

const todos: Record<Modo, Punto[]> = {
  bus: [
    { nombre: 'Av. Pablo Gargallo', lineas: ['34', '42', 'Ci3', 'N2'], lugar: [-0.894262, 41.65959] },
    { nombre: 'Plaza Europa', lineas: ['34', '42', 'Ci4', 'N2'], lugar: [-0.892853, 41.659616] },
    { nombre: 'Plaza Europa', lineas: ['23', '36'], lugar: [-0.892964, 41.659374] },
    { nombre: 'Av. de la Almozara, 22', lineas: ['34', '42', 'Ci4', 'N2'], lugar: [-0.895512, 41.660868] },
    { nombre: 'Plaza Europa', lineas: ['23', '42', 'N2'], lugar: [-0.891707, 41.659028] },
    { nombre: 'Plaza Europa', lineas: ['36', 'Ci3'], lugar: [-0.891843, 41.658816] },
  ],
  // Los gratuitos: OpenStreetMap y foto aérea del IGN, comprobados el 28/12/2026
  parking: [
    { nombre: 'Calle del Reino', detalle: 'Gratis, al aire libre', lugar: [-0.897546, 41.659857] },
    { nombre: 'Santo Domingo', detalle: 'De pago · Calle Santa Inés', lugar: [-0.889423, 41.657625] },
    { nombre: 'Calle de Braulio Foz', detalle: 'Gratis, sin asfaltar', lugar: [-0.899041, 41.657388] },
    { nombre: 'Plaza de Toros', detalle: 'De pago · Calle Ramón Pignatelli', lugar: [-0.892019, 41.65489] },
  ],
  bici: [
    { nombre: 'Gargallo: Parque Aljafería', detalle: 'Estación Bizi 31', lugar: [-0.896579, 41.66014] },
    { nombre: 'Plaza Europa', detalle: 'Estación Bizi 11', lugar: [-0.891484, 41.659373] },
    { nombre: 'Aljafería: M.ª Agustín', detalle: 'Estación Bizi 87', lugar: [-0.893695, 41.657158] },
  ],
};

// Cómo se va a cada punto al abrirlo en Google Maps
const medios: Record<Modo, string> = { bus: 'transit', parking: 'driving', bici: 'bicycling' };

/** Google Maps con la ruta hasta el punto, desde donde esté la persona. */
export const rutaA = (modo: Modo, [lon, lat]: Punto['lugar']) =>
  `https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}&travelmode=${medios[modo]}`;

export const modos = Object.keys(todos) as Modo[];
export const puntos = (modo: Modo) => todos[modo];
