/**
 * Punto de entrada: monta los componentes y la vista principal.
 */
import { crearNavbar } from "./components/navbar.js";
import { crearModal } from "./components/modal.js";
import { mostrarHome } from "./views/home.js";

const NOMBRE_APP = "Movies App";

/** Coordina el montaje de la aplicación. */
async function iniciar() {
  const modal = crearModal();
  let vista = null;

  document.getElementById("navbar").append(
    crearNavbar({ nombre: NOMBRE_APP, onBuscar: (texto) => vista?.buscar(texto) })
  );

  vista = await mostrarHome(document.getElementById("app"), { onSeleccionar: modal.abrir });
}

iniciar();
