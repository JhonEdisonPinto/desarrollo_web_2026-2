/**
 * Componente: barra de navegación con logo y búsqueda por título.
 */

const RETRASO_BUSQUEDA_MS = 250;

/**
 * Crea la cabecera de la aplicación.
 * @param {{ nombre: string, onBuscar: (texto: string) => void }} opciones
 * @returns {HTMLElement}
 */
export function crearNavbar({ nombre, onBuscar }) {
  const barra = document.createElement("div");
  barra.className = "navbar";

  const logo = document.createElement("a");
  logo.className = "navbar__logo";
  logo.href = "./";
  logo.textContent = nombre;

  const buscador = document.createElement("input");
  buscador.type = "search";
  buscador.className = "navbar__buscador";
  buscador.placeholder = "Buscar por título…";
  buscador.setAttribute("aria-label", "Buscar película por título");

  // Debounce: se espera a que el usuario deje de escribir antes de filtrar.
  let temporizador;
  buscador.addEventListener("input", () => {
    clearTimeout(temporizador);
    temporizador = setTimeout(() => onBuscar(buscador.value), RETRASO_BUSQUEDA_MS);
  });

  barra.append(logo, buscador);
  return barra;
}
