---
title: "Poop Manager"
date: 2024-12-21
year: "2023–2024"
status: "Producción · v1.0"
area: "IoT · Fullstack"
gauges: [implications]
stack: ["ESP32 (C++)", "Sensor Ultrasonido", "FastAPI", "PostgreSQL", "Angular 18"]
summary: "Sistema IoT y plataforma web para monitorear las visitas de Chaplin (mi gato) a su arenero, calcular métricas de rutina y alertar cuándo limpiar."
repos:
  - label: "poop_counter (ESP32)"
    url: "https://github.com/sasanchezramirez/poop_counter"
  - label: "ChaplinPoopManager-Back"
    url: "https://github.com/sasanchezramirez/ChaplinPoopManager-Back"
  - label: "ChaplinPoopManager-Front"
    url: "https://github.com/sasanchezramirez/ChaplinPoopManager-Front"
relatedWritings: ["poop-manager"]
---

## Objetivos principales

**Poop Manager** combina electrónica embebida y desarrollo web para registrar automáticamente cada visita de Chaplin a su caja de arena, con dos metas concretas:

1. Tener datos objetivos de frecuencia diaria/nocturna para detectar cambios en su salud digestiva.
2. Practicar una integración real de punta a punta: microcontrolador **ESP32**, API hexagonal en **FastAPI**, persistencia en **PostgreSQL** y visualización en **Angular 18**.

## Arquitectura general

```mermaid
flowchart LR
    S[Sensor Ultrasonido] -->|Distancia cada 5s| ESP[ESP32 · Wi-Fi]
    ESP -->|POST /poop/new-poop| API[FastAPI Backend]
    API --> DB[(PostgreSQL)]
    WEB[Angular 18 Dashboard] <-->|REST + JWT| API
```

## Capacidades del sistema

- **Electrónica:** medición ultrasónica cada 5 segundos, LED de presencia activa, LED físico de alerta al alcanzar 7 visitas sin limpieza y reseteo diario sincronizado por NTP (GMT-5).
- **Web y API:** autenticación JWT, soporte para múltiples mascotas por usuario, mapa de calor de visitas, cálculo de promedios diurnos/nocturnos e historial de limpiezas.
- **Evolución serverless:** además del backend principal en FastAPI, exploré una variante serverless en [chaplin-poop-manager-serverless](https://github.com/sasanchezramirez/chaplin-poop-manager-serverless).
