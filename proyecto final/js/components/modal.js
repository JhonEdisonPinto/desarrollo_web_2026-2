/**
 * Componente: ventana de detalle de una película (elemento nativo <dialog>).
 */

/**
 * Crea un elemento con clase y texto.
 * @param {string} etiqueta
 * @param {string} clase
 * @param {string} texto
 * @returns {HTMLElement}
 */
function crearElemento(etiqueta, clase, texto) {
  const el = document.createElement(etiqueta);
  el.className = clase;
  el.textContent = texto;
  return el;
}

/**
 * Crea y monta el modal una sola vez.
 * @returns {{ abrir: (pelicula: import("../services/api.js").Pelicula) => void, cerrar: () => void }}
 */
export function crearModal() {
  const dialogo = document.createElement("dialog");
  dialogo.className = "modal";
  dialogo.setAttribute("aria-labelledby", "modal-titulo");

  const cerrarBtn = document.createElement("button");
  cerrarBtn.type = "button";
  cerrarBtn.className = "modal__cerrar";
  cerrarBtn.textContent = "Cerrar";

  const cuerpo = document.createElement("div");
  cuerpo.className = "modal__cuerpo";
  dialogo.append(cerrarBtn, cuerpo);
  document.body.append(dialogo);

  const cerrar = () => dialogo.close();
  cerrarBtn.addEventListener("click", cerrar);
  // Clic en el fondo oscuro (fuera del contenido) cierra el modal.
  dialogo.addEventListener("click", (evento) => {
    if (evento.target === dialogo) cerrar();
  });

  /** @param {import("../services/api.js").Pelicula} pelicula */
  function abrir(pelicula) {
    const img = document.createElement("img");
    img.className = "modal__poster";
    img.src = pelicula.imagen;
    img.alt = `Póster de ${pelicula.titulo}`;

    const titulo = crearElemento("h2", "modal__titulo", pelicula.titulo);
    titulo.id = "modal-titulo";
    const meta = crearElemento(
      "p",
      "modal__meta",
      [pelicula.anio ?? "—", pelicula.generos.join(", "), pelicula.puntuacion !== null ? `★ ${pelicula.puntuacion}` : ""]
        .filter(Boolean)
        .join(" · ")
    );
    const texto = crearElemento("p", "modal__descripcion", pelicula.descripcion || "Sin descripción disponible.");

    const detalle = document.createElement("div");
    detalle.className = "modal__detalle";
    detalle.append(titulo, meta, texto);
    cuerpo.replaceChildren(img, detalle);
    dialogo.showModal();
  }

  return { abrir, cerrar };
}
