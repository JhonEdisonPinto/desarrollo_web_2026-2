/**
 * Vista principal: estado, renderizado y estados de carga/error/vacío.
 */
import { obtenerPeliculas } from "../services/api.js";
import { crearTarjeta } from "../components/card.js";
import { paginar, crearPaginacion } from "../components/pagination.js";

/** Tarjetas por página (la API devuelve 30 películas: 5 páginas). */
const PAGE_SIZE = 6;
const CANTIDAD_SKELETONS = PAGE_SIZE;

/**
 * Crea un mensaje de estado (error o vacío) con botón opcional.
 * @param {string} titulo
 * @param {string} detalle
 * @param {{ texto: string, accion: () => void }} [boton]
 * @returns {HTMLElement}
 */
function crearMensaje(titulo, detalle, boton) {
  const caja = document.createElement("div");
  caja.className = "estado";
  const h = document.createElement("h2");
  h.textContent = titulo;
  const p = document.createElement("p");
  p.textContent = detalle;
  caja.append(h, p);
  if (boton) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "estado__boton";
    b.textContent = boton.texto;
    b.addEventListener("click", boton.accion);
    caja.append(b);
  }
  return caja;
}

/**
 * Cuadrícula de skeletons mientras se espera la respuesta.
 * @returns {HTMLElement}
 */
function crearSkeletons() {
  const grilla = document.createElement("div");
  grilla.className = "grid";
  grilla.setAttribute("aria-busy", "true");
  const fragmento = document.createDocumentFragment();
  for (let i = 0; i < CANTIDAD_SKELETONS; i++) {
    const sk = document.createElement("div");
    sk.className = "card card--skeleton";
    fragmento.append(sk);
  }
  grilla.append(fragmento);
  return grilla;
}

/**
 * Monta la vista principal en el contenedor.
 * @param {HTMLElement} contenedor
 * @param {{ onSeleccionar: (pelicula: import("../services/api.js").Pelicula) => void }} opciones
 * @returns {Promise<{ buscar: (texto: string) => void }>}
 */
export async function mostrarHome(contenedor, { onSeleccionar }) {
  let peliculas = [];
  let filtradas = [];

  /** Dibuja la página n de la lista filtrada. */
  function renderizarPagina(n) {
    const resultado = paginar(filtradas, n, PAGE_SIZE);
    if (resultado.total === 0) {
      contenedor.replaceChildren(crearMensaje("Sin resultados", "No hay películas que coincidan con tu búsqueda."));
      return;
    }
    const grilla = document.createElement("div");
    grilla.className = "grid";
    grilla.append(...resultado.items.map((p) => crearTarjeta(p, { onSeleccionar })));

    const contador = document.createElement("p");
    contador.className = "contador";
    const desde = (resultado.pagina - 1) * PAGE_SIZE + 1;
    contador.textContent = `Mostrando ${desde}–${desde + resultado.items.length - 1} de ${resultado.total}`;

    contenedor.replaceChildren(contador, grilla);
    if (resultado.totalPaginas > 1) {
      contenedor.append(crearPaginacion({ pagina: resultado.pagina, totalPaginas: resultado.totalPaginas, onCambiar: cambiarPagina }));
    }
  }

  /** Cambia de página y vuelve al inicio con scroll suave. */
  function cambiarPagina(n) {
    renderizarPagina(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /** Pide los datos a la API y maneja los estados de carga y error. */
  async function cargar() {
    contenedor.replaceChildren(crearSkeletons());
    try {
      peliculas = await obtenerPeliculas();
      filtradas = peliculas;
      renderizarPagina(1);
    } catch (error) {
      console.error(error);
      contenedor.replaceChildren(
        crearMensaje("No pudimos cargar las películas", "Revisa tu conexión e inténtalo de nuevo.", { texto: "Reintentar", accion: cargar })
      );
    }
  }

  /** Filtra en memoria por título y vuelve a la página 1. */
  function buscar(texto) {
    const termino = texto.trim().toLowerCase();
    filtradas = peliculas.filter((p) => p.titulo.toLowerCase().includes(termino));
    renderizarPagina(1);
  }

  await cargar();
  return { buscar };
}
