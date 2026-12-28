type Dia = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

// Horario, festivos y vacaciones. De aquí salen la tabla, el «Abierto ahora» y los datos para Google.
export interface Tramo {
  etiqueta: string;
  /** Días en inglés: los necesita Google. */
  dias: Dia[];
  /** Pares [apertura, cierre] en formato HH:MM. Vacío: cerrado. */
  horas: [string, string][];
}

export const horario: Tramo[] = [
  { etiqueta: 'Lunes', dias: ['Monday'], horas: [['16:30', '20:30']] },
  { etiqueta: 'Martes y miércoles', dias: ['Tuesday', 'Wednesday'], horas: [['09:30', '13:30'], ['16:30', '20:30']] },
  { etiqueta: 'Jueves y viernes', dias: ['Thursday', 'Friday'], horas: [['09:30', '20:30']] },
  { etiqueta: 'Sábado', dias: ['Saturday'], horas: [['09:00', '14:00']] },
  { etiqueta: 'Domingo', dias: ['Sunday'], horas: [] },
];

type Fecha = `${number}-${number}-${number}`;

export interface Cierre {
  /** Primer día cerrado, en formato AAAA-MM-DD. */
  desde: Fecha;
  /** Último día cerrado, incluido. Si es un solo día, no se pone. */
  hasta?: Fecha;
  /** Nota para vosotros: no sale en la web. */
  motivo?: string;
}

// Vacaciones y días sueltos. Los festivos de Zaragoza no hacen falta: los calcula scripts/festivos.ts cada año.
// Un día por línea, o un periodo con desde y hasta:
//   { desde: 'AAAA-MM-DD', motivo: 'Puente' },
//   { desde: 'AAAA-MM-DD', hasta: 'AAAA-MM-DD', motivo: 'Vacaciones' },
export const cierres: Cierre[] = [
  { desde: '2027-01-02', motivo: 'Sábado después de Año Nuevo' },
];

/** Festivos en los que sí abrís, con el horario de siempre: ['AAAA-MM-DD', …] */
export const festivosAbiertos: Fecha[] = [];

/** '09:00' → '9:00' */
export const hora = (h: string) => h.replace(/^0/, '');
