---
title: "Alertas"
description: "Consulta las alertas detectadas en esta web y reenvía las que no han llegado al panel."
---
Esta pestaña es la copia local de lo que el plugin ha detectado en la web. Te sirve cuando ya estás en wp-admin o cuando una alerta no ha llegado al panel. Ábrela en **SIEM WordPress → Alerts**.

![Pestaña de alertas del plugin con tres alertas](../../../../assets/screens/es/plugin-alerts.webp)

La lista muestra las 50 alertas más recientes de las 100 que guarda el plugin. Cada una tiene un título (siempre en inglés), un mensaje corto, la hora y una etiqueta que dice si llegó: **Enviado al SIEM** o **No enviado**.

## Leer una alerta

1. Pulsa **Ver detalles** para ver los datos técnicos, como la dirección IP, el usuario o el archivo afectado.
2. Busca el título en el [catálogo de alertas](../../alerts/) para saber qué significa y qué hacer.
3. Pulsa **Marcar como visto** cuando la hayas revisado.

**Marcar como visto**, **Marcar todo como visto** y **Limpiar todo** solo cambian esta lista local. Para asignar una alerta o darla por resuelta, usa el [panel](../../panel/alerts/).

## Volver a enviar una alerta

1. Pulsa **Reintentar envío** en la alerta, o **Reintentar todas las fallidas** arriba. Este segundo botón envía hasta 10 alertas cada vez que lo pulsas y se detiene si fallan varias seguidas.
2. Si vuelve a fallar, lee el texto que sigue a **Error:** en esa alerta.
3. Sigue los pasos de [Las alertas no llegan](../../troubleshooting/alerts-not-arriving/).

El plugin también lo reintenta solo cada hora. Las alertas críticas tienen más intentos que las demás.

## Alertas que no verás aquí

- Lo que venga de una IP de la lista blanca, mientras esté activado **Suprimir las alertas de las IPs de la lista blanca**. Mira [Mitigación](../mitigation/).
- Las actualizaciones de plugins y temas. Solo aparecen en el panel.
