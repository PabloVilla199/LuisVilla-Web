import { negocio } from './negocio';

export const textos = {
  seo: {
    titulo: 'Peluquería Luis Villa · Barbería en Zaragoza',
    descripcion: `Barbería en La Almozara, Zaragoza. Corte, barba y afeitado para hombres y niños. Pide cita online o llama al ${negocio.telefono.texto}.`,
  },
  menu: [
    { texto: 'Servicios', href: '/#servicios' },
    { texto: 'Nosotros', href: '/#nosotros' },
    { texto: 'Horario', href: '/#horario' },
    { texto: 'Productos', href: '/#productos' },
  ],
  reservar: 'Reservar cita',
  hero: {
    etiqueta: 'Barbería en La Almozara · Zaragoza',
    subtitulo: 'Corte, barba y afeitado para hombres y niños. Pide cita online o pásate por la barbería.',
    galeria: 'Fotos de la barbería',
    fotos: {
      sillones: 'Interior de la barbería, con los sillones y los espejos',
      sala: 'Zona de espera de la barbería, con el sofá y la nevera',
      neon: 'Rincón de la barbería con el letrero de neón y los cuadros',
    },
  },
  valoracion: { estrellas: 'estrellas de 5', opiniones: 'opiniones en Google' },
  servicios: {
    titulo: 'Servicios',
    texto: 'Trabajamos con cita para no hacerte esperar. Si pasas por aquí, pregunta y te damos hora.',
    fidelidad: '¿Vienes a menudo? Tenemos tarifas de fidelidad. Pregunta en la barbería.',
  },
  nosotros: {
    titulo: 'Quiénes somos',
    parrafos: [
      'Somos profesionales desde hace más de 25 años y queremos que salgas contento.',
      'Nuestra mayor motivación es poner a tu servicio nuestra experiencia a través de un trato personalizado. Para ello trabajamos cada día para conseguir un estilo propio, que forme parte de tu carácter y de tu forma de vida. Nuestro objetivo es hacer que se vea reflejado en tu imagen.',
      'Nos gusta conocerte, escucharte y que nos cuentes qué es lo que te gusta. Si sabemos cómo eres nos será mucho más fácil poder decidir cuál puede ser la imagen que se adapte mejor a tu estilo.',
    ],
    bloques: [
      {
        icono: 'tijeras',
        titulo: '¿Cómo trabajamos?',
        texto: [
          '¿Estás pensando en cambiar tu imagen? ¿Un buen corte de pelo? En nuestra peluquería ponemos nuestros profesionales a tu servicio. En nuestro salón de Zaragoza trabajamos para ayudarte a conseguir un estilo propio que se adapte a ti, que forme parte de tu carácter y tu forma de vida. Dinos lo que quieres: nos adaptamos a tu gusto, te asesoramos y te ayudamos a definirlo.',
          'Visítanos y conseguirás un corte de pelo único. Siempre en Peluquería Luis Villa.',
        ],
      },
      {
        icono: 'poste',
        titulo: 'Seña de identidad',
        texto: [
          'En Peluquería Luis Villa llevamos muchos años cortando el pelo a la manera tradicional. Ofrecemos servicios tanto clásicos como contemporáneos, eso sí, siempre a gusto de nuestros clientes.',
        ],
      },
      {
        icono: 'barba',
        titulo: 'Nuestro compromiso',
        texto: [
          'Nuestro compromiso es que nuestros clientes estén contentos con nuestro trabajo; un estilo con el que se sientan cómodos, tanto si es clásico como moderno, con barba o sin ella… Su satisfacción es la nuestra.',
        ],
      },
    ],
    equipo: 'Nuestro equipo',
    motivosTitulo: '¿Por qué escogernos a nosotros?',
    motivos: [
      'Por nuestra profesionalidad.',
      'Porque tenemos todo lo que puedes necesitar de una buena barbería.',
      'Porque nos adaptamos a tus gustos y te asesoramos si no sabes qué hacerte.',
      'Porque estamos a la vanguardia de la moda.',
      'Porque nuestro trabajo es excelente y nuestros precios muy competitivos.',
      'Y porque… querrás repetir.',
    ],
    motivosFoto: 'Luis Villa con su certificado de Captain Fawcett, en la barbería',
  },
  horario: { titulo: 'Horario', cerrado: 'Cerrado' },
  ubicacion: {
    titulo: 'Ubicación de la barbería',
    texto:
      'Estamos entre las paradas de las líneas 34 y 42 de la Plaza Europa y Av. Almozara 22. Y si lo que os apetece es dar un paseo, a un escaso cuarto de hora del centro de Zaragoza. También tienes al lado las líneas 23 y 36, el servicio de Bizi y tres parkings a pocos minutos.',
    alt: 'Fachada de Luis Villa Gentleman Barber en la Avenida de la Almozara',
    llevame: 'Llévame',
    llevameDetalle: 'a la barbería con Google Maps',
    galeria: 'Fachada, mapa y Street View',
    vistas: { fachada: 'Fachada', mapa: 'Mapa', calle: 'Street View' },
  },
  llegar: {
    titulo: 'Cómo llegar',
    selector: 'Cómo vienes',
    modos: { bus: 'Bus', parking: 'Parking', bici: 'Bici' },
    lineas: 'Líneas: ',
    abrir: 'Abrir en Google Maps',
  },
  barra: { nombre: 'Accesos rápidos', reservar: 'Reservar', llamar: 'Llamar', llegar: 'Cómo llegar' },
  galeria: { anterior: 'Imagen anterior', siguiente: 'Imagen siguiente', pausar: 'Parar el cambio automático', seguir: 'Activar el cambio automático' },
  productos: {
    titulo: 'Productos',
    texto: 'Siempre usamos los mejores productos del mercado. Tenemos a vuestra disposición marcas tan conocidas como Suavecito, Dr. K. Soap Company, Captain Fawcett o American Crew.',
  },
  instagram: { titulo: 'Instagram', seguidores: 'Más de 1100 seguidores', seguir: 'Seguir' },
  preguntas: {
    titulo: 'Preguntas frecuentes',
    lista: [
      {
        pregunta: '¿Tengo que pedir cita para que me cortéis el pelo?',
        respuesta: `Sí, trabajamos con cita. Puedes pedirla online, llamando al ${negocio.telefono.texto} o escribiendo a ${negocio.email}. Y si vives cerca o tienes que pasar por la barbería, entra a visitarnos y te daremos hora al momento.`,
      },
      {
        pregunta: '¿Vuestra peluquería también es femenina?',
        respuesta: 'No. De momento, nuestro establecimiento es una barbería y atendemos únicamente a hombres y a niños.',
      },
      {
        pregunta: '¿En qué zona de Zaragoza estáis?',
        respuesta: 'En la Avenida de la Almozara, justo al lado de la Plaza Europa. Si no quieres coger el coche o venir andando, las líneas 34 y 42 del autobús tienen parada a escasos metros.',
      },
      {
        pregunta: '¿Qué tipo de productos usáis en vuestra peluquería?',
        respuesta: 'Siempre usamos los mejores del mercado. En la barbería tenemos a vuestra disposición marcas tan conocidas como Suavecito, Dr. K. Soap Company, Captain Fawcett o American Crew.',
      },
    ],
  },
  final: { titulo: '¿Quieres reservar? Hazlo en un minuto.', hoy: 'Hoy', donde: 'Ubicación' },
  cookies: {
    titulo: 'Política de cookies',
    aviso: 'Para enseñarte el mapa y nuestro Instagram usamos contenido de Google y Meta, que pueden guardar cookies en tu dispositivo. Si las rechazas, la web funciona igual.',
    aceptar: 'Aceptar',
    rechazar: 'Rechazar',
    cambiar: 'Cambiar cookies',
    aceptarCookies: 'Aceptar cookies',
    sinMapa: 'Para verlo aquí, acepta las cookies de Google.',
    abrirMapa: 'Abrir en Google Maps',
  },
  noEncontrada: { titulo: 'Esta página no existe', texto: 'Puede que la dirección haya cambiado. Desde el inicio llegas a todo.', volver: 'Ir al inicio' },
  pie: {
    empleo: 'Trabaja con nosotros',
    empleoTexto: 'Mándanos tu experiencia a',
    instagram: 'Instagram',
    condiciones: 'Condiciones generales',
  },
};
