export type Tone = 'comment' | 'keyword' | 'func' | 'success' | 'plain'
export interface TermToken {
  text: string
  tone: Tone
}
export type TermLine = TermToken[]

/** Contenido decorativo de la terminal del hero (no es prosa: no se traduce). */
export const HERO_TERMINAL: readonly TermLine[] = [
  [{ text: '// Estado de viaje en tiempo real', tone: 'comment' }],
  [
    { text: 'io.', tone: 'plain' },
    { text: 'on', tone: 'func' },
    { text: "('connection', (socket) => {", tone: 'plain' },
  ],
  [
    { text: '  socket.', tone: 'plain' },
    { text: 'on', tone: 'func' },
    { text: "('trip:update', saveTrip)", tone: 'plain' },
  ],
  [{ text: '})', tone: 'plain' }],
  [],
  [{ text: '$ npm test && docker build -t api .', tone: 'comment' }],
  [{ text: '✔ pruebas unitarias por endpoint', tone: 'success' }],
  [{ text: '✔ imagen lista para desplegar', tone: 'success' }],
]
