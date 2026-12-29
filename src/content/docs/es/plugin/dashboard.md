---
title: "Panel del plugin"
description: "Cómo leer la portada del plugin: número de alertas, envío al panel y estado de la conexión."
---

La portada del plugin te dice dos cosas de un vistazo: qué ha pasado en esta web y si el panel lo está recibiendo. Ábrela en **SIEM WordPress → Dashboard**; dentro del plugin, la pestaña se llama **Panel**.

![Portada del plugin con las alertas por severidad, el estado de entrega y la distribución de las últimas 24 horas](../../../../assets/screens/es/plugin-dashboard.webp)

## Qué muestra cada bloque

| Bloque | Qué te dice |
|---|---|
| **Resumen de seguridad** | Alertas guardadas en esta web: el total, las últimas 24 horas y cuántas hay de cada severidad |
| **Estado de entrega de alertas** | Cuántas alertas han llegado al panel (**Enviado al SIEM**) y cuántas no (**Fallido / Pendiente**) |
| **Distribución de alertas (24h)** | Alertas recientes por severidad |
| **Estado del sistema** | Conexión, última sincronización y tareas programadas |

El plugin guarda las últimas 100 alertas de la web. El historial completo está en el [panel](../../panel/alerts/).

## Comprueba que todo funciona

1. En **Estado del sistema**, mira **Conexión con el SIEM** y **Última sincronización**. La etiqueta dice **Operativo** si la última sincronización fue bien y **Requiere revisión** si no.
2. Mira **Heartbeat / WP-Cron**. El heartbeat es una señal corta que el plugin envía cada seis horas para decir que la web sigue viva. **WP-Cron correcto** y **Cron externo confirmado** son buenas noticias.
3. Si ahí aparece otro mensaje, abre el enlace **Guía de configuración** que tiene al lado o lee [WP-Cron no se ejecuta](../../troubleshooting/wp-cron/).
4. Si **Fallido / Pendiente** no está a cero, abre la pestaña [Alertas](../alerts/) y vuelve a enviar esas alertas.

Si dudas de la conexión, ve a **Configuración** y pulsa **Probar conexión**.
