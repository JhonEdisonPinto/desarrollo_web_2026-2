/**
 * Componente: tarjeta de película.
 * Todo el texto de la API se asigna con textContent (sin innerHTML).
 */

const SIN_ANIO = "—";

/** Imagen de respaldo (SVG en data URI) cuando el póster no carga. */
const IMAGEN_RESPALDO =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450" viewBox="0 0 300 450">' +
      '<rect width="300" height="450" fill="#26262d"/>' +
      '<text x="150" y="235" font-family="sans-serif" font-size="22" fill="#9a9aa5" text-anchor="middle">Sin imagen</text>' +
      "</svg>"
  );

/**
 * Crea un elemento con clase y texto opcional.
 * @param {string} etiqueta
 * @param {string} clase
 * @param {string} [texto]
 * @returns {HTMLElement}
 */
function crearElemento(etiqueta, clase, texto) {
  const el = document.createElement(etiqueta);
  el.className = clase;
  if (texto !== undefined) el.textContent = texto;
  return el;
}

/**
 * Crea el póster con la imagen y la insignia de puntuación.
 * @param {import("../services/api.js").Pelicula} pelicula
 * @returns {HTMLElement}
 */
function crearPoster(pelicula) {
  const poster = crearElemento("div", "card__poster");
  const img = document.createElement("img");
  img.src = pelicula.imagen || IMAGEN_RESPALDO;
  img.alt = `Póster de ${pelicula.titulo}`;
  img.loading = "lazy";
  img.addEventListener("error", () => { img.src = IMAGEN_RESPALDO; }, { once: true });
  poster.append(img);
  if (pelicula.puntuacion !== null) {
    poster.append(crearElemento("span", "card__rating", `★ ${pelicula.puntuacion}`));
  }
  return poster;
}

/**
 * Crea la tarjeta de una película (retorna un nodo DOM).
 * @param {import("../services/api.js").Pelicula} pelicula
 * @param {{ onSeleccionar: (pelicula: import("../services/api.js").Pelicula) => void }} opciones
 * @returns {HTMLElement}
 */
export function crearTarjeta(pelicula, { onSeleccionar }) {
  const tarjeta = crearElemento("article", "card");
  tarjeta.tabIndex = 0;
  tarjeta.setAttribute("aria-label", pelicula.titulo);

  const info = crearElemento("div", "card__info");
  info.append(
    crearElemento("h3", "card__title", pelicula.titulo),
    crearElemento("p", "card__year", pelicula.anio ?? SIN_ANIO)
  );
  tarjeta.append(crearPoster(pelicula), info);

  tarjeta.addEventListener("click", () => onSeleccionar(pelicula));
  tarjeta.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter" || evento.key === " ") {
      evento.preventDefault();
      onSeleccionar(pelicula);
    }
  });
  return tarjeta;
}
