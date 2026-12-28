export interface Servicio {
  nombre: string;
  /** Escribe el precio tal como debe verse, por ejemplo '15 €'. Vacío: se muestra "Consultar". */
  precio: string;
}

export const precioPendiente = 'Consultar';

export const servicios: Servicio[] = [
  { nombre: 'Cortar y lavar', precio: '' },
  { nombre: 'Corte de pelo y barba', precio: '' },
  { nombre: 'Arreglo de barba', precio: '' },
  { nombre: 'Baño de color', precio: '' },
];
