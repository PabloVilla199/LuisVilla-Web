// Calcula si la barbería está abierta. No toca la página, así se puede probar con cualquier fecha.
import { cierres, festivosAbiertos, hora, horario } from '../data/horario';
import { festivos } from './festivos';

type Fecha = (typeof festivosAbiertos)[number];

const DIAS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const enMadrid = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Madrid', hourCycle: 'h23',
  year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
});

/** Fecha (AAAA-MM-DD) y hora (HH:MM) en Zaragoza. */
function local(ahora: Date) {
  const p = Object.fromEntries(enMadrid.formatToParts(ahora).map(({ type, value }) => [type, value]));
  return { fecha: `${p.year}-${p.month}-${p.day}`, reloj: `${p.hour}:${p.minute}` };
}

function sumar(fecha: string, dias: number) {
  const d = new Date(`${fecha}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + dias);
  return d.toISOString().slice(0, 10);
}

const diaSemana = (fecha: string) => DIAS[new Date(`${fecha}T00:00:00Z`).getUTCDay()];
const enCierre = (fecha: string) => cierres.some(({ desde, hasta = desde }) => desde <= fecha && fecha <= hasta);
const esFestivo = (fecha: string) =>
  festivos(Number(fecha.slice(0, 4))).has(fecha as Fecha) && !festivosAbiertos.includes(fecha as Fecha);
const horasNormales = (fecha: string) => horario.find(({ dias }) => (dias as string[]).includes(diaSemana(fecha)))?.horas ?? [];
const horasDe = (fecha: string) => (enCierre(fecha) || esFestivo(fecha) ? [] : horasNormales(fecha));

function cuando(fecha: string, faltan: number) {
  if (faltan === 0) return 'hoy';
  if (faltan === 1) return 'mañana';
  const formato: Intl.DateTimeFormatOptions = faltan < 7 ? { weekday: 'long' } : { day: 'numeric', month: 'long' };
  return `el ${new Date(`${fecha}T00:00:00Z`).toLocaleDateString('es-ES', { ...formato, timeZone: 'UTC' })}`;
}

/** Días seguidos en los que tocaba abrir y se cierra, desde uno dado. Los domingos no cortan la racha. */
function racha(desde: string) {
  const dias: string[] = [];
  for (let d = desde; ; d = sumar(d, 1)) {
    if (!horasNormales(d).length) continue;
    if (horasDe(d).length) return dias;
    dias.push(d);
  }
}

/** Un cierre con desde y hasta son vacaciones. Un día suelto pegado a un festivo cuenta como festivo. */
function motivo(dias: string[]) {
  if (dias.some((d) => cierres.some(({ desde, hasta }) => hasta && desde <= d && d <= hasta))) return ' por vacaciones';
  return dias.some(esFestivo) ? ' por festivo' : '';
}

const fechaLarga = (fecha: string, conMes = true) => {
  const parte = (o: Intl.DateTimeFormatOptions) => new Date(`${fecha}T00:00:00Z`).toLocaleDateString('es-ES', { ...o, timeZone: 'UTC' });
  return `${parte({ weekday: 'long' })} ${parte({ day: 'numeric' })}${conMes ? ` de ${parte({ month: 'long' })}` : ''}`;
};

/** Cierres que empiezan en los próximos 7 días: «El viernes 1 y el sábado 2 de enero cerramos por festivo.» */
function proximosCierres(hoy: string) {
  const avisos: string[] = [];
  // Si hoy ya está cerrado, el estado dice cuándo se abre: se avisa a partir de ahí
  const actual = racha(hoy);
  let visto = actual[0] === hoy ? actual.at(-1)! : hoy;
  for (let n = 1; n <= 7; n++) {
    const dia = sumar(hoy, n);
    if (dia <= visto || !horasNormales(dia).length || horasDe(dia).length) continue;
    const dias = racha(dia);
    const ultimo = (visto = dias.at(-1)!);
    const primero = fechaLarga(dia, dias.length === 1 || dia.slice(0, 7) !== ultimo.slice(0, 7));
    const cuales = dias.length === 1 ? `El ${primero}`
      : dias.length === 2 ? `El ${primero} y el ${fechaLarga(ultimo)}`
      : `Del ${primero} al ${fechaLarga(ultimo)}`;
    avisos.push(`${cuales} cerramos${motivo(dias)}.`);
  }
  return avisos.join(' ');
}

/** Todos los días de la racha a la que pertenece una fecha cerrada. */
function rachaEntera(fecha: string) {
  let inicio = fecha;
  for (let d = fecha; !horasDe(d).length; d = sumar(d, -1)) inicio = d;
  return racha(inicio);
}

export function estado(ahora = new Date()) {
  const { fecha, reloj } = local(ahora);
  const hoy = { dia: diaSemana(fecha), cerradoHoy: horasNormales(fecha).length > 0 && !horasDe(fecha).length, avisos: proximosCierres(fecha) };
  const cerrado = `Cerrado${enCierre(fecha) ? motivo(rachaEntera(fecha)) : esFestivo(fecha) ? ' por festivo' : ''}`;

  const tramo = horasDe(fecha).find(([abre, cierra]) => abre <= reloj && reloj < cierra);
  if (tramo) return { ...hoy, abierto: true, titulo: 'Abierto ahora', detalle: `cierra a las ${hora(tramo[1])}` };

  // Próxima apertura, mirando hasta dos meses por si hay vacaciones
  for (let n = 0; n < 60; n++) {
    const dia = sumar(fecha, n);
    const proximo = horasDe(dia).find(([abre]) => n > 0 || abre > reloj);
    if (proximo) return { ...hoy, abierto: false, titulo: cerrado, detalle: `abre ${cuando(dia, n)} a las ${hora(proximo[0])}` };
  }
  return { ...hoy, abierto: false, titulo: cerrado, detalle: '' };
}
