# Gauge Life

Sitio personal, archivo literario y documentación técnica de **Santiago Sánchez Ramírez** ([gaugelife.me](https://gaugelife.me)), construido con **Astro 5**, **Content Collections** tipadas, **MDX**, **KaTeX** y **Mermaid**.

El sitio está organizado alrededor del concepto **Gauge** (múltiples marcos de referencia sobre una misma identidad):

- **φ₀ Invariante** (`/`) — Vista íntegra de escritos y proyectos.
- **φ₁ Implicaciones** (`/implicaciones/`) — Proyectos técnicos con documentación multipágina.
- **φ₂ Expresiones** (`/expresiones/`) — Poesía, música y pintura.
- **φ₃ Fundamentos** (`/fundamentos/`) — Física, filosofía y puentes conceptuales.

---

## Desarrollo local

Requiere Node.js 22+.

```bash
npm install
npm run dev      # servidor local en http://localhost:4321
npm run build    # validación de tipos/esquemas (astro check) + build estático en dist/
npm run preview  # previsualizar dist/
```

---

## Cómo publicar contenido nuevo

Todo el sitio se deriva automáticamente desde archivos Markdown/MDX validados con Zod (`src/content.config.ts`). **No necesitas editar páginas de índice, tarjetas ni menús.**

### 1. Agregar un poema o ensayo
Crea un archivo en `src/content/writings/mi-texto.md`:

```markdown
---
title: "Título del texto"
date: 2026-12-07
format: poem                         # poem | essay
gauges: [expressions]                # implications | expressions | fundamentals
area: "Poesía"
summary: "Resumen corto para el índice."
epigraph:
  lines:
    - "Cita opcional"
  source: "Autor"
related: [ella, pretension]          # opcional; si se omite se calcula automáticamente
---

Contenido en Markdown limpio.
```

### 2. Agregar un proyecto técnico con documentación multipágina
Crea una carpeta en `src/content/projects/mi-proyecto/`:

```text
src/content/projects/mi-proyecto/
├── index.md             # ficha del proyecto (aparece automáticamente en la grilla)
├── 01-arquitectura.md   # genera automáticamente el menú lateral y la paginación
└── 02-hardware.md
```

---

## Despliegue

Cada push a `main` ejecuta [`.github/workflows/pages-deploy.yml`](.github/workflows/pages-deploy.yml), que valida TypeScript/Content Collections (`astro check`), compila el sitio estático y despliega a **GitHub Pages** (`gaugelife.me`).

> En GitHub (*Settings → Pages*), asegúrate de que la fuente de despliegue esté configurada en **GitHub Actions**.
