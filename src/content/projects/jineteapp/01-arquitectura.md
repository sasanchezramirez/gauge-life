---
title: "Arquitectura Backend y Frontend — Jineteapp"
navLabel: "Backend y Frontend"
order: 1
---

## Backend (Java + Spring Boot + PostgreSQL)

El servicio REST (expuesto por defecto en `http://localhost:8080/api`) organiza sus paquetes siguiendo arquitectura hexagonal:

- **Dominio:** entidades puras de negocio y puertos (interfaces de repositorio) sin dependencias de framework.
- **Aplicación:** casos de uso que coordinan validaciones, transacciones y actualización de saldos.
- **Infraestructura:** controladores REST, adaptadores de persistencia con JPA/Hibernate sobre **PostgreSQL** y configuración de entorno.

## Frontend (Angular)

El cliente web (`http://localhost:4200`) se comunica con la API mediante servicios inyectables y separa vistas, modelos y rutas por funcionalidad:

- **Servicios HTTP:** centralizan las llamadas a `/api/transacciones` y operaciones de consulta/registro.
- **Configuración por entorno:** `environment.ts` desacopla la URL base local de la de producción.
- **Pruebas:** verificación de servicios HTTP usando `TestBed` y `HttpTestingController`.

## Arranque local

```bash
# Backend
git clone https://github.com/sasanchezramirez/jineteapp_back.git
cd jineteapp_back
./mvnw spring-boot:run

# Frontend
git clone https://github.com/sasanchezramirez/jineteapp-front.git
cd jineteapp-front
npm install && ng serve
```
