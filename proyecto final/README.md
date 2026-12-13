# Movies App

Catálogo de películas inspirado en Netflix, hecho con **JavaScript Vanilla** (módulos ES) que consume una **API REST pública** con `fetch()` y `async`/`await`, muestra los resultados en tarjetas y permite navegar con paginación.

![Página principal](capturas/01-home-escritorio.png)

## API utilizada

- **Nombre:** Devs API Hub (películas) · https://devsapihub.com/docs/api-movies
- **URL base:** `https://devsapihub.com/api-movies`
- **Endpoint usado:** `GET /api-movies` (devuelve las 30 películas).
- **Campos que se consumen:** `id`, `title`, `description`, `year`, `image_url`, `genre`, `stars`.
- **Solo se usan solicitudes `GET`.** No se crea, edita ni borra ningún dato.
- **Paginación en el cliente:** la API no pagina del lado del servidor y devuelve la colección completa. Por eso se hace un solo `fetch` al iniciar, se guarda el resultado en memoria y se muestran 6 tarjetas por página (5 páginas).

## Características

- Tarjetas construidas con JavaScript (imagen, título, año y puntuación); el HTML no contiene ninguna tarjeta.
- Paginación con « Anterior / Siguiente », números de página y estado deshabilitado en los extremos, accesible por teclado (`aria-current`, `aria-label`).
- Estados de carga (skeletons), error con botón «Reintentar» y «Sin resultados».
- Imagen de respaldo si un póster no carga.
- Extras: ventana de detalle (`<dialog>`), búsqueda por título con *debounce* y contador de resultados.
- Diseño oscuro responsive (2 columnas en móvil, 3 en tablet, 6 en escritorio).

## Estructura del proyecto

```text
proyecto final/
├── index.html                 Plantilla con contenedores vacíos
├── css/styles.css             Estilos (variables, cuadrícula, tarjetas, paginación, modal)
├── js/
│   ├── main.js                Punto de entrada: monta componentes y vista
│   ├── components/
│   │   ├── navbar.js          Cabecera con logo y buscador
│   │   ├── card.js            Tarjeta de película (retorna un nodo DOM)
│   │   ├── pagination.js      paginar() y controles de paginación
│   │   └── modal.js           Detalle de la película
│   ├── views/home.js          Estado, renderizado y estados de carga/error
│   └── services/api.js        Único lugar donde se llama a fetch()
├── capturas/                  Capturas de pantalla
├── package.json               Scripts de npm (Vite como herramienta de desarrollo)
└── README.md
```

## Cómo ejecutarlo

Se probó con **Node.js 18.19.1** y **Vite 5.4.21**, versión compatible con este entorno.

```bash
npm install
npm run dev
```

Abre la URL que imprime Vite (normalmente http://localhost:5173). Para generar la versión de producción: `npm run build` (crea `dist/`).

Sin Node.js: usa la extensión **Live Server** de VS Code o `npx serve`.

> No abras `index.html` con doble clic: los módulos ES no funcionan con `file://`, hay que servirlo por HTTP.

## Conceptos aplicados

DOM (`createElement`, `textContent`, `addEventListener`, `DocumentFragment`), `fetch` con `async`/`await` y manejo de errores con `try/catch`, validación de `response.ok`, módulos ES, componentes, vistas y servicios, `<dialog>` nativo y paginación del lado del cliente.

## Autores

Jhon Edison Pinto Hincapié y Jhogert David Bita Aldana · Ingeniería de Sistemas · Desarrollo Web 1 (2026).
Repositorio: https://github.com/JhonEdisonPinto/desarrollo_web_2026-2/tree/main/proyecto%20final
Datos: [Devs API Hub](https://devsapihub.com).
