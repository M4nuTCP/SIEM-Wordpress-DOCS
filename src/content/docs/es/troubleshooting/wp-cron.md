---
title: "WP-Cron no se ejecuta"
description: "Soluciona los avisos de WP-Cron y heartbeat del plugin con una tarea programada en tu servidor."
sidebar:
  order: 3
---

WP-Cron ejecuta las tareas programadas de WordPress. El plugin lo usa para decirle al panel, cada seis horas, que la web sigue viva. Esa señal se llama heartbeat. Si no se ejecuta, el panel puede dar la web por desconectada a las 26 horas.

## Qué significa el mensaje

Lo tienes en **SIEM WordPress → Dashboard**, en la línea **Heartbeat / WP-Cron**.

| Mensaje | Significado |
|---|---|
| **Se necesita un cron externo** | WP-Cron está desactivado en `wp-config.php` y nada lo sustituye |
| **Falta la programación del heartbeat** | La tarea ha desaparecido. Abre cualquier página de wp-admin y el plugin la crea de nuevo |
| **Respaldo por tráfico activo** | WP-Cron va con retraso y el plugin envía la señal cuando alguien visita la web |
| **Sin heartbeat correcto reciente** o **Heartbeat con retraso** | El panel no ha confirmado ninguna señal en las últimas 12 horas |

## Configura un cron del servidor

1. En el panel de tu alojamiento, busca "Tareas cron" o "Tareas programadas".
2. Crea una tarea que se ejecute cada cinco minutos con esta orden. Cambia la dirección por la tuya:

   ```txt
   */5 * * * * curl -fsS 'https://example.com/wp-cron.php?doing_wp_cron' >/dev/null
   ```

3. Añade esta línea a `wp-config.php`, encima de "That's all, stop editing" (o "¡Eso es todo, deja de editar!"), para que las visitas no ejecuten también las tareas:

   ```php
   define('DISABLE_WP_CRON', true);
   ```

4. Espera al siguiente heartbeat, como mucho seis horas. El mensaje tiene que cambiar a **Cron externo confirmado**.

Si tu alojamiento no tiene tareas programadas, pídeles que te creen esta.

## Si el mensaje sigue ahí

- Abre `https://example.com/wp-cron.php` con tu dominio. Una página en blanco es lo correcto. Un error significa que algo bloquea ese archivo.
- En **SIEM WordPress → Settings**, pulsa **Probar conexión**. Si falla, pregunta a tu alojamiento si bloquea las conexiones HTTPS de salida.
