// Marca el día de hoy en los horarios ([data-dias]), escribe si está abierto ([data-estado]) y avisa de los festivos ([data-avisos]).
import { estado } from './estado';

function actualizar() {
  const { dia, cerradoHoy, avisos, titulo, detalle } = estado();
  document.querySelectorAll<HTMLElement>('[data-dias]').forEach((e) => {
    const esHoy = e.dataset.dias!.split(' ').includes(dia);
    if (esHoy) e.setAttribute('aria-current', 'date');
    else e.removeAttribute('aria-current');
    e.toggleAttribute('data-festivo', esHoy && cerradoHoy);
  });
  document.querySelectorAll('[data-estado]').forEach((e) => {
    const texto = detalle ? ` · ${detalle}` : '';
    if (e.textContent === titulo + texto) return;
    const fuerte = document.createElement('strong');
    fuerte.textContent = titulo;
    e.replaceChildren(fuerte, texto);
  });
  document.querySelectorAll('[data-avisos]').forEach((e) => { if (e.textContent !== avisos) e.textContent = avisos; });
}

actualizar();
setInterval(actualizar, 30_000);
document.addEventListener('visibilitychange', () => document.hidden || actualizar());
