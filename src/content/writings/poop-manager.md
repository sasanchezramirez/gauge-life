---
title: "Poop Manager"
date: 2024-12-21
format: essay
gauges: [implications]
area: "IoT · Crónica"
summary: "Cómo el aburrimiento y una pregunta veterinaria sobre Chaplin terminaron en un sensor ESP32, FastAPI, PostgreSQL y Angular."
projectSlug: "poop-manager"
epigraph:
  lines:
    - "«Una persona que se aburre es una persona peligrosa, porque una persona aburrida florece (...), porque una persona aburrida puede llegar a conocerse a sí misma»"
  source: "(Don) Juan Ignacio Delgado Alemany, como Ignatius Farray"
related: [poop-manager, el-jineteo, cash-flow]
---

Aburrido mientras observaba a mi gato, me interesé en cuidarlo de una forma diferente. Fue crucial haber estado aburrido: ese estado fue el que me impulsó a querer tomar el camino largo y a **tomarme mi tiempo**.

## ¿Qué pretende el proyecto?

Hace un tiempo, en una revisión veterinaria, me preguntaron cada cuánto Chaplin, mi mascota, iba al baño. Es graciosa la pregunta porque ni siquiera sé cuántas veces voy yo, así que mucho menos podía saber cuántas veces iba él a su arenero. *«Un estimado»* me pidieron, pero incluso eso era difícil de registrar. ¿Cómo podía tener un cálculo aproximado?

El asunto quedó ahí, nada más, hasta que semanas después, aburrido, quise establecer una estrategia para conocer este dato y poder tener una respuesta clara y precisa ante una próxima pregunta similar. **Un padre responsable, que llaman.**

## La estrategia

Para contar sucesos, necesito detectarlos, identificarlos y ordenarlos. En esencia, eso es lo que haría yo si quisiera saber cuántas veces va Chaplin al baño, pero no puedo estar frente al arenero de mi gato de manera continua para obtener esta información. Así que debo *reducirme*[^1] a la mínima expresión funcional que permita hacer esto. ¿Cuál es esa reducción?

### Detectar

El proceso de detección más efectivo que haría un humano en esta situación sería observar. La reducción de la observación humana se puede traducir en captura de imágenes; sin embargo, considero que esa forma de detección trasciende el alcance del problema: no necesito información como color, tamaño o contexto espacial para saber cuándo un gato entra en una caja. *Simplemente* debo cambiar ese ojo humano por uno más acotado y simple, cuyo *trigger*[^2] use una señal rápida, eficaz y sencilla de captar.

Un proceso de detección típico se basa en interrumpir estados continuos. El sistema *caja* pasa la mayor parte del tiempo vacío, por lo que podemos parametrizar alguna propiedad que cambie cuando el sistema *gato* ingresa en él.

En esencia, enviamos una señal desde una pared de la caja hacia la otra. Cuando el arenero está vacío, la onda tarda un tiempo fijo en recorrer la distancia y regresar al sensor[^3]. Si existe una obstrucción en ese recorrido, este «ojo» detecta el eco en un tiempo menor[^4].

### Identificar

Seguir la pista de cuántas veces Chaplin ingresa en su caja no se reduce solo a saber si el espacio está ocupado; necesitamos **identificar** el instante exacto en que esto sucede para poder contarlo.

Cada intervalo de tiempo, el sistema revisa si **Chaplin** está presente o no según la distancia medida por el sensor. Si cae por debajo del umbral, asumimos que entró. Pero identificar también implica distinguir transiciones: pasar del estado «no presente» al estado «presente», y viceversa. Con esa sencilla comparación de estados distinguimos entrada, permanencia y salida sin disparar conteos falsos.

### Contar

La etapa de **contar** marca el punto en el que todo cobra sentido: ya no basta con saber si Chaplin está en la caja, sino **cuántas veces** ha ido durante el día. Aquí entra el backend como columna vertebral:

1. **Cada vez** que el sensor detecta la visita de Chaplin, envía un aviso HTTP al servidor.
2. El backend registra el evento en PostgreSQL y mantiene el historial persistente (evitando perder datos si se reinicia o se descarga el dispositivo).
3. El mismo contador alimenta el **umbral de limpieza**: cuando Chaplin supera un número de visitas (por ejemplo, 7), se enciende un LED físico indicando que es hora de limpiar el arenero.

Así, cuando un veterinario vuelva a preguntar cada cuánto va Chaplin al baño, la respuesta estará a un clic de distancia.

## Siguientes pasos

Esto no es más que un proyecto personal y de entretenimiento en mis ratos libres, así que lo más importante sigue siendo consolidar su funcionamiento: que no se mueva el sensor para no descalibrar los umbrales, que no se acabe la batería sin darme cuenta y que Chaplin no vea el sensor como su juguete. Aunque hay algo más importante por definir: **¿qué le doy a Chaplin cuando llegue a los mil usos?**

[^1]: Este es el proceso lógico que seguí: reducirme como observador capaz de detectar, identificar y ordenar sucesos objetivos.
[^2]: El evento disparador que activa el proceso de conteo en el sistema completo.
[^3]: En un sensor ultrasónico, la distancia se calcula a partir del tiempo de retorno del pulso y la velocidad del sonido en el aire.
[^4]: También exploré sensores basados en microondas y variación de fase por efecto Doppler, antes de aterrizar el prototipo inicial con sensor ultrasónico sobre ESP32.
