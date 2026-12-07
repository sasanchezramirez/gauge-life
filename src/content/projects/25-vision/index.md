---
title: "2.5 Vision"
date: 2025-01-18
year: "2024–2025"
status: "Investigación · POC"
area: "Física Atmosférica · Visión"
gauges: [implications, fundamentals]
stack: ["Python", "Óptica Atmosférica", "Angular 16", "Chart.js", "Docker", "Terraform"]
summary: "Exploración de fotometría atmosférica y visión artificial para estimar material particulado PM2.5 a partir de la pérdida de visibilidad en panorámicas de Medellín."
repos:
  - label: "2.5Vision"
    url: "https://github.com/sasanchezramirez/2.5Vision"
  - label: "2.5vision-front"
    url: "https://github.com/sasanchezramirez/2.5vision-front"
relatedWritings: ["25-vision"]
---

## Qué busca resolver

En el Valle de Aburrá la calidad del aire cambia visiblemente de una hora a otra. **2.5 Vision** investiga cómo usar fotografías cotidianas tomadas con sensores CMOS (como la cámara de un celular) para inferir la **profundidad óptica** de la atmósfera y distinguir pérdida de visibilidad causada por humedad frente a episodios de contaminación por **PM2.5**.

![Panorámica de Medellín con alta visibilidad](../../../assets/images/docs/25-vision/medellin-high-visibility.png)
*Alta visibilidad: contraste nítido en la cordillera y edificaciones lejanas.*

![Panorámica de Medellín con baja visibilidad](../../../assets/images/docs/25-vision/medellin-low-visibility.png)
*Baja visibilidad: atenuación y dispersión lumínica provocadas por aerosoles suspendidos.*

## Componentes del sistema

- **Fundamento físico (`01-fundamentos-fisicos`):** modelado de atenuación lumínica basado en la Ley de Beer-Lambert-Bouguer, dispersión Rayleigh/Mie y respuesta espectral por canal RGB.
- **Backend e infraestructura (`2.5Vision`):** entorno Python gestionado con Poetry, contenedorizado con Docker y definición de infraestructura como código en Terraform (`infra/`).
- **Frontend (`2.5vision-front`):** aplicación web en **Angular 16** con visualización de series mediante **Chart.js**.

## Estado actual

El marco físico-matemático está documentado y la base del repositorio e infraestructura inicial están montadas. El siguiente hito pendiente es consolidar un conjunto controlado de capturas calibradas frente a mediciones de referencia *in situ*.
