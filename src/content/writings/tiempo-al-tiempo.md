---
title: "Tiempo al tiempo (propio)"
date: 2025-04-13
format: essay
gauges: [implications, fundamentals]
area: "Relatividad · Filosofía"
summary: "Una reflexión sobre el tiempo propio que terminó convertida en una calculadora relativista basada en transformaciones de Lorentz."
cover: ../../assets/images/posts/time-calculator.png
coverAlt: "Interfaz original de la calculadora relativista."
projectSlug: "time-calculator"
epigraph:
  lines:
    - "Ahora me he convertido en Tiempo,"
    - "En destructor de mundos."
  source: "Krishna — Bhagavad Gita"
related: [time-calculator, 25-vision, el-siempre-volver]
---

Este «proyecto» surge de una reflexión sobre la naturaleza del tiempo. Considero que no se trata solo de una medida de *tictacs* entre eventos, sino de un concepto abstracto que permea nuestra existencia y que, por tanto, saber que lo medimos no significa saber que lo entendemos. Para mí, la vida misma es tiempo, **un caminar por la senda del tiempo**.

Sé que simplemente son ideas vagas las que traigo aquí, pero no son vagas por lo pequeñas, sino que lo son por mi dificultad de expresar este mar de emociones. Solo piensa en que estas ideas fueron tan intensas y tan sensatas que lo único que pudo apaciguar mi mente fue construir esta pequeña calculadora —o como yo la llamo: *este juguete de mi existencia*—.

Esta herramienta explora las diferencias temporales inspiradas por la relatividad especial. Aunque no contempla efectos gravitacionales, permite intuir cómo el tiempo se transforma desde distintas velocidades o perspectivas; que, al darle otro matiz, es cómo el pasar del tiempo se vuelve *propio*[^1] para cada observador. Aquí se vuelve más fácil relacionar (igualar) este pasar del tiempo, como dije líneas arriba, con nuestra propia vida.

El objetivo es simple: dotar de un valor propio a la sutileza de nuestro tiempo. Esta calculadora permite medir diferencias de tiempo entre observadores, aunque sean infinitesimales, mostrando que el tiempo no es absoluto, sino relativo y personal.

## Consideraciones físicas

- Basado en los principios de la relatividad especial.
- Utiliza transformaciones de Lorentz para calcular la dilatación temporal.
- No contempla efectos gravitatorios ni aceleraciones no constantes.
- Diseñada como una herramienta pedagógica e intuitiva (intuitiva por lo simple).

## Consideraciones técnicas

- El frontend fue creado usando **Angular**.
- El backend está estructurado bajo una arquitectura hexagonal usando **FastAPI**[^2].
- Puedes probar una versión interactiva directamente aquí mismo, en la [documentación técnica de Time Calculator](/implicaciones/time-calculator/).

## Entonces,

Más que una herramienta científica o un proyecto para mostrar alguna habilidad, esta calculadora es un grito personal por el dolor de no haber valorado algún tiempo pasado, y funciona como un simple recordatorio de que cada quien tiene su tiempo, por más sutil que sea esta diferencia, y que, por tanto, debemos apreciar con mucha atención nuestro ahora, estos momentos que compartimos con quienes quieren compartir su tiempo con nosotros. Y, por último, es una invitación a ser más empáticos, pues cada quien tiene su tiempo, su vida, sus mierdas.

Y a ti te insisto:

> Le daremos tiempo al tiempo\
> Él nos dirá qué sucede\
> A ver si esto se muere\
> Aunque no quiera la vida\
> Si he de vivir sin tu amor\
> — *Tiempo al Tiempo*, Los Kjarkas

[^1]: Hablamos del tiempo propio, que surge de las ecuaciones cinemáticas de la relatividad especial. Puedes ver el desarrollo y probar el comparador en [Time Calculator](/implicaciones/time-calculator/).
[^2]: Sé que es algo robusto para un cálculo sencillo, pero la intención es poder agregar más adelante efectos del potencial gravitatorio sin acoplar el dominio físico al framework web.
