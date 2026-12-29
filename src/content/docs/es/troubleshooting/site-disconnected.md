---
title: "La web está desconectada"
description: "Averigua por qué el panel ha dejado de recibir señales de una web y vuelve a conectarla."
sidebar:
  order: 1
---

El plugin envía al panel una señal cada seis horas, llamada heartbeat. Si el panel pasa 26 horas sin recibirla, comprueba la web desde fuera. Si el plugin tampoco responde, marca la web como inactiva y crea una alerta.

## Encuentra la causa

1. Abre la web en el navegador. Si no carga, arréglalo primero con tu alojamiento.
2. En wp-admin, comprueba en **Plugins** que SIEM WordPress está activo.
3. Abre **SIEM WordPress**. Si ves la pantalla de conexión, el plugin ha perdido la conexión: ve al último apartado.
4. En **Configuración**, pulsa **Probar conexión**. Si falla, revisa la **URL del backend** y pregunta a tu alojamiento si bloquea las conexiones HTTPS de salida.
5. En **Panel**, mira **Heartbeat / WP-Cron**. Si hay un aviso, sigue los pasos de [WP-Cron no se ejecuta](../wp-cron/).

Si todo eso está bien, puede que algo impida al panel llegar a la web. Permite las direcciones que empiezan por `/wp-json/siem-wordpress/v1/` en tu firewall, CDN o plugin de seguridad.

## Vuelve a conectarla

En **Gestión de Dominios**, pulsa **Reactivar** en el aviso rojo, o abre el menú de acciones de la web y pulsa **Reconectar**.

| Resultado | Qué hacer |
|---|---|
| El dominio se reactiva | Nada más |
| **Reconexión pendiente** | Espera al siguiente heartbeat, como mucho seis horas |
| **Reconexión manual necesaria** | Vincula la web otra vez con el Site ID y el código que muestra el panel |

[Reconectar una web](../../get-started/reconnect/) explica cada caso.

:::caution
Una web que se desconectó a propósito, desde el panel o desde el plugin, no tiene hardening ni IP bloqueadas hasta que la reconectes.
:::

Tipo de alerta: `heartbeat_lost`.
