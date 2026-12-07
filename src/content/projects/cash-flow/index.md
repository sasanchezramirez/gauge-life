---
title: "Cash Flow"
date: 2024-12-07
year: "2023–2024"
status: "MVP"
area: "Finanzas · OCR"
gauges: [implications]
stack:
  [
    "Angular 18",
    "NgRx",
    "Angular Material",
    "Chart.js",
    "FastAPI",
    "OCR (Python)",
    "PostgreSQL",
  ]
summary: "Aplicación personal de flujo de caja con categorías y prioridades propias, gastos recurrentes y lectura automática de recibos mediante OCR."
repos:
  - label: "cashflow-front"
    url: "https://github.com/sasanchezramirez/cashflow-front"
  - label: "cashflow-back"
    url: "https://github.com/sasanchezramirez/cashflow-back"
relatedWritings: ["cash-flow"]
---

## Qué resuelve

**Cash Flow** nació para reemplazar apps comerciales de gastos que restringían categorías, prioridades o automatizaciones básicas. El sistema permite modelar finanzas personales a medida:

- Categorías y prioridades completamente personalizables.
- Gastos recurrentes sin re-digitación manual.
- Carga de fotografías de facturas/recibos procesadas con **OCR** para sugerir monto, fecha y categoría.
