# Movies App

Catálogo de películas inspirado en Netflix, construido con **JavaScript Vanilla** y módulos ES. Consume una API REST pública mediante `fetch()` y `async`/`await`, presenta las películas en tarjetas dinámicas y permite navegar con paginación.

![Página principal](capturas/01-home-escritorio.png)

## API utilizada

- **Nombre:** Devs API Hub (películas)
- **Documentación:** https://devsapihub.com/docs/api-movies
- **URL base:** `https://devsapihub.com/api-movies`
- **Endpoint utilizado:** `GET /api-movies` (devuelve 30 películas).
- **Campos consumidos:** `id`, `title`, `description`, `year`, `image_url`, `genre`, `stars`.
- Solo se utilizan solicitudes `GET`; no se crean, modifican ni eliminan datos.
- La API no ofrece paginación en el servidor. El proyecto obtiene una vez la colección y realiza la paginación en el cliente, mostrando 6 tarjetas por página.

## Características

- Tarjetas creadas con JavaScript; `index.html` no contiene datos ni tarjetas de películas.
- Paginación con controles Anterior/Siguiente, números de página y estados deshabilitados en los extremos.
- Controles accesibles con `aria-current`, `aria-label` y navegación por teclado.
- Estados de carga, error, reintento y sin resultados.
- Imagen de respaldo cuando un póster no carga.
- Ventana de detalle creada con el elemento nativo `<dialog>`.
- Búsqueda por título con *debounce* y contador de resultados.
- Diseño oscuro y adaptable a escritorio, tablet y móvil.

## Estructura del proyecto

```text
proyecto final/
├── index.html                 Plantilla HTML con contenedores vacíos
├── css/
│   └── styles.css             Variables, estilos, cuadrícula y diseño responsive
├── js/
│   ├── main.js                Punto de entrada y coordinador
│   ├── components/
│   │   ├── navbar.js          Cabecera y buscador
│   │   ├── card.js            Construcción de tarjetas
│   │   ├── pagination.js      Controles y paginación
│   │   └── modal.js           Ventana de detalle
│   ├── views/
│   │   └── home.js            Estado y renderizado principal
│   └── services/
│       └── api.js             Único lugar donde se usa fetch()
├── capturas/
│   ├── 01-home-escritorio.png
│   ├── 02-paginacion-pagina-3.png
│   ├── 03-modal-detalle.png
│   ├── 04-movil.png
│   └── 05-estado-error.png
├── package.json               Nombre y scripts del proyecto
├── package-lock.json          Dependencias bloqueadas por npm
└── README.md                  Documentación del proyecto
```

## Requisitos

- Node.js y npm.
- El proyecto fue comprobado con Node.js `18.19.1` y Vite `5.4.21`.

## Cómo ejecutar y probar

Desde una terminal ubicada en `proyecto final/`:

```bash
npm install
npm run dev
```

Abre la dirección que muestre Vite, normalmente:

```text
http://localhost:5173/
```

Para detener el servidor, presiona `Ctrl+C`.

Para comprobar la compilación de producción:

```bash
npm run build
npm run preview
```

Vite genera temporalmente la carpeta `dist/` al ejecutar la compilación. Esta carpeta y `node_modules/` no forman parte de los archivos fuente ni deben entregarse.

> Los módulos ES no funcionan al abrir `index.html` directamente con `file://`; debe utilizarse un servidor HTTP como Vite o Live Server.

## Conceptos aplicados

DOM con `createElement`, `textContent` y `addEventListener`; `fetch` con `async`/`await`; `try/catch`; validación de `response.ok`; módulos ES; estructura modular; componentes; servicios; `<dialog>` nativo y paginación del lado del cliente.

## Autores

Jhon Edison Pinto Hincapié y Jhogert David Bita Aldana · Ingeniería de Sistemas · Desarrollo Web 1 (2026).

Repositorio: https://github.com/JhonEdisonPinto/desarrollo_web_2026-2/tree/main/proyecto%20final

Datos: [Devs API Hub](https://devsapihub.com).
