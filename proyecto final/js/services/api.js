/**
 * Servicio de acceso a la API REST (único lugar donde se usa fetch).
 * API: Devs API Hub, endpoint de películas. Solo se usan solicitudes GET.
 */

/**
 * @typedef {Object} Pelicula
 * @property {number|string} id
 * @property {string} titulo
 * @property {string} descripcion
 * @property {number|null} anio
 * @property {string} imagen
 * @property {string[]} generos
 * @property {number|null} puntuacion
 */

const BASE_URL = "https://devsapihub.com/api-movies";

/** Caché en memoria: evita repetir la petición al cambiar de página. */
let cache = null;

/**
 * Convierte un objeto de la API al modelo interno de la aplicación.
 * @param {Object} p Película tal como la entrega la API.
 * @returns {Pelicula}
 */
function normalizarPelicula(p) {
  return {
    id: p.id,
    titulo: p.title ?? "Sin título",
    descripcion: p.description ?? "",
    anio: p.year ?? null,
    imagen: p.image_url ?? "",
    generos: Array.isArray(p.genre) ? p.genre : [],
    puntuacion: typeof p.stars === "number" ? p.stars : null,
  };
}

/**
 * Obtiene todas las películas con una solicitud GET.
 * Lanza un Error si la API responde con un código no exitoso.
 * @returns {Promise<Pelicula[]>}
 */
export async function obtenerPeliculas() {
  if (cache) return cache;
  const response = await fetch(BASE_URL);
  if (!response.ok) {
    throw new Error(`La API respondió con el código ${response.status}`);
  }
  const datos = await response.json();
  cache = datos.map(normalizarPelicula);
  return cache;
}
