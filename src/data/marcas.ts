import type { ImageMetadata } from 'astro';
import fawcett from '../assets/marcas/captain-fawcett.png';
import suavecito from '../assets/marcas/suavecito.png';
import crew from '../assets/marcas/american-crew.png';
import drk from '../assets/marcas/dr-k.png';
import apothecary from '../assets/marcas/apothecary87.png';
import georgia from '../assets/marcas/sweet-georgia-brown.png';

export const marcas: { nombre: string; logo: ImageMetadata }[] = [
  { nombre: 'Captain Fawcett', logo: fawcett },
  { nombre: 'Suavecito', logo: suavecito },
  { nombre: 'American Crew', logo: crew },
  { nombre: 'Dr K Soap Co.', logo: drk },
  { nombre: 'Apothecary87', logo: apothecary },
  { nombre: 'Sweet Georgia Brown', logo: georgia },
];
