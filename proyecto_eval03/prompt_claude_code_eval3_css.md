# Prompt para Claude Code: Evaluación 3 (HTML + CSS), Desarrollo Web 1

## 1. Contexto

Somos dos estudiantes de Ingeniería de Sistemas (Universidad Nacional) en la asignatura **DESARROLLO WEB 1** (código 3011019, periodo 2026-02). Integrantes:

- **Jhon Edison Pinto Hincapié** (jhpintoh@unal.edu.co)
- **Jhogert David Bita Aldana** (jbita@unal.edu.co)

La **Evaluación 2** (formulario HTML sin CSS) ya está entregada y calificada. Ahora toca la **Evaluación 3: agregarle estilos CSS a ese mismo formulario**. Entrega: **sábado 5 de diciembre de 2026, 11:59 PM**.

**Hazla completa de una vez.** No hay una fase previa de "leer y esperar": todo lo que necesitas está en los archivos de esta carpeta.

### Archivos disponibles

| Archivo | Para qué sirve |
|---|---|
| `DES_WEB1_EVAL03.docx` (y `.pdf`) | **Enunciado y plantilla de entrega.** Es el .docx que hay que diligenciar y enviar. |
| `Introduccion_a_css.pdf` | Material de clase sobre CSS. Es la **única fuente permitida** de temas. |
| `mi_negocio.html` | Formulario de la Evaluación 2 (Gimnasio Power Fit). Es la **base**: no se rehace, solo se le agregan estilos. |
| `DES_WEB1_EVAL02.docx` | Entrega anterior. Úsala solo para copiar los datos del encabezado (nombres, cédulas, programa, semestre, firma, grupo). |

---

## 2. Qué pide el enunciado (checklist verificable)

1. Tomar el formulario de la Evaluación 2 y **anexarle estilos CSS**.
2. Diligenciar el **encabezado** del `.docx` (los dos integrantes).
3. En la tabla "HTML Source Code. File Name: ___.html": poner el **nombre real del archivo** y pegar el **código fuente como texto con resaltado de sintaxis** (colores distintos por tipo de token). **No** pegar captura de pantalla del código. Un solo color = **-0,5**.
4. En la tabla "PAGE PREVIEW (Screen Capture)": poner **varias capturas** que muestren el formulario funcionando con **DATOS NO VÁLIDOS** y luego con **DATOS VÁLIDOS**. Si falta esto = **-0,5**.
5. Entrega: `.docx` (**no PDF, no ZIP**) + el archivo `.html` adjunto. Asunto del correo: `EVAL03_DES-WEB1`. Destinatario: `jameza@unal.edu.co`, enviado desde el correo institucional.

---

## 3. Reglas del código

1. **Solo CSS visto en `Introduccion_a_css.pdf`.** Nada de frameworks (Bootstrap, Tailwind), nada de librerías, **nada de JavaScript**, nada de CSS que no esté en ese documento. Si algo no está en el PDF y dudas, no lo uses o avísame.
2. **No cambies la lógica del formulario de la Evaluación 2.** Conserva los 17 campos, sus `id`, `name`, `label for`, tipos y todas las validaciones nativas (`required`, `pattern`, `min`, `max`, `minlength`, `maxlength`, `step`, `title`, `placeholder`, `autocomplete`). Sí puedes agregar `class`, y envolver bloques en `<div>`, `<header>`, `<main>` o `<footer>` si el diseño lo necesita.
3. **Un solo archivo `.html` con el CSS interno** (`<style>` dentro de `<head>`). Así el `.html` que se adjunta lo contiene todo y el código pegado en el `.docx` está completo. (Si usaras `.css` externo habría que entregar y pegar dos archivos.)
4. Conservar las convenciones de la Evaluación 2: `lang="es"`, `meta author` = `Jhogert Bita, Jhon Pinto`, `meta description` coherente, `<title>` con formato `GIMNASIO POWER FIT: ...`, `id` en `snake_case`, `name` en `camelCase`. Actualiza el comentario de versión a `V_02`.
5. Usar **comentarios CSS** (`/* ... */`) para separar secciones del estilo. Código ordenado e indentado.
6. Debe funcionar abriendo el archivo directo en el navegador, sin servidor.
7. Nombre sugerido del archivo: `mi_negocio_css.html` (confírmalo en el resumen final).

