// Datos del negocio. Se usan en toda la web y en los datos para Google.
const calle = 'Avda. de la Almozara, 6';
const cp = '50003';
const ciudad = 'Zaragoza';

export const negocio = {
  nombre: 'Peluquería Luis Villa',
  nombreCorto: 'Luis Villa',
  web: 'https://luisvilla.es',
  reservas: 'https://cita.luisvilla.es/',
  telefono: { texto: '976 43 86 17', enlace: 'tel:+34976438617', internacional: '+34976438617' },
  email: 'luis@luisvilla.es',
  emailEmpleo: 'info@luisvilla.es',
  instagram: { usuario: '@barberialuisvilla', url: 'https://www.instagram.com/barberialuisvilla/' },
  redes: ['https://www.facebook.com/peluquerialuisvilla', 'https://www.youtube.com/channel/UCiHUhn-Ew2RXsRxwBHjhXMw'],
  condiciones: '/condiciones-generales/',
  direccion: {
    calle,
    cp,
    ciudad,
    region: 'Zaragoza',
    pais: 'ES',
    referencia: 'junto a Plaza Europa',
    mapa: 'https://maps.app.goo.gl/Q44WQoaBG7TbFy4w9',
    /** Google Maps con la ruta desde donde esté la persona. */
    ruta: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${calle}, ${cp} ${ciudad}`)}`,
    mapaIncrustado: 'https://www.google.com/maps?cid=4593442184511179927&hl=es&z=13&output=embed',
    // cbll = punto de la calle; el 50 de cbp es hacia dónde mira la cámara (grados)
    streetView:
      'https://www.google.com/maps?layer=c&cbll=41.6598348,-0.8941491&cbp=12,50,0,0,0&hl=es&output=svembed',
  },
  /** Valoración de la ficha de Google, a 20/12/2026. Actualízala a mano de vez en cuando. */
  google: {
    nota: 4.7,
    opiniones: 258,
    // Ficha de Google Maps abierta en la pestaña de reseñas
    enlace: 'https://www.google.com/maps/place//data=!4m4!3m3!1s0xd5914b8538fac17:0x3fbf2f5468154c97!9m1!1b1?hl=es',
  },
  geo: { lat: 41.6599054, lon: -0.8940671 },
};
