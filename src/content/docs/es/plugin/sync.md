---
title: "Sincronización"
description: "Qué inventario envía el plugin al panel, cuándo lo hace y quién gestiona las actualizaciones."
---

La sincronización mantiene al panel al día de lo que hay instalado en la web, para que pueda decirte qué falta por actualizar. Funciona sola. Abre **SIEM WordPress → Synchronization** para comprobarla.

![Pestaña Sincronización con la última y la próxima sincronización, las actualizaciones gestionadas desde el panel y el inventario](../../../../assets/screens/es/plugin-sync.webp)

## Qué envía el plugin

- Los plugins y temas instalados, con su versión y sus actualizaciones pendientes.
- Las versiones de WordPress y de PHP.
- El número de usuarios y de administradores.

Lo envía después de cada cambio en plugins, temas o WordPress y, en cualquier caso, una vez al día. Tienes las horas en **Última sincronización** y **Próxima sincronización programada**.

## Si los datos parecen antiguos

1. Compara **Última sincronización** con la fecha de hoy.
2. Si ha pasado más de un día, revisa [WP-Cron](../../troubleshooting/wp-cron/), que es quien ejecuta las tareas programadas.
3. Ve a **Configuración** y pulsa **Probar conexión**.

## Actualizaciones automáticas

El panel puede actualizar los demás plugins y temas de la web. Lo comprueba una vez al día. La tarjeta **Actualizaciones automáticas gestionadas desde el panel** muestra si está activado, pero aquí los interruptores son solo de consulta. Para cambiarlos, abre la web en el panel y ve a la pestaña **Sistema**.

Estas actualizaciones son independientes de las automáticas de WordPress. Si las desactivas en el panel, las que hayas activado en WordPress siguen funcionando.

:::note
SIEM WordPress nunca se actualiza solo. Descarga cada versión nueva desde [GitHub](https://github.com/M4nuTCP/SIEM-Wordpress-Plugin/releases/latest) e [instálala a mano](../../get-started/install-plugin/).
:::