---

## 4. Diseño: qué estilos aplicar

Como no hay rúbrica detallada, el objetivo es **demostrar dominio de lo visto en el PDF** con un resultado que se vea profesional y coherente con un gimnasio (colores energéticos, buen contraste, legible). Cubre estos temas, cada uno con un uso real y no decorativo:

| Tema del PDF | Uso sugerido en el formulario |
|---|---|
| Variables CSS (`:root`, `var()`) | Paleta, tipografía, radios y espacios en un solo lugar. |
| Selectores (universal, elemento, clase, ID, combinadores, atributos como `input[type="text"]`) | Resetear márgenes, estilizar `fieldset`, `legend`, `label`, tipos de `input`. |
| Pseudoclases (`:hover`, `:focus`, `:active`) y pseudoelementos (`::before`, `::after`) | Estados de botones y campos; detalle visual en `legend` o títulos. |
| Modelo de caja (`margin`, `padding`, `border`, `border-radius`) | Tarjetas por sección, campos con bordes redondeados. |
| Colores y fondos (hex/rgb/rgba/hsl), `linear-gradient()` | Fondo de página, encabezado y botón principal. |
| Tipografía (`font-family`, `font-size`, `text-transform`, `letter-spacing`, `line-height`) y **Google Fonts** | Una fuente de Google Fonts con **fallback** (`sans-serif`) por si no hay internet. |
| `display`, `position`, `overflow`, `z-index` | Encabezado o barra de botones; el `select multiple` con scroll. |
| **Flexbox** | Alinear radios/checkboxes y la fila de botones. |
| **CSS Grid** (`grid-template-columns`, `gap`, `grid-template-areas`) | Distribuir los campos en 2 columnas en pantallas grandes. |
| **Diseño responsive** (`@media (max-width: 768px)`, unidades relativas `rem`, `%`, `vw`) | 2 columnas en escritorio, 1 columna en móvil. |
| Transiciones, transformaciones y/o animaciones (`transition`, `transform`, `@keyframes`) | Hover suave en botones; aparición del formulario. Con moderación. |

### Estados válido / inválido (clave para las capturas)

Los campos deben **verse distintos** cuando el dato es inválido y cuando es válido, para que las capturas lo muestren claramente:

- Usa las pseudoclases `:valid` / `:invalid` (misma sintaxis que `:hover` del PDF) para cambiar borde y fondo (por ejemplo rojo suave / verde suave).
- **Cuidado:** al cargar la página los campos `required` vacíos son `:invalid`; no deben aparecer en rojo desde el inicio. Haz que el estado de error solo se muestre cuando el usuario ya escribió algo (por ejemplo combinando con `:not(:placeholder-shown)` o con `:focus`). Dime cuál técnica elegiste y por qué.
- Los colores no deben ser lo único que diferencie el estado (agrega, por ejemplo, un `::after` con un símbolo o un cambio de grosor de borde).
- Asegura **foco visible** en todos los campos y buen contraste de texto.

---

## 5. Pruebas y capturas

1. Abre la página en un navegador headless (Playwright o similar; si no está instalado, instálalo) y revisa que cargue sin errores y que el CSS se aplique.
2. Verifica que **la validación nativa sigue funcionando** (no se debe poder enviar con datos inválidos).
3. Genera capturas **solo del contenido de la página** (no de toda la pantalla), en orden y en este esquema mínimo:
   - **N1:** formulario vacío (parte superior).
   - **N2:** formulario con **datos NO válidos**, parte superior (ej.: nombre de 3 letras, cédula con pocos dígitos, teléfono de 9 dígitos, correo sin `@`, contraseña débil).
   - **N3:** formulario con **datos NO válidos**, parte media/final (ej.: sin plan, sin días, términos sin aceptar).
   - **N4:** formulario con **datos VÁLIDOS**, parte superior.
   - **N5:** formulario con **datos VÁLIDOS**, parte media y final con los botones.
   - **N6 (extra):** vista **móvil** (~390 px de ancho) para evidenciar el diseño responsive.
   Cada captura debe tener un pie de texto corto que diga qué se está mostrando.
