---
title: "Compatibilidad"
description: "Qué necesita el plugin y cómo se lleva con Cloudflare, las cachés y otros plugins de seguridad."
---

Consulta esta página antes de instalar el plugin o cuando algo de la web se comporte de forma rara después de un cambio.

## Requisitos

| Qué | Lo que hace falta |
|---|---|
| WordPress | 6.2 o posterior. En versiones anteriores el plugin se queda inactivo |
| PHP | 7.4 o posterior |
| Instalación | Una sola web. Multisite no es compatible y la activación está bloqueada |
| Conexiones | La web tiene que llegar por HTTPS al servidor del panel, y ese servidor tiene que llegar a `/wp-json/siem-wordpress/v1/` en la web |

## Cloudflare y otros proxies

El plugin detecta Cloudflare solo, tras un día aproximado de tráfico normal. Para comprobarlo, abre **Mitigación → Resumen** y mira **IP que el plugin ve de ti**. Tiene que ser tu propia dirección.

Si no lo es, abre la web en el panel, ve a **Mitigación** y elige **Siempre Cloudflare**, o añade tu proxy en **Proxies propios**.

## Otros plugins

| Tipo | Qué hacer |
|---|---|
| Caché de páginas | Vacíala después de cambiar opciones de hardening. Una página servida directamente desde la caché también puede llegar a un visitante bloqueado |
| Wordfence, Solid Security, Sucuri y similares | Usa un solo plugin para limitar los intentos de acceso y un solo firewall. Si bloquean la REST API, permite `/wp-json/siem-wordpress/v1/` |
| WPS Hide Login | No lo uses a la vez que **Cambiar la URL de acceso** |
| Jetpack, ManageWP, MainWP | Deja sin activar **Desactivar XML-RPC** |
| WooCommerce | Prueba el pago después de activar **Restringir la REST API** |
| Copias y webs de pruebas | Una copia lleva la conexión de la original. Desconéctala y conéctala como una web nueva |

## Tareas programadas

El plugin depende de WP-Cron, el programador de tareas de WordPress. Si tu alojamiento lo tiene desactivado, [configura un cron del servidor](../../troubleshooting/wp-cron/).
