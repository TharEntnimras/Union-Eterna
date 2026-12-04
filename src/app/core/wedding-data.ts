/* ============================================================
   Datos de la boda — Kevin & Sandra
   Todo el contenido editable vive aquí.
   ============================================================ */

export interface StoryChapter {
  year: string;
  title: string;
  text: string;
  image: string;
}

export interface GalleryItem {
  image: string;
  caption: string;
  span?: 'wide' | 'tall' | 'normal';
  position?: string;
}

export interface ItineraryItem {
  time: string;
  title: string;
  text: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const WEDDING = {
  couple: {
    first: 'Kevin',
    second: 'Sandra',
    monogram: 'K & S',
  },

  /** Fecha/hora del evento (hora de Bolivia, UTC-4) */
  date: '2026-12-19T11:00:00-04:00',
  dateLong: 'Sábado 19 de Diciembre, 2026',
  dateShort: '19 · 12 · 2026',
  time: '11:00 A.M.',
  city: 'La Paz, Bolivia',

  venue: {
    name: 'Restaurante Kawsay',
    address: 'Calle 16-B, esq. Av. Obando Candia',
    zone: 'Zona Irpavi — La Paz, Bolivia',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Restaurante+Kawsay+Irpavi+La+Paz',
    mapsEmbed:
      'https://www.google.com/maps?q=Restaurante%20Kawsay%2C%20Irpavi%2C%20La%20Paz&output=embed',
  },

  rsvp: {
    deadline: '10 de diciembre de 2026',
    phones: ['76218876', '76235670'],
    whatsapp: '59176218876',
  },

  hashtag: '#KevinYSandra2026',

  phrase: {
    text: 'Uno solo puede ser vencido, pero dos pueden resistir. ¡La cuerda de tres hilos no se rompe fácilmente!',
    source: 'Eclesiastés 4:12',
  },

  /** Enlaces de calendario */
  calendar: {
    google:
      'https://calendar.google.com/calendar/render?action=TEMPLATE' +
      '&text=Boda%20de%20Kevin%20%26%20Sandra' +
      '&dates=20261219T150000Z/20261220T000000Z' +
      '&location=Restaurante%20Kawsay%2C%20Irpavi%2C%20La%20Paz' +
      '&details=Nos%20place%20invitarlos%20a%20compartir%20nuestro%20amor%20y%20uni%C3%B3n%20matrimonial.',
    ics: 'union-eterna.ics',
  },

  dressCode: {
    title: 'Formal · Etiqueta',
    text: 'Te invitamos a vestir con elegancia para acompañarnos en este día tan especial. Sugerimos una paleta cálida y romántica.',
    palette: [
      { name: 'Rosa', color: '#d98e8e' },
      { name: 'Salvia', color: '#8fa783' },
      { name: 'Mostaza', color: '#d8a73f' },
      { name: 'Cielo', color: '#a7c3cc' },
      { name: 'Crema', color: '#efe3cf' },
    ],
    note: 'Por favor, reservar el blanco para la novia.',
  },

  gifts: {
    title: 'Lluvia de sobres',
    text: 'Tu presencia es nuestro mejor regalo. Si además deseas tener un detalle con nosotros, será bienvenida una lluvia de sobres el día de la celebración.',
  },

  /** Capítulos de la historia (las fechas provienen de las fotos) */
  story: [
    {
      year: '2025',
      title: 'La chispa',
      text: 'Entre risas, miradas cómplices y la certeza de que algo bonito empezaba, supimos que este camino lo queríamos recorrer juntos.',
      image: 'img-20250920-193452',
    },
    {
      year: '2025',
      title: 'Aventuras que nos unen',
      text: 'Cumbres, cañones y atardeceres que nos recordaron que lo mejor de viajar es hacerlo de la mano.',
      image: 'img-20251226-170130',
    },
    {
      year: '2026',
      title: 'Nuestra ciudad',
      text: 'La Paz nos vio crecer, reír y soñar. Bajo su cielo y frente al Illimani, decidimos decirnos «para siempre».',
      image: 'img-20260425-183110',
    },
    {
      year: '2026',
      title: 'La familia',
      text: 'Los días simples, los abrazos y nuestra gente querida. Ahí entendimos que el amor también se construye en lo cotidiano.',
      image: 'img-20260501-122724',
    },
  ] as StoryChapter[],

  gallery: [
    { image: 'img-20250920-193443', caption: 'Una noche de fiesta', span: 'wide', position: 'center 40%' },
    { image: 'img-20250927-193615', caption: 'Papel picado y alegría', span: 'normal', position: 'center 20%' },
    { image: 'img-20251025-134141', caption: 'Tardes de pasta y vino', span: 'normal', position: 'center 25%' },
    { image: 'img-20251114-115222', caption: 'Escapadas juntos', span: 'tall', position: 'center 45%' },
    { image: 'img-20251210-204752', caption: 'La ciudad en diciembre', span: 'normal', position: 'center 30%' },
    { image: 'img-20251226-150621', caption: 'Cañones y aventura', span: 'normal', position: 'center 30%' },
    { image: 'img-20251227-140223', caption: 'Pequeños en un mundo inmenso', span: 'wide', position: 'center 55%' },
    { image: 'img-20260207-172450', caption: 'Su sonrisa favorita', span: 'normal', position: 'center 30%' },
    { image: 'img-20260425-183110', caption: 'Reflejos de nosotros', span: 'normal', position: 'center 45%' },
  ] as GalleryItem[],

  itinerary: [
    { time: '11:00', title: 'Llegada', text: 'Los recibimos en el Restaurante Kawsay para comenzar la celebración.' },
    { time: '12:30', title: 'Ceremonia civil', text: 'El momento en que unimos nuestras vidas ante ustedes.' },
    { time: '13:00', title: 'Brindis', text: 'Alzamos las copas para celebrar este nuevo comienzo.' },
    { time: '13:30', title: 'Almuerzo', text: 'Compartimos la mesa y los mejores sabores.' },
    { time: '14:30', title: 'A bailar', text: 'Que la música y la alegría nos acompañen hasta el final.' },
  ] as ItineraryItem[],

  faq: [
    {
      question: '¿Hasta cuándo debo confirmar mi asistencia?',
      answer:
        'Te agradeceremos confirmar tu asistencia hasta el 10 de diciembre de 2026, para organizar cada detalle con cariño.',
    },
    {
      question: '¿Puedo llevar a mi acompañante o a mis hijos?',
      answer:
        'Cada invitación está pensada para las personas indicadas en ella. Si tienes dudas, escríbenos y lo revisamos juntos con gusto.',
    },
    {
      question: '¿Cómo llego al Restaurante Kawsay?',
      answer:
        'El restaurante se encuentra en Calle 16-B, esq. Av. Obando Candia, Zona Irpavi. En esta misma web encontrarás el mapa y el botón para abrirlo en Google Maps.',
    },
    {
      question: '¿Hay estacionamiento?',
      answer:
        'Sí, el restaurante cuenta con espacio para estacionar. Aun así, te recomendamos llegar con tiempo y, si es posible, compartir vehículo.',
    },
    {
      question: '¿Cómo debo vestirme para la boda?',
      answer:
        'La celebración es formal. Te sugerimos una paleta cálida y romántica; reserva el blanco para la novia.',
    },
  ] as FaqItem[],
};

/** Devuelve la ruta de una variante optimizada. */
export function img(slug: string, width: number): string {
  return `images/${slug}-${width}.webp`;
}

/** srcset con las variantes disponibles. */
export function srcset(slug: string): string {
  return [640, 1000, 1400, 2000]
    .map((w) => `${img(slug, w)} ${w}w`)
    .join(', ');
}
