---
title: "Arquitectura y módulo OCR — Cash Flow"
navLabel: "Arquitectura y OCR"
order: 1
---

## Stack verificado

- **Frontend (`cashflow-front`):** **Angular 18**, **NgRx** (`@ngrx/store`, `@ngrx/effects`, `@ngrx/entity`) para gestión predecible de estado, **Angular Material** para interfaz y **Chart.js / ng2-charts** para visualización de tendencias.
- **Backend (`cashflow-back`):** **Python + FastAPI** bajo arquitectura hexagonal, **PostgreSQL** como base de datos relacional y contenedorización con **Docker**.

```mermaid
flowchart LR
    U[Usuario] --> ANG[Angular 18 + NgRx]
    ANG -->|REST API| API[FastAPI Hexagonal]
    API --> DB[(PostgreSQL)]
    API --> OCR[Módulo OCR · Python]
    OCR -->|Monto, Fecha, Categoría| API
```

## Integración del módulo OCR

El módulo de reconocimiento óptico de caracteres se integra como un **puerto/adaptador** en la capa de infraestructura del backend, evitando acoplar los casos de uso de movimientos a una librería OCR específica:

1. El frontend envía la imagen del recibo al endpoint de procesamiento.
2. El adaptador OCR extrae texto crudo y normaliza fecha, importe y comercio/categoría probable.
3. El caso de uso devuelve un borrador estructurado para validación o registro directo del movimiento en PostgreSQL.

## Despliegue propuesto en nube

La arquitectura contenedorizada está pensada para ejecutarse en servicios administrados (por ejemplo, imágenes en ECR, ejecución en ECS/Fargate, almacenamiento de recibos en S3 y base de datos en RDS PostgreSQL).
