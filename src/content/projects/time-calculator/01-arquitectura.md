---
title: "Arquitectura de Time Calculator"
navLabel: "Arquitectura"
order: 1
---

## Flujo de extremo a extremo

Aunque el cálculo cinemático podría resolverse en unas pocas líneas en el navegador, el proyecto se separó en un cliente **Angular** y una API en **FastAPI** bajo arquitectura hexagonal para poder extender el dominio físico (por ejemplo, dilatación gravitatoria) sin acoplarlo a la capa HTTP ni a la interfaz.

```mermaid
flowchart LR
    U[Usuario] --> F[Angular Front]
    F -->|POST /time/time-comparison| A[FastAPI Entry Point]
    A --> UC[Caso de Uso]
    UC --> D[RelativisticTimeCalculator]
    D --> UC
    UC --> A
    A -->|DTO Respuesta| F
```

## Capas del backend

1. **Entry Point (Adaptador HTTP):** recibe velocidades y tiempo de referencia en JSON, valida que $0 \le v < c$ y construye el DTO de entrada.
2. **Application Layer (Caso de Uso):** orquesta el cálculo del tiempo propio de ambos cuerpos y su diferencia absoluta.
3. **Domain Layer:** lógica pura sin dependencias de FastAPI ni frameworks externos:

```python
import math


class RelativisticTimeCalculator:
    SPEED_OF_LIGHT = 299_792_458  # m/s

    def calculate_proper_time(self, velocity: float, reference_time: float) -> float:
        """Calcula el tiempo propio de un cuerpo en movimiento uniforme."""
        beta = velocity / self.SPEED_OF_LIGHT
        lorentz_factor = 1 / math.sqrt(1 - beta**2)
        return reference_time / lorentz_factor

    def calculate_time_difference(self, time1: float, time2: float) -> float:
        """Calcula la diferencia absoluta entre dos tiempos propios."""
        return abs(time1 - time2)
```

## Extensiones pendientes

- Incorporar corrección por potencial gravitatorio (relatividad general en campos débiles).
- Permitir comparar más de dos trayectorias simultáneamente con visualización gráfica.
