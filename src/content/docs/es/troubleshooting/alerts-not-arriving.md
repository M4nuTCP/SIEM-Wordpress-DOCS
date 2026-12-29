---
title: "Las alertas no llegan"
description: "Comprueba por qué una alerta detectada en la web no aparece en el panel o en tu correo."
sidebar:
  order: 2
---

Sigue estos pasos cuando esperabas una alerta y no está en el panel. Primero averigua dónde se ha quedado: en la web, por el camino o en la notificación.

## 1. ¿La ha detectado el plugin?

Abre **SIEM WordPress → Alerts** en la web.

- **La alerta está y dice Enviado al SIEM.** Ha llegado al panel. Revisa los filtros del panel. Si solo te falta el correo, revisa tus [notificaciones](../../panel/notifications/).
- **La alerta está y dice No enviado.** Sigue con el paso 2.
- **La alerta no está.** Puede que la IP esté en la lista blanca, y lo que hace no genera alertas. Además, algunas alertas esperan para agrupar: la de fuerza bruta espera 60 segundos, y las de fuerza bruta y escáner no se repiten para la misma IP durante 5 minutos. Las actualizaciones de plugins y temas solo salen en el panel.

## 2. ¿Puede la web llegar al panel?

1. Lee el texto que sigue a **Error:** en la alerta.
2. En **Configuración**, pulsa **Probar conexión**.
3. Si falla, revisa la **URL del backend** y pregunta a tu alojamiento si bloquea las conexiones HTTPS de salida.
4. Si dice que las llamadas están en pausa, espera 15 minutos. El plugin descansa ese tiempo después de cinco fallos seguidos.

## 3. Vuelve a enviarlas

1. De vuelta en **Alertas**, pulsa **Reintentar todas las fallidas**. Envía hasta 10 cada vez, así que repítelo si hay más.
2. Si vuelven a fallar, mira **Heartbeat / WP-Cron** en la portada del plugin. Los reintentos de cada hora necesitan [WP-Cron](../wp-cron/).

Cuando una alerta crítica no se puede enviar, WordPress muestra un aviso rojo que empieza por "SIEM WordPress Alert:". Atiende esa alerta desde el plugin mientras arreglas la conexión.
