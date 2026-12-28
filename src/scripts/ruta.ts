/** Dirección de una página de la web: '/cookies/' → '/cookies/' en luisvilla.es y '/LuisVilla-Web/cookies/' en la web de pruebas. */
export const ruta = (pagina: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + pagina;
