---
title: Dominios
description: "Añade, filtra, reconecta, desconecta y elimina las webs que vigilas desde el panel."
---
**Gestión de Dominios** muestra todas las webs conectadas al panel, con su estado y la última vez que respondieron. Es la primera página que ves al entrar.

![Lista de webs en tarjetas, cada una con su estado y un botón para entrar a wp-admin](../../../../assets/screens/es/domains.webp)

## Añadir webs

Pulsa **Añadir Dominio** para una web o **Añadir en masa** para varias. Los pasos están en [Conectar una web](../../get-started/connect-a-site/) y [Conectar varias webs](../../get-started/bulk-connect/).

## Qué significa cada estado

| Estado | Significado |
| --- | --- |
| **Activo** | La web está conectada. |
| **Pendiente** | Está añadida, pero el plugin aún no se ha conectado. |
| **Inactivo** | Se desconectó. No envía nada. |

Una web activa muestra también su heartbeat, una señal que el plugin envía cada seis horas. **Advertencia** o **Crítico** significa que la señal llega tarde. Consulta [La web aparece desconectada](../../troubleshooting/site-disconnected/).

**Avisos de salud** aparece cuando el plugin ha encontrado un problema en la web. Ábrela para leerlo.

## Acciones de cada web

| Acción | Qué ocurre |
| --- | --- |
| **Ver dominio** | Abre [la página de la web](../domain-detail/). |
| **Reconectar** | [Vuelve a enlazar el plugin](../../get-started/reconnect/). |
| **Desconectar** | La web deja de enviar datos. Su historial sigue en el panel. |
| **Eliminar** | La web desaparece del panel. Sus alertas se guardan dos días, por si la vuelves a añadir. |

:::caution
Al desconectar una web, el plugin también desactiva sus opciones de hardening y quita sus bloqueos. La web se queda sin esa protección hasta que la vuelvas a conectar.
:::
