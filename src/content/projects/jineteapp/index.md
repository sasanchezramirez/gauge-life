---
title: "Jineteapp"
date: 2024-08-21
year: "2024"
status: "Beta"
area: "Backend Java · Fullstack"
gauges: [implications]
stack: ["Java", "Spring Boot", "PostgreSQL", "Angular", "Arquitectura Hexagonal"]
summary: "Aplicación fullstack en Java Spring Boot, PostgreSQL y Angular para gestionar movimientos financieros personales con rigor de arquitectura hexagonal."
repos:
  - label: "jineteapp_back"
    url: "https://github.com/sasanchezramirez/jineteapp_back"
  - label: "jineteapp-front"
    url: "https://github.com/sasanchezramirez/jineteapp-front"
relatedWritings: ["el-jineteo"]
---

## Qué es Jineteapp

**Jineteapp** es una aplicación fullstack compuesta por un backend en **Java + Spring Boot** con **PostgreSQL** y un frontend en **Angular**. Nació como una respuesta práctica —y terca— para llevar control detallado de movimientos financieros personales sin caer en hojas de cálculo improvisadas, y como desafío explícito para practicar arquitectura hexagonal fuera del ecosistema Python.

## Arquitectura de alto nivel

```mermaid
flowchart LR
    WEB[Angular Frontend] -->|HTTP / REST| CTRL[Spring Boot · REST Controllers]
    CTRL --> UC[Casos de Uso]
    UC --> DOM[Dominio · Entidades y Puertos]
    UC --> JPA[Adaptador JPA]
    JPA --> DB[(PostgreSQL)]
```

## Objetivos técnicos cumplidos

- Aislar el modelo de dominio y los puertos de persistencia respecto a Spring Data JPA.
- Estructurar el frontend en Angular con servicios HTTP tipados y pruebas unitarias con `HttpTestingController`.
- Consolidar flujo de trabajo fullstack entre Java y TypeScript.

La historia detrás de por qué no usé Excel ni Python está en [El Jineteo](/escritos/el-jineteo/).
