# Guía para Claude Code — Proyecto de Aula PA3-4 (Desarrollo Web 1)

> **Para Claude Code:** este archivo es tu especificación completa. Resume el enunciado (`docs/DESARROLLO_WEB_proyecto_final.pdf`) y lo que se vio en clase (`docs/DOM-API.pdf`, `docs/node_js_npm.pdf`, `docs/proyecto_front_end_con_node.pdf`). No necesitas releer los PDFs completos; consúltalos solo ante una duda concreta.
> El documento a entregar parte de `entrega/DESARROLLO_WEB_proyecto_final_Final.docx` (el enunciado, ya con el encabezado y los datos de los integrantes diligenciados). Todo el trabajo va **dentro de la carpeta `proyecto final/`** del repositorio de GitHub de la asignatura (sección 2.1).
> Objetivo: entregar un proyecto que cumpla **todos** los requisitos y los criterios de evaluación con la mejor nota posible.

---

## 0. Cómo usar esta guía (para el usuario)

### 0.1 Archivos que le pasas a Claude Code

| Archivo | Dónde va (dentro de `proyecto final/`) | Para qué lo usa Claude Code |
|---|---|---|
| `GUIA_PROYECTO_CLAUDE_CODE.md` | raíz | Esta especificación. |
| `DESARROLLO_WEB_proyecto_final_Final.docx` | `entrega/` | Documento de la evaluación con el encabezado y los integrantes ya diligenciados. Se completa (códigos, capturas, README, video) y **nunca se sobrescribe**: se genera una copia (sección 13). |
| `DESARROLLO_WEB_proyecto_final.pdf` | `docs/` | Enunciado original, solo para consultas puntuales. |
| `DOM-API.pdf` | `docs/` | Material de clase: DOM y `fetch`. |
| `node_js_npm.pdf` | `docs/` | Material de clase: npm, `package.json`, scripts. |
| `proyecto_front_end_con_node.pdf` | `docs/` | Material de clase: estructura modular con Node/Vite. |

- Con estos 6 archivos hay todo lo necesario. **Ya no se usan** `DES_WEB1_EVAL03_Pinto_Bita.docx` ni `preparar_encabezado.py` (versiones anteriores de esta guía): el encabezado ya viene en el `.docx` y el script que rellena el documento está en el **Anexo A** de esta guía.
- Si los 6 archivos están sueltos en la carpeta, Claude Code los ordena en la Fase 0 (los `.pdf` a `docs/`, el `.docx` a `entrega/`).

### 0.2 Preparar el repositorio y arrancar

1. Clona el repositorio y crea la carpeta del proyecto **dentro** de él (el nombre lleva un espacio, así que va entre comillas):

   ```bash
   git clone https://github.com/JhonEdisonPinto/desarrollo_web_2026-2.git
   cd desarrollo_web_2026-2
   mkdir "proyecto final"
   ```

2. Copia dentro de `proyecto final/` los 6 archivos de la tabla anterior.
3. Abre esa carpeta en VS Code y abre Claude Code **en ella**: `cd "proyecto final"` y luego `claude`. Activa **Plan mode** para la primera respuesta y pega este prompt:

> Lee `GUIA_PROYECTO_CLAUDE_CODE.md` completa. Trabaja solo dentro de esta carpeta (`proyecto final/` del repositorio de GitHub); no toques las demás carpetas del repo. Mis datos y valores por defecto ya están en la sección 2: no me hagas preguntas salvo que algo te bloquee. Ejecuta las fases de la sección 6 en orden; al terminar cada fase haz `git commit` y `git push`, y no pases a la siguiente sin cumplir su criterio de salida. El documento de entrega se genera a partir de `entrega/DESARROLLO_WEB_proyecto_final_Final.docx` con el script del Anexo A (sección 13). Al final entrégame el resumen de la sección 13.4.

**Consejo para el plan Pro (límites de uso):** trabaja por fases, no pidas todo en un solo mensaje, y usa `/clear` entre fases grandes (el estado queda en los archivos y en los commits).

---

## 1. Resumen del enunciado

Crear una página web que muestre un **catálogo de películas** (o álbumes/series) con interfaz inspirada en Netflix o Spotify, usando datos de una **API REST pública**, con **JavaScript Vanilla**.

### Requisitos obligatorios (cada uno debe poder demostrarse)

| # | Requisito del enunciado | Cómo se cumple |
|---|---|---|
| R1 | Consumir una API REST pública con solicitudes **HTTP GET** | Solo `GET` contra Devs API Hub (sección 3) |
| R2 | Obtener la información con **`fetch()` + `async`/`await`** | Todo en `js/services/api.js`, sin `.then()` |
| R3 | Mostrar los resultados en **tarjetas (cards)** | `js/components/card.js` |
| R4 | Cada tarjeta con **imagen, título y año** como mínimo | Los tres siempre visibles, con valores de respaldo si faltan |
| R5 | **Paginación** para navegar entre resultados | `js/components/pagination.js` + estado en `js/views/home.js` |
| R6 | Tarjetas **construidas con JavaScript**, nunca escritas en el HTML | `index.html` no contiene ninguna tarjeta |
| R7 | **Estructura modular** de la clase | Árbol de la sección 4 |

### Entregables

- **A.** Código fuente completo (`index.html` con la plantilla del profesor + archivos JS/CSS).
- **B.** Capturas de pantalla de la app funcionando (carpeta `capturas/` e insertadas en el `.docx`).
- **C.** `README.md`: estructura del proyecto, instrucciones para ejecutarlo y API utilizada.
- **D.** Video corto del funcionamiento (**lo graban el usuario o su compañero**; no lo hagas tú).
- **Formato de entrega:** el documento de la evaluación diligenciado en `.docx`, copia en `.pdf`, todo dentro de un archivo comprimido con los archivos del proyecto.

### Criterios de evaluación (para priorizar esfuerzo)

| Criterio | Peso | Qué cuidar |
|---|---|---|
| Uso de API REST | 12.5 % | GET + fetch + async/await + `try/catch` + validar `response.ok` + servicio centralizado |
| Implementación de la paginación | 12.5 % | Funciona, es clara, maneja bordes (primera/última página), accesible |
| Presentación, organización, calidad del código y video | 25 % | Diseño pulido, estructura modular, código limpio y comentado, README, capturas |

---

## 2. Datos ya conocidos (no hagas preguntas)

Salen de la entrega anterior (EVAL03, mismo profesor y misma asignatura) y ya están escritos en el encabezado de `entrega/DESARROLLO_WEB_proyecto_final_Final.docx`. Úsalos tal cual; **no inventes ni modifiques ninguno**.

