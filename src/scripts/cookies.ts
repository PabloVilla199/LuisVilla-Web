// Elección del visitante sobre Google e Instagram. Base.astro la lee al abrir la página y la deja en
// <html data-cookies="si | no | pendiente">.
const raiz = document.documentElement;

export const permitido = () => raiz.dataset.cookies === 'si';

export function elegir(valor: 'si' | 'no') {
  const habia = permitido();
  try {
    localStorage.setItem('cookies', JSON.stringify({ valor, fecha: Date.now() }));
  } catch {
    // Sin almacenamiento, la elección vale solo para esta página.
  }
  raiz.dataset.cookies = valor;
  delete raiz.dataset.aviso;
  // Al retirar el permiso se recarga para quitar lo que ya estaba abierto.
  if (habia && valor === 'no') location.reload();
  else document.dispatchEvent(new Event('cookies'));
}

/** Ejecuta la carga ahora si hay permiso, o en cuanto lo haya. */
export function conPermiso(cargar: () => void) {
  if (permitido()) return cargar();
  document.addEventListener('cookies', () => permitido() && cargar());
}