4. Recuerda que las burbujas nativas de validación del navegador **no salen en capturas headless**; por eso los estados válido/inválido deben notarse por el CSS (sección 4).

---

## 6. Armado del `.docx`

Trabaja sobre una **copia** de `DES_WEB1_EVAL03.docx` (conserva el logo, el formato y la estructura). Usa `python-docx` (o la herramienta que prefieras, si ya tienes un skill de docx disponible úsalo). La plantilla tiene 5 tablas:

| Tabla | Contenido | Qué hacer |
|---|---|---|
| 0 | Encabezado de la asignatura | Completar **GRUPO** con el de la Evaluación 2 (y borrar el texto "COLUMNA #" si es solo marca de la plantilla). |
| 1 y 2 | Datos de los integrantes | Copiar de `DES_WEB1_EVAL02.docx`: nombres, apellidos, cédula, programa, semestre, # de lista (si existe) y firma. Si falta algún dato, déjalo y avísame. |
| 3 | `HTML Source Code. File Name: ___.html` | Reemplazar `___` por el nombre real y poner **todo el código** con resaltado (ver abajo). Eliminar el código de ejemplo de la plantilla. |
| 4 | `PAGE PREVIEW (Screen Capture)` | Insertar cada captura en su fila vacía, debajo de su rótulo `Screen Capture N#`. Agregar filas si hay más de 4 capturas. |

**Resaltado de sintaxis (obligatorio):**
- Genera el código como **texto real**, con **colores por tipo de token** (etiquetas, atributos, valores, comentarios, selectores CSS, propiedades, números), por ejemplo con `Pygments` para obtener los colores y aplicarlos a *runs* de Word.
- Fuente monoespaciada (Consolas o Courier New), tamaño pequeño (~8 pt), conservar la **indentación** y los saltos de línea. Sin ajuste automático raro de líneas.
- Debe estar **todo el código** (HTML y CSS) en el `.docx`, idéntico al `.html` final.

**Imágenes:** ancho que no se salga de la celda, orden correcto, nítidas.

**Verificación del `.docx`:** conviértelo a PDF con LibreOffice solo para revisarlo visualmente (no es el entregable), mira cada página y comprueba que: el encabezado está lleno, el código tiene colores y no se corta, y las capturas aparecen en su lugar. Corrige lo que veas mal.

---

## 7. Entregables finales

Guarda todo en una carpeta `entrega_eval3/`:

1. `mi_negocio_css.html` (CSS interno, un solo archivo).
2. `DES_WEB1_EVAL03_<apellidos>.docx` (diligenciado, con código coloreado y capturas). Nombre sin espacios raros.
3. Carpeta `capturas/` con las imágenes (solo para tenerlas a mano).

Al terminar, respóndeme (en español) con:

- **Lista de verificación** de la sección 2, indicando cumplido / pendiente por punto.
- **Resumen de decisiones** (paleta, fuente, técnica de válido/inválido, grid vs flex, breakpoint) en lenguaje simple: tengo que poder explicarlo si el profesor me pregunta.
- **Qué temas del PDF usaste y dónde** (selector o regla aproximada).
- **Datos del correo**: destinatario, asunto y los dos archivos que se adjuntan.
- Cualquier dato del encabezado que no hayas podido completar.

---

## 8. Reglas generales

1. Responde siempre en español.
2. No agregues funcionalidades que no se piden. Cumplir bien lo pedido vale más que añadir extras.
3. Si algo del enunciado choca con la base de la Evaluación 2, avísame antes de decidir.
4. Si te falta un dato que no puedes inferir de los archivos, haz **una sola pregunta agrupada**; si no bloquea, continúa con una suposición razonable y dímela al final.
5. No modifiques los archivos originales: trabaja con copias.
