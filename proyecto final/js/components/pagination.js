/**
 * Componente: paginación (lógica pura + controles accesibles).
 */

/** Cantidad máxima de páginas para mostrarlas todas sin elipsis. */
const MAX_PAGINAS_VISIBLES = 7;

/**
 * Divide una lista en páginas. Ajusta la página pedida al rango válido.
 * @template T
 * @param {T[]} items
 * @param {number} pagina Página solicitada (empieza en 1).
 * @param {number} tamano Elementos por página.
 * @returns {{ items: T[], pagina: number, totalPaginas: number, total: number }}
 */
export function paginar(items, pagina, tamano) {
  const total = items.length;
  const totalPaginas = Math.max(1, Math.ceil(total / tamano));
  const actual = Math.min(Math.max(1, Math.trunc(pagina) || 1), totalPaginas);
  const inicio = (actual - 1) * tamano;
  return { items: items.slice(inicio, inicio + tamano), pagina: actual, totalPaginas, total };
}

/**
 * Calcula qué números mostrar; null representa una elipsis (…).
 * Ejemplo: 1 … 4 5 6 … 12
 * @param {number} pagina
 * @param {number} totalPaginas
 * @returns {(number|null)[]}
 */
function calcularVentana(pagina, totalPaginas) {
  if (totalPaginas <= MAX_PAGINAS_VISIBLES) {
    return Array.from({ length: totalPaginas }, (_, i) => i + 1);
  }
  const numeros = new Set([1, totalPaginas, pagina - 1, pagina, pagina + 1]);
  const ordenados = [...numeros].filter((n) => n >= 1 && n <= totalPaginas).sort((a, b) => a - b);
  const ventana = [];
  ordenados.forEach((n, i) => {
    if (i > 0 && n - ordenados[i - 1] > 1) ventana.push(null);
    ventana.push(n);
  });
  return ventana;
}

/**
 * Crea un botón de paginación.
 * @param {string} texto
 * @param {string} etiqueta Texto para lectores de pantalla.
 * @param {() => void} alClic
 * @param {{ deshabilitado?: boolean, activo?: boolean }} [estado]
 * @returns {HTMLButtonElement}
 */
function crearBoton(texto, etiqueta, alClic, { deshabilitado = false, activo = false } = {}) {
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "pagination__btn";
  boton.textContent = texto;
  boton.setAttribute("aria-label", etiqueta);
  boton.disabled = deshabilitado;
  if (activo) {
    boton.classList.add("pagination__btn--activo");
    boton.setAttribute("aria-current", "page");
  }
  boton.addEventListener("click", alClic);
  return boton;
}

/**
 * Crea los controles de paginación (« Anterior, números, Siguiente »).
 * @param {{ pagina: number, totalPaginas: number, onCambiar: (pagina: number) => void }} opciones
 * @returns {HTMLElement}
 */
export function crearPaginacion({ pagina, totalPaginas, onCambiar }) {
  const nav = document.createElement("nav");
  nav.className = "pagination";
  nav.setAttribute("aria-label", "Paginación");

  nav.append(crearBoton("« Anterior", "Página anterior", () => onCambiar(pagina - 1), { deshabilitado: pagina === 1 }));

  calcularVentana(pagina, totalPaginas).forEach((n) => {
    if (n === null) {
      const puntos = document.createElement("span");
      puntos.className = "pagination__puntos";
      puntos.textContent = "…";
      puntos.setAttribute("aria-hidden", "true");
      nav.append(puntos);
    } else {
      nav.append(crearBoton(String(n), `Ir a la página ${n}`, () => onCambiar(n), { activo: n === pagina }));
    }
  });

  nav.append(crearBoton("Siguiente »", "Página siguiente", () => onCambiar(pagina + 1), { deshabilitado: pagina === totalPaginas }));
  return nav;
}
