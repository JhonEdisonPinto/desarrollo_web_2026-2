"""Completa en el .docx generado los datos del grupo (igual que la entrega EVAL03).
Uso: python entrega/completar_encabezado.py entrega/PA3-4_movies-app.docx
"""
import sys
from docx import Document

GRUPO = "01"
PERIODO = "2026-02"

doc = Document(sys.argv[1])
encabezado = doc.tables[0]
celda_periodo = encabezado.rows[2].cells[1]
celda_periodo.paragraphs[1].runs[0].text = PERIODO
celda_grupo = encabezado.rows[2].cells[2].paragraphs[0]
celda_grupo.runs[0].text = f"GRUPO #: {GRUPO}"
doc.save(sys.argv[1])
print("Encabezado completado:", sys.argv[1])
