// Festivos de Zaragoza de cualquier año, calculados: nacionales, de Aragón y los dos de la ciudad.
type Fecha = `${number}-${number}-${number}`;

const FIJOS = {
  '01-01': 'Año Nuevo',
  '01-06': 'Reyes',
  '01-29': 'San Valero',
  '03-05': 'Cincomarzada',
  '04-23': 'San Jorge',
  '05-01': 'Fiesta del Trabajo',
  '08-15': 'Asunción',
  '10-12': 'El Pilar',
  '11-01': 'Todos los Santos',
  '12-06': 'Día de la Constitución',
  '12-08': 'Inmaculada',
  '12-25': 'Navidad',
};

const iso = (d: Date) => d.toISOString().slice(0, 10) as Fecha;
const mas = (d: Date, dias: number) => new Date(d.getTime() + dias * 864e5);

/** Domingo de Pascua (algoritmo de Meeus). */
function pascua(año: number) {
  const a = año % 19, b = Math.floor(año / 100), c = año % 100;
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const n = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114;
  return new Date(Date.UTC(año, Math.floor(n / 31) - 1, (n % 31) + 1));
}

/** Fecha y nombre de cada festivo del año. Si cae en domingo, también es fiesta el lunes: es lo habitual en Aragón. */
export function festivos(año: number) {
  const lista = new Map<Fecha, string>();
  for (const [dia, nombre] of Object.entries(FIJOS)) {
    const d = new Date(`${año}-${dia}T00:00:00Z`);
    lista.set(iso(d), nombre);
    if (d.getUTCDay() === 0) lista.set(iso(mas(d, 1)), nombre);
  }
  lista.set(iso(mas(pascua(año), -3)), 'Jueves Santo');
  lista.set(iso(mas(pascua(año), -2)), 'Viernes Santo');
  return lista;
}