| Campo | Integrante 1 | Integrante 2 |
|---|---|---|
| Nombres | Jhon Edison | Jhogert David |
| Apellidos | Pinto Hincapié | Bita Aldana |
| Cédula (ID #) | 1025760772 | 1096255273 |
| Programa | Ingeniería de Sistemas | Ingeniería de Sistemas |
| Semestre | 2026-2 | 2026-2 |
| # de lista | *(vacío, como en la entrega anterior)* | *(vacío)* |
| Firma (texto tecleado) | Jhon Edison P | Jhogert Bita |

**Otros datos**

- **Asignatura:** Desarrollo Web 1 · **Código:** 3011019 · **Grupo:** `01`.
- **Valor para `<meta name="author">`:** `Jhogert Bita, Jhon Pinto` (el mismo formato de la entrega anterior).
- **Encabezado del Word:** `entrega/DESARROLLO_WEB_proyecto_final_Final.docx` **ya tiene el encabezado y la tabla de integrantes diligenciados** (nombres, apellidos, cédula, programa y firma tecleada). **No los modifiques**: el script del Anexo A comprueba que ambas tablas queden idénticas y se niega a guardar si cambian. Lo que el documento deja en blanco o con el valor del enunciado es decisión del usuario y va a su lista de pendientes (13.4): `GRUPO #` y `# DE LISTA` vacíos; periodo `2026-01` y fecha de entrega `2 de agosto del 2026`, tal como dice el enunciado (el semestre real de los integrantes es 2026-2, así que el usuario lo confirmará con el profesor).
- **Nombre del proyecto:** `Movies App` por defecto (slug `movies-app`). Defínelo en un único lugar y reutilízalo en `<title>`, README, footer, `package.json` y nombre del ZIP. Si el usuario lo cambia, solo se edita ahí.
- **Tipo de catálogo:** películas.
- **Entorno:** no preguntes. Detecta el sistema operativo y ejecuta `node -v` y `npm -v`. Si falta Node.js, dilo en el resumen final y deja el proyecto listo para Live Server.

**Regla de conducta:** trabaja de forma autónoma y pregunta solo si algo te bloquea de verdad (por ejemplo, falta `entrega/DESARROLLO_WEB_proyecto_final_Final.docx`). Lo demás se decide con los valores de esta sección y se informa al final.

### 2.1 Repositorio de GitHub (donde se monta todo)

- **Repositorio:** https://github.com/JhonEdisonPinto/desarrollo_web_2026-2 · rama `main` · es **público**.
- **Carpeta del proyecto:** `proyecto final/` (nombre con espacio; defínelo en un único lugar y cítalo siempre entre comillas en la terminal). URL de la carpeta: `https://github.com/JhonEdisonPinto/desarrollo_web_2026-2/tree/main/proyecto%20final`.
- **El repo ya contiene** `proyecto_eval01/`, `proyecto_eval02/` y `proyecto_eval03/` (entregas anteriores). **No los toques.** Todo lo nuevo va solo en `proyecto final/`; ejecuta los comandos de git desde esa carpeta y usa `git add .` allí (así nunca se añade nada fuera).
- **Antes de empezar (Fase 0):** `git remote -v`, `git branch --show-current` (debe ser `main`), `git status` y `git pull --rebase origin main`. Si falla por autenticación, no insistas: sigue con commits locales y avísalo en el resumen final.
- **Commits y push:** un commit por fase (mensajes en español) y `git push origin main` al terminar cada fase. **Nunca** `git push --force`, ni reescribas el historial, ni borres archivos de otras carpetas.
- **`.gitignore` de `proyecto final/`:** `node_modules/`, `dist/`, `.env`, `*.zip`. Todo lo demás (código, `capturas/`, `entrega/`, `docs/`, esta guía) **sí se sube**, como se hizo en `proyecto_eval03/`.
- **Aviso de privacidad (solo informar, no preguntes):** el repo es público y el `.docx`/`.pdf` de `entrega/` y esta guía contienen las cédulas de los integrantes, como ya ocurre en `proyecto_eval03/`. Si el usuario prefiere no publicarlas, basta añadir `entrega/` y esta guía al `.gitignore`. Menciónalo en una línea en el resumen final. El `README.md` **no** debe incluir cédulas.

---

## 3. Decisiones técnicas (ya tomadas; no las cambies sin avisar)

### 3.1 Stack

- **HTML + CSS + JavaScript Vanilla con ES Modules** (`import`/`export`). **Cero frameworks y cero librerías de runtime** (nada de React, Axios, jQuery, Bootstrap, etc.).
- **npm + Vite solo como herramienta de desarrollo** (`--save-dev`), porque el módulo de clase cubre `npm init -y`, `devDependencies`, `npm run dev` y `npm run build`. Así el proyecto demuestra ese contenido sin salirse de "Vanilla".
- Los módulos ES **no funcionan abriendo `index.html` con doble clic** (`file://`). Hay que servirlo por HTTP: `npm run dev`, la extensión Live Server de VS Code o `npx serve`. Documéntalo en el README.
- Vite reciente exige una versión de Node relativamente nueva. Si `npm install` avisa de una versión de Node incompatible, instala una versión de Vite compatible (por ejemplo `npm install --save-dev vite@5`) en lugar de tocar el Node del usuario, y anótalo en el resumen final.

### 3.2 La API: Devs API Hub, endpoint de películas

Es la primera sugerida por el profesor, no requiere clave y su demo coincide con la imagen de ejemplo del enunciado.

- **Documentación:** https://devsapihub.com/docs/api-movies
- **Base URL:** `https://devsapihub.com/api-movies`
- **Endpoint a usar:** `GET /api-movies` → array con todas las películas.
- **Forma de cada objeto (según su documentación):**

```json
{
  "id": 1,
  "title": "The Shawshank Redemption",
  "description": "Two imprisoned men bond over a number of years...",
  "year": 1994,
  "image_url": "https://devsapihub.com/img-movies/1.jpg",
  "genre": ["Drama"],
  "stars": 5.0
}
```

- Otros endpoints `GET` (según la documentación, revisada el 7 de diciembre de 2026): `/api-movies/:id`, `/api-movies/limit/:limit`, `/api-movies/genre/:genre` (admite varios géneros separados por coma, sin espacios), `/api-movies/year/:year` y `/api-movies/stars/:stars`.
- La API también tiene `POST /api-movies/genres` (un filtro que usa `POST`), `POST /api-movies/movie`, `PUT` y `DELETE`. **No se usa ninguno.**
- **Usa solo `GET`.** Es una API pública y compartida: no crees, edites ni borres datos, y el enunciado solo pide GET.
- Los filtros sin coincidencias devuelven **404** (y un género inválido, **400**). Trátalo como "sin resultados", no como un fallo de red.

### 3.3 Verifica la API antes de programar (obligatorio)

Ejecuta `curl https://devsapihub.com/api-movies` y confirma:

- Que responde y que los campos se llaman como arriba. **No asumas**: si algo difiere, la documentación manda sobre esta guía, y la realidad sobre la documentación.
- **Cuántas películas devuelve (N).**
- **La escala de `stars`.** La documentación muestra valores 0–5, pero la imagen del enunciado muestra notas tipo 8.6 / 9.0. Muestra la nota tal como venga, sin convertirla.
- Si todas las `image_url` cargan (revisa algunas).

### 3.4 La paginación debe ser real (decisión importante)

Esta API **no tiene paginación del lado del servidor**: devuelve la colección completa. Por tanto, la paginación se implementa **en el cliente**: un solo `fetch` al iniciar, guardar los datos en memoria y mostrar `PAGE_SIZE` tarjetas por página. Es válido para el enunciado ("navegar entre los diferentes resultados proporcionados por la API"). Deja constancia en el README.

**Regla de tamaño de página** según N:

| N (películas) | `PAGE_SIZE` |
|---|---|
| ≥ 36 | 12 (cuadrícula de 6 × 2 como en la imagen de ejemplo) |
| 18 – 35 | 6 u 8, de modo que haya **al menos 3 páginas** |
| < 18 | Cambia a la API de respaldo (3.5): con tan pocos datos la paginación no se luciría |

`PAGE_SIZE` es una constante única y nombrada, no un número suelto en el código.

### 3.5 API de respaldo (solo si la principal falla o es demasiado pequeña)

**TVMaze** (https://www.tvmaze.com/api): sin clave y con CORS habilitado.

- `GET https://api.tvmaze.com/shows?page=0` devuelve hasta 250 series (la página empieza en 0).
- Mapeo a nuestro modelo: `name`→título, `premiered` (`"YYYY-MM-DD"` o `null`)→año con `slice(0, 4)`, `image.medium`/`image.original` (puede ser `null`)→imagen, `rating.average`→nota, `genres`→géneros.
- El campo `summary` viene como **HTML**: conviértelo a texto plano (por ejemplo con `DOMParser`) y muéstralo siempre con `textContent`.
- Límite de uso: unas 20 llamadas cada 10 s por IP.
- Para cambiar de API solo debe tocarse `services/api.js` (ver `normalizarPelicula` en 5.2).

---

## 4. Estructura de carpetas (la de la clase, ampliada lo justo)

```text
desarrollo_web_2026-2/               ← repositorio (no tocar lo que ya hay)
└── proyecto final/                  ← AQUÍ va todo lo de esta guía
    ├── index.html
    ├── css/
    │   └── styles.css
    ├── js/
    │   ├── main.js                  ← punto de entrada y coordinador
    │   ├── components/
    │   │   ├── navbar.js            ← cabecera
    │   │   ├── card.js              ← tarjeta de película (retorna un nodo DOM)
    │   │   ├── pagination.js        ← controles de página + función paginar()
    │   │   └── modal.js             ← detalle de la película (<dialog>)
    │   ├── views/
    │   │   └── home.js              ← vista principal: estado, render, estados de carga/error
    │   └── services/
    │       └── api.js               ← ÚNICO lugar donde se llama a fetch()
    ├── capturas/                    ← screenshots finales (PNG)
    ├── entrega/
    │   ├── DESARROLLO_WEB_proyecto_final_Final.docx   ← original (NO se modifica)
    │   ├── rellenar_docx.py         ← script del Anexo A
    │   ├── manifiesto.json          ← lista de archivos, capturas y leyendas
    │   └── PA3-4_<slug>.docx / .pdf / .zip            ← se generan al final
    ├── docs/                        ← PDFs de referencia (NO van en el ZIP)
    ├── GUIA_PROYECTO_CLAUDE_CODE.md
    ├── package.json
    ├── package-lock.json
    ├── .gitignore                   ← node_modules/, dist/, .env, *.zip
    └── README.md
```

Mantén exactamente los nombres `components/`, `views/`, `services/`, `main.js`: son los de la clase y el enunciado exige seguir esa estructura. Los comandos `npm` se ejecutan dentro de `proyecto final/`. En `package.json` fija `"name": "movies-app"` (el nombre de la carpeta, con espacio, no es un nombre de paquete válido).

---

## 5. Especificación por archivo

### 5.1 `index.html`

Usa **la plantilla del profesor** (conserva `lang="es"`, los meta de charset, viewport, author y description, y el `<title>`):

```html
<!DOCTYPE html>
<html lang="es">
<!-- Formulario:TextInput V_01 -->
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="author" content="Jhogert Bita, Jhon Pinto">
  <meta name="description" content="Catálogo de películas construido con JavaScript Vanilla que consume una API REST pública.">
  <title>NOMBRE_DEL_PROYECTO</title>
  <link rel="stylesheet" href="css/styles.css">
</head>
<body>
  <header id="navbar"></header>
  <main id="app" aria-live="polite"></main>
  <footer class="footer">© 2026 NOMBRE_DEL_PROYECTO · Datos: Devs API Hub</footer>
  <script type="module" src="js/main.js"></script>
</body>
</html>
```

**Regla R6:** no puede haber ninguna `<article class="card">` ni datos de películas en el HTML. Solo contenedores vacíos.

### 5.2 `js/services/api.js` — criterio "Uso de API REST"

- Constante `BASE_URL`. Función exportada `obtenerPeliculas()`:
  - `async`/`await` con `fetch(BASE_URL)` (solo GET).
  - **Valida `response.ok`** y lanza `Error` con el código HTTP si no lo es (`fetch` no lanza error en 404/500 por sí solo).
  - Convierte con `await response.json()`.
  - Normaliza cada objeto con `normalizarPelicula()` para aislar el formato de la API del resto de la app.
  - Guarda el resultado en una variable de módulo (caché en memoria) para no repetir la petición al cambiar de página.
- El servicio **propaga** los errores; el `try/catch` vive en la vista, que muestra el mensaje al usuario (mejora la experiencia, como indica el material de clase).
- JSDoc con el tipo `Pelicula`.

```js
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
let cache = null;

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

/** @returns {Promise<Pelicula[]>} */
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
```

### 5.3 `js/components/card.js` — requisitos R3, R4, R6

`crearTarjeta(pelicula, { onSeleccionar })` **retorna un nodo DOM** creado con `document.createElement` (el segundo enfoque del material de clase, el más cercano a los frameworks modernos y el que permite eventos).

Estructura sugerida:

```html
<article class="card" tabindex="0">
  <div class="card__poster">
    <img src="…" alt="Póster de {título}" loading="lazy">
    <span class="card__rating">★ 8.6</span>       <!-- solo si hay puntuación -->
  </div>
  <div class="card__info">
    <h3 class="card__title">Título</h3>
    <p class="card__year">2010</p>
  </div>
</article>
```

Reglas:

- **Todo texto proveniente de la API se asigna con `textContent`**, nunca con `innerHTML` ni cadenas HTML (evita inyección de HTML y es la práctica que recomienda la clase).
- Si falta el año, muestra `"—"`. Si falla la imagen (`error` en el `<img>`), reemplaza por un **SVG de respaldo en data URI** definido como constante en el mismo archivo. Usa `{ once: true }` para evitar bucles.
- Usa `addEventListener` para `click` y para `keydown` (Enter/Espacio) que invocan `onSeleccionar(pelicula)`.
- Sin estilos en línea: todo va por clases CSS.

### 5.4 `js/components/pagination.js` — criterio "Paginación" (ver sección 7)

Dos exportaciones:

- `paginar(items, pagina, tamano)` → función **pura**, devuelve `{ items, pagina, totalPaginas, total }`. Ajusta (clamp) la página a `[1, totalPaginas]`.
- `crearPaginacion({ pagina, totalPaginas, onCambiar })` → retorna un `<nav class="pagination" aria-label="Paginación">` con botones.

### 5.5 `js/components/modal.js` (extra pequeño, de alto impacto visual)

Usa el elemento nativo `<dialog>`: `showModal()`, cierre con Esc y con clic en el fondo, y un botón "Cerrar". Muestra póster grande, título, año, géneros, puntuación y descripción (todo con `textContent`). `crearModal()` retorna `{ abrir(pelicula), cerrar() }` y se monta una sola vez.

### 5.6 `js/components/navbar.js`

Retorna el nodo de cabecera: logo del proyecto en rojo (estilo Netflix) y, si se implementa el extra de búsqueda (sección 9), un `<input type="search">` que llama a `onBuscar(texto)`. Sticky arriba, con fondo degradado a transparente.

### 5.7 `js/views/home.js` — coordina estado y renderizado

- Exporta `async function mostrarHome(contenedor, { onSeleccionar })`.
- Estado local: `peliculas`, `paginaActual`.
- Flujo:
  1. Muestra **estado de carga** (skeletons o "Cargando…").
  2. `try { peliculas = await obtenerPeliculas(); } catch (error) { mostrarError(...) }`.
  3. Estado de error: mensaje amable + botón **"Reintentar"** (vuelve a llamar). `console.error` solo en el `catch`.
  4. Estado vacío: mensaje claro si no hay resultados.
  5. `renderizarPagina(n)`: `paginar(...)` → vaciar contenedor → crear la cuadrícula con `crearTarjeta` → añadir `crearPaginacion` → `window.scrollTo({ top: 0, behavior: "smooth" })`.
- Para renderizar la lista usa un `DocumentFragment` o `append` en lote, no un `appendChild` por tarjeta con reflow.

### 5.8 `js/main.js`

Solo coordina (como en el material de clase): importa navbar, modal y la vista, los monta y llama a `mostrarHome`. **Sin lógica de negocio.**

### 5.9 `css/styles.css`

Ver sección 8.

---

## 6. Plan por fases (con criterio de salida)

| Fase | Trabajo | Criterio de salida |
|---|---|---|
| **0** | Ordenar los 6 archivos (0.1) · comprobar repo y rama (2.1) · `git pull --rebase origin main` y anotar el commit inicial (`git rev-parse HEAD`) · `.gitignore` · `npm init -y` (nombre `movies-app`), `npm install --save-dev vite`, scripts `dev`/`build`/`preview` · verificar API (3.3) | `npm run dev` arranca; el `curl` confirmó campos, N y escala de `stars`; primer commit y push hechos (o aviso si falla la autenticación) |
| **1** | `index.html`, árbol de carpetas, `api.js` y `main.js` mínimos | La consola muestra el array normalizado, sin errores |
| **2** | `card.js` + `home.js` con la cuadrícula completa (sin paginar todavía) | Aparecen tarjetas con imagen, título y año; HTML sin tarjetas escritas |
| **3** | `pagination.js` + integración + bordes | Sección 7 verificada punto por punto |
| **4** | `styles.css` completo, responsive, estados de carga/error/vacío | Se ve cercano a la imagen de ejemplo en escritorio y móvil |
| **5** | `modal.js`, `navbar.js` y los extras de la sección 9 que quepan | Sin romper nada de lo anterior |
| **6** | Revisión de calidad (sección 10) y README (sección 11) | La checklist de la sección 12 (requisitos y robustez) está completa |
| **7** | Capturas (13.1), `manifiesto.json` y `.docx` con el Anexo A (13.2), `.pdf` y ZIP (13.3), commit y push final | Archivos generados, repo actualizado y lista entregada al usuario (13.4) |

Haz `git commit` y `git push origin main` al final de cada fase, con mensajes descriptivos en español (p. ej. `feat: paginación del catálogo`).

---

## 7. Especificación de la paginación (12.5 %)

Debe cumplir **todo** esto:

1. Muestra `PAGE_SIZE` tarjetas por página; la última puede tener menos.
2. Controles: **« Anterior**, números de página y **Siguiente »**. Anterior se deshabilita (atributo `disabled`) en la página 1 y Siguiente en la última.
3. La página activa se distingue visualmente (color de acento) y tiene `aria-current="page"`.
4. Con muchas páginas, usa ventana con elipsis: primera, última, actual ± 1 y `…` (por ejemplo `1 … 4 5 6 … 12`). Con pocas páginas, muestra todas.
5. Al cambiar de página: se vuelve al inicio con scroll suave, y no se repite el `fetch` (se usa la caché).
6. Bordes: `paginar()` ajusta páginas fuera de rango; si `totalPaginas === 1`, no se muestra la paginación.
7. Botones reales `<button type="button">` con `aria-label` ("Ir a la página 3", "Página anterior"), foco visible y tamaño táctil mínimo de 40 px.
8. Opcional recomendado: guardar la página en `location.hash` (`#pagina=2`) para que al recargar o compartir se conserve.

---

## 8. Diseño visual (inspirado en Netflix, como la imagen de ejemplo)

- **Tema oscuro:** fondo `#0b0b0d` o `#141414`, superficie de tarjeta `#1a1a1f`, texto `#e5e5e5`, texto secundario `#9a9aa5`, acento rojo `#e50914`.
- Variables CSS en `:root` (`--color-fondo`, `--color-acento`, `--radio`, `--espacio`…). Tipografía de sistema (`system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`); no cargues fuentes externas.
- Cabecera sticky con logo en rojo y mayúsculas, estilo "MOVIES".
- Cuadrícula: `display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 1rem;` dentro de un contenedor con `max-width` ≈ 1200 px y márgenes laterales.
- Póster con `aspect-ratio: 2 / 3`, `object-fit: cover`, esquinas redondeadas; hover/focus con `transform: scale(1.04)` y sombra; insignia de puntuación (★) en una esquina.
- Título con máximo 2 líneas (`-webkit-line-clamp: 2`); año en gris debajo.
- Paginación centrada, botones redondeados, activo en rojo.
- **Responsive:** móvil (2 columnas), tablet (3–4), escritorio (6). Revisa 360 px, 768 px y 1280 px sin scroll horizontal.
- Skeletons de carga con animación `shimmer`. Respeta `@media (prefers-reduced-motion: reduce)` desactivando animaciones.
- Contraste suficiente y `:focus-visible` con contorno notorio.

---

## 9. Extras opcionales (solo tras cumplir lo mínimo; cada uno debe respetar la arquitectura modular)

En orden de rentabilidad:

1. **Modal de detalle** (5.5).
2. **Búsqueda por título** en tiempo real (evento `input` con *debounce* de 250 ms) filtrando en memoria y volviendo a la página 1.
3. **Filtro por género** con chips; los géneros se calculan a partir de los datos cargados.
4. **Ordenar** por año o puntuación.
5. **Contador de resultados** ("Mostrando 1–12 de 48").
6. Persistir la página en el hash de la URL.

Si añades filtros, el flujo es `todas → filtradas → paginar`, y la paginación siempre opera sobre `filtradas`. No añadas dependencias externas.

---

## 10. Calidad del código (parte del 25 %)

- Comentarios y JSDoc **en español**; nombres claros en español o inglés, pero **consistentes**.
- Sigue el estilo de su entrega anterior: CSS dividido en bloques numerados con comentario de cabecera (`/* 1. VARIABLES … */`, `/* 2. RESET … */`, etc.), variables CSS con nombres en español (`--color-fondo`, `--color-principal`, `--radio`, `--espacio`), reset sencillo y animación de aparición suave.
- `const` por defecto, `let` solo si se reasigna; nunca `var`. Sin variables globales; módulos con exports explícitos y rutas de import con extensión `.js`.
- Una responsabilidad por archivo (la que describe el árbol de la sección 4). **Ningún `fetch` fuera de `services/`**; ningún acceso a API en componentes ni en `main.js`.
- Sin código muerto, sin `console.log` de depuración, sin números mágicos (constantes nombradas), sin estilos en línea.
- Funciones cortas (idealmente < 30 líneas) y sin duplicación.
- HTML semántico: `header`, `main`, `footer`, `nav`, `article`; `alt` en todas las imágenes; `lang="es"`.
- Ejecuta `npm run build` y confirma que compila sin avisos.

---

## 11. `README.md` (entregable C)

Debe incluir, en este orden:

1. Título, descripción breve y una captura (`capturas/…png`).
2. **API utilizada:** nombre, URL base, endpoint usado, campos que se consumen, "solo se usa GET", y la nota de que la paginación es en el cliente porque la API devuelve la colección completa.
3. **Características** (cards, paginación, estados de carga/error, extras implementados).
4. **Estructura del proyecto** (el árbol de la sección 4 con una línea por archivo).
5. **Cómo ejecutarlo:**
   - Con Node: `npm install` → `npm run dev` → abrir la URL que imprime Vite.
   - Sin Node: Live Server de VS Code o `npx serve`.
   - Aviso: no abrir `index.html` con doble clic por los módulos ES.
   - `npm run build` genera `dist/`.
6. **Conceptos aplicados** (DOM, `fetch`, `async/await`, módulos ES, componentes, vistas y servicios).
7. Autores (Jhon Edison Pinto Hincapié y Jhogert David Bita Aldana, Ingeniería de Sistemas), asignatura (Desarrollo Web 1, 2026), enlace al repositorio (`https://github.com/JhonEdisonPinto/desarrollo_web_2026-2/tree/main/proyecto%20final`) y créditos de la API. **Sin cédulas.**

---

## 12. Verificación final (checklist; Claude Code debe comprobarla y reportarla)

**Requisitos del enunciado**

- [ ] R1/R2: `grep -rn "fetch(" js/` aparece **solo** en `js/services/api.js`; no hay `.then(` en el proyecto.
- [ ] R1: no existe ninguna llamada `POST`, `PUT` ni `DELETE` a la API.
- [ ] R3/R4: cada tarjeta muestra imagen, título y año.
- [ ] R5: la paginación funciona según la sección 7.
- [ ] R6: `grep -n 'class="card' index.html` no devuelve nada.
- [ ] R7: la estructura coincide con la sección 4.
- [ ] `index.html` conserva la plantilla del profesor (metas y `<title>` con el nombre del proyecto).

**Robustez**

- [ ] Sin errores ni avisos en la consola del navegador.
- [ ] Con la red desconectada o la URL rota aparece el mensaje de error con "Reintentar".
- [ ] Una imagen rota muestra el respaldo en lugar del icono roto.
- [ ] Probado en 360 px, 768 px y 1280 px de ancho.
- [ ] Navegación completa con teclado (Tab, Enter, Esc).
- [ ] `npm run build` termina sin errores.

**Entrega**

- [ ] `README.md` completo (sección 11), sin cédulas.
- [ ] Capturas en `capturas/` y en el `.docx`, cada una con su leyenda.
- [ ] `.docx` generado con `entrega/rellenar_docx.py` a partir de `DESARROLLO_WEB_proyecto_final_Final.docx` (que sigue intacto), con las secciones A–D completas. En su texto no deben quedar `N…` ni `PEGAR`; solo puede quedar `[ENLACE AL VIDEO]`.
- [ ] Encabezado e integrantes del `.docx` idénticos a los del original (el script lo comprueba).
- [ ] Código del `.docx` pegado como texto **con colores** (no en un solo color ni como imagen).
- [ ] `.pdf` generado y ZIP creado (13.3).

**Repositorio**

- [ ] Todo está dentro de `proyecto final/`; `git status` limpio y `git push origin main` hecho (o avisado el motivo si falló).
- [ ] No se modificó nada fuera de `proyecto final/`: desde la raíz del repo, `git diff --name-only <commit inicial> HEAD` (el commit inicial es el que anotaste en la Fase 0) solo lista rutas que empiezan por `proyecto final/`.
- [ ] `node_modules/`, `dist/` y `*.zip` no están en git (`git ls-files | grep -E "node_modules|dist/|\.zip$"` no devuelve nada).
- [ ] `README.md` sin cédulas: `grep -n "1025760772\|1096255273" README.md` no devuelve nada.

---

## 13. Capturas, documento de la evaluación y ZIP

### 13.1 Capturas (entregable B)

- Si es posible, automatízalas con **Playwright** (instálalo en una carpeta temporal fuera del proyecto, o como dependencia que no vaya al ZIP). Si no se puede instalar, indica al usuario cuáles tomar a mano.
- Guarda PNG en `capturas/` con nombres numerados:
  1. `01-home-escritorio.png`: página 1 completa a 1280 px.
  2. `02-paginacion-pagina-N.png`: otra página, mostrando los controles.
  3. `03-modal-detalle.png` (si hay modal).
  4. `04-movil.png`: a 390 px de ancho.
  5. `05-estado-error.png` (opcional): error simulado con la red bloqueada.
- Cada captura necesita una **leyenda descriptiva** de una o dos frases (qué se ve y qué demuestra), como en la entrega anterior. Redáctalas tú.
- No incluyas datos personales ni rutas locales visibles.

### 13.2 Documento `.docx` (formato exigido)

**Qué se entrega:** el enunciado del proyecto final (PA3-4, API REST) **diligenciado**, en `.docx`. Se parte de `entrega/DESARROLLO_WEB_proyecto_final_Final.docx`: ya trae el encabezado, los integrantes y el texto completo del enunciado. **No se toca nada de eso.** Solo se completan: **A** (tablas de código), **B** (tabla de capturas), **C** (README) y **D** (video). El documento es Carta vertical (8,5 × 11 in) con márgenes de 0,75 in.

**Estructura que debe tener el `.docx` de entrada** (el script la busca por texto, no por posición): tabla 1 = encabezado; tabla 2 = integrantes; tabla de código = filas `HTML SOURCE CODE: File name ‘index.html’` (título) + recuadro oscuro con el código de muestra + `JS SOURCE CODE…` + recuadro en blanco; tabla de capturas = fila `PAGE PREVIEW` y, por captura, una fila `Screen Capture N#` seguida de una fila en blanco. Antes de ejecutar nada, inspecciónalo con `python-docx` (lista las tablas y el texto de su primera celda). **Si el usuario lo modificó y no coincide, adapta el script lo mínimo necesario y dilo en el resumen; no improvises otro formato.**

**Paso 1: instalar dependencias y guardar el script.**

```bash
pip install python-docx pygments pillow
```

Guarda el código del **Anexo A** como `entrega/rellenar_docx.py` (tal cual).

**Paso 2: escribir `entrega/manifiesto.json`** (rutas relativas a `proyecto final/`; ejecuta todo desde esa carpeta):

```json
{
  "entrada": "entrega/DESARROLLO_WEB_proyecto_final_Final.docx",
  "salida": "entrega/PA3-4_<slug>.docx",
  "archivos": [
    {"ruta": "index.html", "lenguaje": "html"},
    {"ruta": "js/main.js", "lenguaje": "javascript"},
    {"ruta": "js/services/api.js", "lenguaje": "javascript"},
    {"ruta": "js/components/card.js", "lenguaje": "javascript"},
    {"ruta": "js/components/pagination.js", "lenguaje": "javascript"},
    {"ruta": "js/components/modal.js", "lenguaje": "javascript"},
    {"ruta": "js/components/navbar.js", "lenguaje": "javascript"},
    {"ruta": "js/views/home.js", "lenguaje": "javascript"},
    {"ruta": "css/styles.css", "lenguaje": "css"}
  ],
  "capturas": [
    {"ruta": "capturas/01-home-escritorio.png", "leyenda": "Una o dos frases: qué se ve y qué demuestra."}
  ],
  "readme": "README.md",
  "repo_url": "https://github.com/JhonEdisonPinto/desarrollo_web_2026-2/tree/main/proyecto%20final"
}
```

- Orden de `archivos`: `index.html`, `main.js`, `services/api.js`, `components/*`, `views/*`, `styles.css`. Incluye solo los archivos que existan.
- `capturas`: una entrada por PNG de 13.1, en orden, con su **leyenda descriptiva** (la redactas tú).
- `<slug>` es el slug del proyecto (`movies-app` por defecto).

**Paso 3: ejecutar.**

```bash
python entrega/rellenar_docx.py entrega/manifiesto.json
```

Qué hace el script: **A.** deja una pareja de filas (título + código) por archivo, con el código pegado **como texto con colores** sobre el fondo oscuro de la plantilla (nunca como captura); **B.** una pareja de filas por captura (`Screen Capture N1…`) con la imagen ajustada al ancho de la tabla y su leyenda; **C.** inserta debajo del párrafo «C:» el enlace al repositorio y el contenido del `README.md` en párrafos sencillos; **D.** inserta `[ENLACE AL VIDEO]` resaltado en amarillo debajo del párrafo «D:». El original no se sobrescribe, y el script puede ejecutarse de nuevo cuando cambie el código o las capturas (siempre parte del original).

**Paso 4: verificar.** Convierte a PDF, rasteriza las páginas y míralas una por una: el código debe verse coloreado y legible, las imágenes completas (sin cortarse entre páginas), el encabezado intacto y el texto sin `N…` ni `PEGAR`. Si el usuario ya editó el `.docx` generado a mano, no lo regeneres encima: usa otro nombre de salida y avísalo.

### 13.3 PDF y ZIP

- **PDF:** conviértelo desde el `.docx` generado (`soffice --headless --convert-to pdf --outdir entrega entrega/PA3-4_<slug>.docx` si hay LibreOffice). Si no hay, dile al usuario que use "Guardar como PDF" en Word. **El PDF definitivo debe exportarse otra vez desde Word cuando el usuario haya completado `GRUPO #`, `# DE LISTA` y el enlace del video** (si no, el PDF no los trae). Díselo en el resumen.
- **ZIP** (`entrega/PA3-4_NOMBRE-DEL-PROYECTO.zip`) con: `index.html`, `css/`, `js/`, `capturas/`, `README.md`, `package.json`, `package-lock.json`, `PA3-4_<slug>.docx` y `PA3-4_<slug>.pdf`. **Déjalo fuera:** `node_modules/`, `dist/`, `docs/`, `.git/`, `.env`, `GUIA_PROYECTO_CLAUDE_CODE.md`, `entrega/rellenar_docx.py`, `entrega/manifiesto.json` y el `.docx` original de la plantilla.
  - Comprime esa lista explícita con el comando del sistema del usuario (`Compress-Archive -Path ... -DestinationPath ...` en PowerShell; `zip -r ...` en macOS/Linux) y lista el contenido final para confirmar.
- **Entrega a cargo del usuario:** desde su correo institucional, correo a `jameza@unal.edu.co` con asunto `PA3-4: NOMBRE DE SU PROYECTO`, adjuntando el `.docx`, la copia en `.pdf` y el ZIP. Tú no envías correos: recuérdaselo.

### 13.4 Resumen final que debes entregar al usuario

1. Qué se construyó y qué extras incluye.
2. La API usada, el valor de N y de `PAGE_SIZE`, y por qué.
3. Cómo ejecutarlo en una línea.
4. Checklist de la sección 12 con ✔/✘ (incluido el estado del repositorio: último commit, si el push funcionó y la URL de `proyecto final/` en GitHub).
5. Aviso de privacidad de 2.1 en una línea.
6. Lista de **pendientes del usuario**: completar `GRUPO #` y `# DE LISTA` en el encabezado del `.docx` (vienen vacíos), revisar la firma tecleada, confirmar con el profesor el periodo (el enunciado dice 2026-01) y la fecha de entrega (2 de agosto del 2026, que puede ya haber pasado), grabar el video y reemplazar `[ENLACE AL VIDEO]`, volver a exportar el PDF desde Word y enviar el correo.

---

## 14. Guion sugerido para el video (lo graba el usuario; ~2 minutos)

1. Mostrar el nombre del proyecto y la API usada.
2. Arrancar con `npm run dev` y abrir la página.
3. Señalar las tarjetas (imagen, título, año).
4. Navegar por la paginación: siguiente, número, anterior y primera/última.
5. Abrir el detalle de una película y/o usar la búsqueda o el filtro, si existen.
6. Abrir la pestaña **Network** de las herramientas del navegador y mostrar la petición `GET` a la API con su respuesta JSON.
7. Mostrar brevemente el árbol de carpetas en VS Code y `services/api.js`.
8. Reducir el ancho de la ventana para mostrar el diseño responsive.

---

## 15. Errores típicos a evitar

- Escribir tarjetas de ejemplo en el HTML o inyectar HTML de la API con `innerHTML`.
- Olvidar `response.ok` (un 404 pasaría como "éxito" y rompería con un error confuso).
- Hacer `fetch` en cada cambio de página o dentro de un componente.
- Usar `.then()` en lugar de `async`/`await` (el enunciado exige `async`/`await`).
- Usar `POST`/`PUT`/`DELETE` sobre la API pública compartida.
- Dejar `PAGE_SIZE` tan grande que solo haya 1 o 2 páginas.
- Abrir `index.html` por `file://` y creer que "no funciona" (hay que servirlo por HTTP).
- Meter `node_modules/` en el ZIP.
- Inventar o alterar datos personales: usa solo los de la sección 2 y deja vacío lo que allí figura vacío.
- Añadir librerías de runtime: el enunciado pide JavaScript Vanilla.
- Tocar las carpetas `proyecto_eval01/`, `proyecto_eval02/` o `proyecto_eval03/` del repo, o hacer `git push --force`.
- Escribir en `entrega/DESARROLLO_WEB_proyecto_final_Final.docx` (el original se conserva; el resultado va a `PA3-4_<slug>.docx`).
- Modificar el encabezado o los datos de los integrantes del `.docx`.
- Olvidar las comillas en las rutas: `"proyecto final"` lleva un espacio.

---

## Anexo A. `entrega/rellenar_docx.py` (probado)

Opcional pero recomendado: guárdalo tal cual como `entrega/rellenar_docx.py` y úsalo en 13.2. Si por algún motivo falla con el `.docx` del usuario, puedes escribir tu propio script, siempre que cumpla lo que dice 13.2 (código como texto con colores, capturas con leyenda, encabezado intacto, original sin sobrescribir).

```python
#!/usr/bin/env python3
"""
rellenar_docx.py: completa las secciones A-D del .docx de la evaluación (PA3-4).

Uso:   python rellenar_docx.py entrega/manifiesto.json

NO modifica el encabezado ni la tabla de integrantes: solo rellena las tablas de
código (A) y de capturas (B) y añade el README (C) y el marcador del video (D).
Requiere: pip install python-docx pygments pillow
"""
import copy
import json
import re
import sys

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_COLOR_INDEX
from docx.oxml import OxmlElement
from docx.shared import Inches, Pt, RGBColor
from docx.text.paragraph import Paragraph
from PIL import Image
from pygments import lex
from pygments.lexers import get_lexer_by_name
from pygments.styles import get_style_by_name

ESTILO_PYGMENTS = "monokai"   # tema oscuro: la celda de código del documento tiene fondo oscuro
COLOR_BASE = "E6EDF3"         # color de los tokens sin color propio (legible sobre fondo oscuro)
TAM_CODIGO = 7                # puntos
ANCHO_MAX_IMG = 6.0           # pulgadas (ancho útil de la tabla de capturas)
ALTO_MAX_IMG = 7.0            # pulgadas
ETIQUETA = {"html": "HTML", "javascript": "JS", "css": "CSS"}


def _texto_unico(parrafo, texto):
    """Deja `texto` en el primer run del párrafo (conserva su formato) y borra los demás."""
    runs = parrafo.runs
    runs[0].text = texto
    for extra in runs[1:]:
        extra._r.getparent().remove(extra._r)


def _vaciar_celda(celda):
    """Deja la celda con un único párrafo sin formato (quita bordes y runs de muestra)."""
    parrafos = celda.paragraphs
    for p in parrafos[1:]:
        p._p.getparent().remove(p._p)
    primero = parrafos[0]
    for hijo in list(primero._p):
        primero._p.remove(hijo)
    primero.paragraph_format.space_after = Pt(0)
    return primero


def _pegar_codigo(celda, ruta, lenguaje):
    """Pega el código como texto con resaltado de sintaxis (runs coloreados)."""
    estilo = get_style_by_name(ESTILO_PYGMENTS)
    with open(ruta, encoding="utf-8") as f:
        codigo = f.read().rstrip("\n").expandtabs(2)
    par = _vaciar_celda(celda)
    for tipo, texto in lex(codigo, get_lexer_by_name(lenguaje)):
        tk = estilo.style_for_token(tipo)
        for i, parte in enumerate(texto.split("\n")):
            if i > 0:  # cada salto de línea abre un párrafo nuevo
                par = celda.add_paragraph()
                par.paragraph_format.space_after = Pt(0)
            if not parte:
                continue
            r = par.add_run(parte)
            r.font.name, r.font.size = "Consolas", Pt(TAM_CODIGO)
            r.font.color.rgb = RGBColor.from_string((tk["color"] or COLOR_BASE).upper())
            r.bold, r.italic = bool(tk["bold"]), bool(tk["italic"])


def _parrafo_despues(ref, texto="", negrita=False, mono=False, tam=10, amarillo=False):
    """Inserta un párrafo justo después de `ref` y lo devuelve (para encadenar)."""
    nuevo = OxmlElement("w:p")
    ref._p.addnext(nuevo)
    par = Paragraph(nuevo, ref._parent)
    par.paragraph_format.space_after = Pt(2)
    if texto:
        r = par.add_run(texto)
        r.bold = negrita
        r.font.size = Pt(8 if mono else tam)
        r.font.name = "Consolas" if mono else "Arial"
        if amarillo:
            r.font.highlight_color = WD_COLOR_INDEX.YELLOW
    return par


def _limpiar_md(linea):
    linea = re.sub(r"!\[[^\]]*\]\([^)]*\)", "", linea)           # imágenes
    linea = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", r"\1 (\2)", linea)  # enlaces
    return linea.replace("**", "").replace("`", "")


def _insertar_readme(par_c, ruta_readme, repo_url):
    ultimo = _parrafo_despues(par_c, f"Repositorio (carpeta del proyecto): {repo_url}")
    en_codigo = False
    with open(ruta_readme, encoding="utf-8") as f:
        for linea in f.read().splitlines():
            if linea.strip().startswith("```"):
                en_codigo = not en_codigo
                continue
            if en_codigo:
                ultimo = _parrafo_despues(ultimo, linea, mono=True)
                continue
            if linea.startswith("|"):                          # tabla Markdown -> «celda · celda»
                if re.match(r"^\|[\s:|-]+\|?$", linea):          # fila separadora |---|---|
                    continue
                celdas = [c.strip() for c in linea.strip().strip("|").split("|")]
                ultimo = _parrafo_despues(ultimo, "  ·  ".join(_limpiar_md(c) for c in celdas))
                continue
            linea = _limpiar_md(linea).rstrip()
            if not linea.strip():
                continue
            if linea.startswith("#"):
                ultimo = _parrafo_despues(ultimo, linea.lstrip("# ").strip(), negrita=True)
            elif re.match(r"^\s*[-*] ", linea):
                ultimo = _parrafo_despues(ultimo, "– " + re.sub(r"^\s*[-*] ", "", linea))
            else:
                ultimo = _parrafo_despues(ultimo, linea)
    return ultimo


def _buscar_tabla(doc, inicio):
    for t in doc.tables:
        if t.rows[0].cells[0].text.strip().upper().startswith(inicio):
            return t
    raise SystemExit(f"No encontré la tabla que empieza por «{inicio}». Revisa el .docx de entrada.")


def _buscar_parrafo(doc, inicio):
    for p in doc.paragraphs:
        if p.text.strip().startswith(inicio):
            return p
    raise SystemExit(f"No encontré el párrafo «{inicio}».")


def seccion_a(doc, archivos):
    """A. Una pareja de filas (título + código) por archivo; la tabla se amplía clonando filas."""
    tabla = _buscar_tabla(doc, "HTML SOURCE CODE")
    filas = list(tabla.rows)
    molde_titulo, molde_codigo = copy.deepcopy(filas[0]._tr), copy.deepcopy(filas[1]._tr)
    for fila in filas[2:]:                       # fuera la muestra «JS SOURCE CODE» y su recuadro en blanco
        tabla._tbl.remove(fila._tr)
    for i, arch in enumerate(archivos):
        if i > 0:
            tabla._tbl.append(copy.deepcopy(molde_titulo))
            tabla._tbl.append(copy.deepcopy(molde_codigo))
        titulo, codigo = tabla.rows[2 * i], tabla.rows[2 * i + 1]
        etiqueta = ETIQUETA[arch["lenguaje"]]
        _texto_unico(titulo.cells[0].paragraphs[0], f"{etiqueta} SOURCE CODE: File name ‘{arch['ruta']}’")
        _pegar_codigo(codigo.cells[0], arch["ruta"], arch["lenguaje"])


def seccion_b(doc, capturas):
    """B. Por captura: fila «Screen Capture N#» + fila con la imagen y su leyenda."""
    tabla = _buscar_tabla(doc, "PAGE PREVIEW")
    filas = list(tabla.rows)
    molde_titulo, molde_imagen = copy.deepcopy(filas[1]._tr), copy.deepcopy(filas[2]._tr)
    for fila in filas[1:]:
        tabla._tbl.remove(fila._tr)
    for n, cap in enumerate(capturas, start=1):
        tabla._tbl.append(copy.deepcopy(molde_titulo))
        tabla._tbl.append(copy.deepcopy(molde_imagen))
        titulo, imagen = tabla.rows[2 * n - 1], tabla.rows[2 * n]
        _texto_unico(titulo.cells[0].paragraphs[0], f"Screen Capture N{n}")
        titulo.cells[0].paragraphs[0].paragraph_format.keep_with_next = True   # el título no queda huérfano
        imagen._tr.get_or_add_trPr().append(OxmlElement("w:cantSplit"))        # la imagen no se parte entre páginas
        ancho, alto = Image.open(cap["ruta"]).size
        ancho_in = min(ANCHO_MAX_IMG, ALTO_MAX_IMG * ancho / alto)
        par = imagen.cells[0].paragraphs[0]
        par.alignment = WD_ALIGN_PARAGRAPH.CENTER
        par.add_run().add_picture(cap["ruta"], width=Inches(ancho_in))
        leyenda = imagen.cells[0].add_paragraph()
        leyenda.alignment = WD_ALIGN_PARAGRAPH.CENTER
        r = leyenda.add_run(cap["leyenda"])
        r.italic, r.font.size, r.font.name = True, Pt(9), "Arial"


def main(ruta_manifiesto):
    with open(ruta_manifiesto, encoding="utf-8") as f:
        m = json.load(f)
    doc = Document(m["entrada"])
    seccion_a(doc, m["archivos"])
    seccion_b(doc, m["capturas"])
    _insertar_readme(_buscar_parrafo(doc, "C:"), m["readme"], m["repo_url"])
    _parrafo_despues(_buscar_parrafo(doc, "D:"), "[ENLACE AL VIDEO]", amarillo=True)
    original = Document(m["entrada"])
    for i in (0, 1):  # tabla del encabezado y tabla de integrantes: deben quedar idénticas
        if original.tables[i]._tbl.xml != doc.tables[i]._tbl.xml:
            raise SystemExit("El encabezado cambió: no se guarda el documento.")
    doc.save(m["salida"])
    print("Documento generado:", m["salida"])


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit(__doc__)
    main(sys.argv[1])
```
