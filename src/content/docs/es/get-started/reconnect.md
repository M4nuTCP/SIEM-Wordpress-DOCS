---
title: Reconectar una web
description: Recupera una web que aparece inactiva, cambia unas credenciales perdidas o mueve una web a otra dirección.
---

El plugin informa al panel cada seis horas. Si el panel no recibe nada en 26 horas, comprueba la web por su cuenta y crea una alerta si el plugin no responde. Una web aparece inactiva cuando alguien la ha desconectado o ha desactivado el plugin.

## Prueba primero el botón

1. Comprueba que la web se abre y que el plugin está activo en WordPress.
2. En **Gestión de Dominios**, abre el menú de acciones de la web y pulsa **Reconectar**.

| El panel dice | Qué significa |
|---|---|
| **Dominio reactivado** | La web vuelve a estar conectada |
| **Reconexión pendiente** | El panel espera el próximo aviso del plugin |
| **Reconexión manual necesaria** | El plugin ya no tiene credenciales válidas: vuelve a vincularlo |

## Vuelve a vincularla

Hazlo cuando las credenciales ya no coincidan, por ejemplo después de restaurar una copia antigua o de reinstalar el plugin desde cero.

1. Copia el **Site ID** y el **Código de emparejamiento** que muestra el panel después de **Reconectar**. Solo los administradores de la organización ven el código.
2. En WordPress, abre **SIEM WordPress**. Si el plugin aún dice que está conectado, ve a **Configuración** y pulsa **Desconectar**.
3. Pega los dos valores y pulsa **Conectar con SIEM WordPress**.

La web conserva en el panel su historial, sus alertas y sus ajustes.

## Mueve la web

- **A otro servidor, con la misma dirección.** Las credenciales están en la base de datos de WordPress, así que la web sigue conectada si la copias entera.
- **A otra dirección.** El panel no deja cambiar la URL de una web conectada. En la web antigua, ve a **Configuración** y pulsa **Desconectar**. Después [añade la dirección nueva](../connect-a-site/) como un dominio nuevo. Las alertas antiguas se quedan en el dominio antiguo.

Poner o quitar `www`, o pasar de HTTP a HTTPS, no cuenta como otra dirección.

Si la alerta vuelve una y otra vez, mira [WP-Cron](../../troubleshooting/wp-cron/) y [Web desconectada](../../troubleshooting/site-disconnected/).
