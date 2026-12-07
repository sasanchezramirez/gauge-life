---
title: "Backend — Poop Manager"
navLabel: "Backend (FastAPI)"
order: 2
---

## Arquitectura hexagonal

El backend está escrito en **Python + FastAPI** con persistencia en **PostgreSQL** (SQLAlchemy) y autenticación basada en **JWT + Bcrypt**. El código separa explícitamente el dominio de los adaptadores externos:

```mermaid
flowchart TD
    U[Cliente / ESP32] --> EP[FastAPI Entry Point]
    EP -->|DTOs Pydantic| APP[Application / Use Cases]
    APP --> DOM[Domain: Entidades e Interfaces]
    APP --> INF[Infrastructure: SQLAlchemy + PostgreSQL]
```

### Estructura principal

```text
app/
├── domain/          # Entidades, reglas de negocio e interfaces de repositorio
├── application/     # Inyección de dependencias, casos de uso y configuración
├── infrastructure/  # Adaptadores FastAPI (entry-points) y repositorios SQLAlchemy
└── main.py
```

![Esquema de capas de arquitectura hexagonal](../../../assets/images/docs/hexagonal-architecture.jpeg)
*Separación de capas entre dominio, aplicación e infraestructura.*

## Seguridad y documentación OpenAPI

- Registro (`/auth/register`) e inicio de sesión (`/auth/login`) emitiendo tokens `Bearer` (JWT HS256).
- Documentación interactiva autogenerada en `/docs` (Swagger UI) y `/redoc`.
- Contenedorizado con `Dockerfile` para despliegue reproducible.
