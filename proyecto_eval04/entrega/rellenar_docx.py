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
