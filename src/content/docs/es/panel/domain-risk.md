---
title: Riesgo de dominios
description: "Cómo se calcula la puntuación de riesgo de cada web y cómo usarla para decidir dónde mirar primero."
---
**Riesgo de Dominios** da a cada web activa una puntuación de 0 a 100 y pone primero la más alta. Úsalo para decidir qué web revisar antes.

![Webs ordenadas por puntuación de riesgo, con sus alertas por severidad y la fecha de la última alerta](../../../../assets/screens/es/domain-risk.webp)

## Leer la puntuación

| Puntuación | Nivel |
| --- | --- |
| De 75 a 100 | **Crítico** |
| De 50 a 74 | **Alto** |
| De 25 a 49 | **Medio** |
| De 0 a 24 | **Bajo** |

Puedes elegir los últimos 7, 14, 30 o 90 días. La flecha junto a la puntuación la compara con el periodo anterior.

Una web nueva aparece como **Pendiente** hasta que tiene 15 días de historial.

## Qué la hace subir

- **Las alertas del periodo.** Una alerta crítica cuenta mucho más que una baja, y el total se reparte entre los días elegidos.
- **Una alerta reciente.** La puntuación sube si la última alerta fue hace menos de 24 horas, y más si fue hace menos de una hora.
- **Una web que no responde.** La puntuación sube cuando la señal del plugin llega tarde o no llega.

Una puntuación alta significa que la web recibe muchas alertas, o alertas graves. No significa que alguien haya entrado.

## Qué hacer con una puntuación alta

1. Abre la web y lee sus [alertas](../alerts/) críticas y altas.
2. Comprueba en **Sistema** que sus plugins y temas están al día.
3. Revisa sus [reglas de bloqueo](../mitigation-rules/) y sus opciones de **Hardening**.

Si la web no responde, empieza por [La web aparece desconectada](../../troubleshooting/site-disconnected/).
