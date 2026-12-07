---
title: "Fundamentos físicos de 2.5 Vision"
navLabel: "Fundamentos físicos"
order: 1
---

## La luz en la atmósfera

La interacción de la radiación electromagnética con la materia es fundamental para comprender y cuantificar la calidad del aire y la visibilidad. En la atmósfera, la radiación —especialmente la solar— atraviesa un medio heterogéneo constituido por gases y partículas sólidas o líquidas (aerosoles)[^1]. Dichos componentes absorben, dispersan y transmiten la luz incidente, modificando su intensidad, fase, dirección y composición espectral.

## Fotometría atmosférica

La fotometría atmosférica se apoya en los cambios de intensidad de la luz al interactuar con el medio mediante **absorción** (pérdida de energía fotónica) y **dispersión** (redirección en distintos ángulos). Los sensores digitales (CCD o CMOS) convierten esa energía luminosa en señales eléctricas analizables.

Dentro del espectro electromagnético, la **luz visible** ($380\ \text{nm}$ a $750\ \text{nm}$) resulta especialmente útil porque los efectos de visibilidad se vinculan tanto a la percepción humana como a la respuesta de cámaras convencionales. La radiación solar —cercana a un cuerpo negro a $\approx 5800\ \text{K}$— actúa como fuente principal de iluminación.

## Ley de Beer-Lambert-Bouguer

La atenuación de la radiación luminosa al atravesar una columna de aire se modela clásicamente mediante la **Ley de Beer-Lambert-Bouguer**. Para un haz de longitud de onda $\lambda$:

$$
I_\lambda = \frac{I_{0,\lambda}}{z_0^2} \, e^{-\tau(\lambda) \, m_{\theta_0}}
$$

donde:

- $I_\lambda$ es la intensidad de la luz a la salida de la columna de aire.
- $I_{0,\lambda}$ representa la intensidad inicial o de referencia.
- $z_0$ denota la distancia fuente-objeto o un factor geométrico de corrección.
- $\tau(\lambda)$ es la **profundidad óptica** o espesor óptico a la longitud de onda $\lambda$.
- $m_{\theta_0}$ es la **masa de aire efectiva** atravesada, aproximada en función del ángulo cenital solar $\theta_0$.

### Desglose matemático

1. **Ecuación diferencial de decaimiento:**

$$
\frac{dI_\lambda}{dz} = -\,k(\lambda)\,I_\lambda
$$

donde $k(\lambda)$ es el coeficiente de atenuación total.

2. **Integración a lo largo del camino óptico $z_0$:**

$$
\int_{I_{0,\lambda}}^{I_{\lambda}} \frac{dI_\lambda}{I_\lambda} = -\int_{0}^{z_0} k(\lambda)\,dz
\quad\Longrightarrow\quad
\ln\!\left(\frac{I_\lambda}{I_{0,\lambda}}\right) = -\tau(\lambda)
$$

3. **Forma exponencial:**

$$
I_\lambda = I_{0,\lambda}\,\exp\!\big[-\tau(\lambda)\big],
\qquad
\tau(\lambda) = \int_{0}^{z_0} k(\lambda)\,dz
$$

### Absorción y dispersión

El coeficiente de atenuación total se descompone en:

$$
k(\lambda) = k_a(\lambda) + k_s(\lambda)
$$

- $k_a(\lambda)$: **absorción** por gases como $\text{O}_3$, $\text{NO}_2$, vapor de agua y contaminantes.
- $k_s(\lambda)$: **dispersión (scattering)** Rayleigh y Mie.

En **scattering Rayleigh** (moléculas mucho menores que $\lambda$), la intensidad dispersada escala como $\lambda^{-4}$. En **scattering Mie** (aerosoles de tamaño comparable o mayor que $\lambda$, como el material particulado $\text{PM}_{2.5}$), la respuesta espectral depende de la distribución de tamaños y del índice de refracción del aerosol.

## Medición con sensores digitales (RGB)

En cámaras digitales con filtro Bayer (RGB), cada canal muestrea una banda espectral distinta (centrada aproximadamente alrededor de $630\ \text{nm}$ en rojo, $530\ \text{nm}$ en verde y $460\ \text{nm}$ en azul):

$$
I_{\text{canal}} = \frac{I_{0,\text{canal}}}{z_0^2} \, \exp\!\big[-\tau(\lambda)\,m_{\theta_0}\big]
$$

Comparar la atenuación relativa entre canales R, G y B —tras calibración radiométrica y corrección geométrica/solar— permite construir índices de turbidez atmosférica correlacionables con mediciones *in situ* de $\text{PM}_{2.5}$ y $\text{PM}_{10}$.

[^1]: En este documento se usa el término *aerosol* para referirse de forma general a las partículas sólidas o líquidas suspendidas en la atmósfera.
