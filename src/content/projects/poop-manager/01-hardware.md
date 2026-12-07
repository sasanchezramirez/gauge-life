---
title: "Hardware — Poop Manager"
navLabel: "Hardware (ESP32)"
order: 1
---

## Circuito y pines

El módulo vive junto al arenero alimentado por una fuente de 5V y ejecuta el firmware en **C++** sobre una placa **ESP32**.

| Componente | Pin ESP32 | Función |
| --- | --- | --- |
| **TRIG** (ultrasonido) | `17` | Emite el pulso ultrasónico de $10\ \mu\text{s}$. |
| **ECHO** (ultrasonido) | `16` | Recibe el eco para calcular distancia (`duration * 0.034 / 2`). |
| **LED de presencia** | `2` | Se enciende mientras Chaplin permanece dentro del umbral. |
| **LED de limpieza** | `26` | Se activa al acumular 7 visitas desde la última limpieza. |

## Detección por transición de estado

Para evitar contar múltiples veces una misma visita, el firmware evalúa transiciones de estado cada 5 segundos usando un umbral de distancia ($0 < d < 24\ \text{cm}$):

```cpp
if (distance > 0 && distance < 24) {
  chaplinIsPresent = true;
} else {
  chaplinIsPresent = false;
}

if (chaplinIsPresent && !chaplinWasPresent) {
  // Entrada recién detectada
  ledActivations++;
  activationsUntilCleaning++;
  digitalWrite(LED_PIN, HIGH);
  sendVisitEvent();
} else if (!chaplinIsPresent && chaplinWasPresent) {
  // Salida del arenero
  digitalWrite(LED_PIN, LOW);
}
```

## Envío al backend y umbral de limpieza

Al detectarse una entrada nueva con conexión Wi-Fi activa, el ESP32 envía un `POST` JSON al endpoint `/poop/new-poop` con `{"pet_id": 1}`. Cuando `activationsUntilCleaning >= 7`, se enciende el LED físico de limpieza hasta el siguiente reinicio o registro de aseo.

### Mejoras pendientes

- Reconexión automática ante caídas temporales de Wi-Fi.
- Modo *deep sleep* para extender autonomía en batería.
- Configuración remota de umbrales de distancia y limpieza desde la web.
