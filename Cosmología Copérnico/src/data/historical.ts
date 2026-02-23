export interface HistoricalSection {
  id: string;
  title: string;
  content: HistoricalContent[];
}

export interface HistoricalContent {
  type: 'text' | 'quote' | 'list' | 'highlight';
  content: string;
  items?: string[];
  author?: string;
}

export const HISTORICAL_SECTIONS: HistoricalSection[] = [
  {
    id: 'geocentric-context',
    title: 'El Modelo Geocéntrico',
    content: [
      {
        type: 'text',
        content: 'Antes de Copérnico, la visión dominante situaba la Tierra en el centro del universo, rodeada por esferas que transportaban los cuerpos celestes.',
      },
      {
        type: 'list',
        content: '',
        items: [
          'Los planetas giraban en epiciclos (círculos pequeños)',
          'El sistema era matemáticamente complejo',
          'Coincidía con la experiencia sensorial cotidiana',
        ],
      },
    ],
  },
  {
    id: 'copernican-change',
    title: 'El Cambio Copernicano',
    content: [
      {
        type: 'highlight',
        content: 'El cambio más radical fue redefinir qué movimientos eran "reales" y cuáles "aparentes". El movimiento diario del cielo no era el giro de las esferas, sino la rotación de la Tierra.',
      },
      {
        type: 'text',
        content: 'La Tierra dejaba de ser el centro único del cosmos para convertirse en "un planeta más".',
      },
    ],
  },
];

export const COPERNICUS_BIO = {
  name: 'Nicolás Copérnico',
  dates: '1473-1543',
  majorWork: 'De revolutionibus orbium coelestium (1543)',
};

export const TIMELINE_EVENTS = [
  {
    year: '1473',
    title: 'Nacimiento',
  },
  {
    year: '1510',
    title: 'Primeros escritos heliocéntricos',
  },
  {
    year: '1543',
    title: 'Publicación de De revolutionibus',
  },
];
