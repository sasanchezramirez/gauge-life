---
title: "CashFlow"
date: 2024-12-07
format: essay
gauges: [implications]
area: "Finanzas · OCR"
summary: "Cómo la frustración con apps rígidas de finanzas personales me llevó a diseñar un sistema a medida con Angular, FastAPI y OCR."
projectSlug: "cash-flow"
epigraph:
  lines:
    - "«El querer hace libres, ya que querer es crear: así enseño yo."
    - "Y ¡solamente para crear debéis aprender!»"
  source: "Friedrich Nietzsche — Así habló Zaratustra. De las viejas y nuevas tablas, p. 382"
related: [cash-flow, el-jineteo, poop-manager]
---

He probado diferentes aplicaciones y plataformas web para gestionar mis gastos y llevar un control más preciso de mis finanzas personales. Un par de años después, puedo decir que lo único que lograron fue frustrarme al usarlas. No entiendo por qué son tan limitadas (*mermadas*). Por fortuna, este enojo y, quizás, el resentimiento hacia estas herramientas me llevó a tomar la decisión de construir una solución personalizada que se ajustara a mi forma de entender y manejar las finanzas personales.

## Un enfoque más personalizado

La mayoría de las apps que probé no dejaban mucha libertad para personalizar categorías o establecer prioridades de gastos de la manera que yo quería. O bueno, también está la opción de pagar, pero como dice Don Carlos Mario Aguirre: *¿Para qué estudiamos pues mk?* Además, quería responder algunas preguntas concretas:

- ¿Cuál es el impacto real de cierto gasto que hago casi a diario?
- ¿Cómo manejar gastos como el café de cada mañana sin añadirlo manualmente todas las veces?

**CashFlow** nace como esa solución:
- **Gastos recurrentes**, para no volver a escribir el mismo ítem cada día o semana.
- **Gestión de presupuestos y prioridades** adaptadas a mi propia clasificación.

## Aprendiendo a integrar OCR

Otra de las motivaciones centrales fue la **exploración de técnicas de OCR** (*Optical Character Recognition*). Me interesaba la idea de tomar una foto de un recibo o factura y dejar que el sistema hiciera la mayor parte del trabajo: detectar automáticamente fechas, importes y categorías para aligerar la carga de registrar gastos a mano.

## Un presupuesto «demasiado elaborado»

¿Vale la pena tanto esfuerzo para un presupuesto personal?

Sí.

**CashFlow** no es solo una herramienta para controlar gastos, sino una excusa honesta para practicar arquitectura hexagonal en **FastAPI**, gestión de estado con **Angular + NgRx** e integración de OCR —y, de paso, valorar mejor todas aquellas apps a las que llamé «limitadas».
