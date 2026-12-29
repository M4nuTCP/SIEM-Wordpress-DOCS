---
title: "Hardening"
description: "Activa las ocho opciones de hardening de una en una y conoce qué puede romper cada una."
---

El hardening cierra puertas que la mayoría de las webs no necesita tener abiertas. Hay ocho opciones, todas voluntarias. Puedes cambiarlas en **SIEM WordPress → Hardening** (dentro del plugin, la pestaña se llama **Endurecimiento**) o en la pestaña **Hardening** de la web en el panel.

![Pestaña Endurecimiento con interruptores para XML-RPC, la URL de acceso, la REST API y la enumeración de usuarios](../../../../assets/screens/es/plugin-hardening.webp)

| Opción | Qué hace | Antes de activarla |
|---|---|---|
| **Desactivar XML-RPC** | Rechaza con un error 405 los accesos por XML-RPC. Los métodos públicos, como `system.listMethods`, siguen respondiendo | Jetpack, ManageWP y MainWP dejan de funcionar |
| **Cambiar la URL de acceso** | Mueve la página de acceso a la dirección que elijas. La antigua da un 404 a los visitantes | Guarda la dirección nueva |
| **Restringir la REST API** | Solo los usuarios con sesión pueden usar la REST API. Los plugins habituales de tienda y formularios siguen funcionando | Prueba el pago y los formularios |
| **Bloquear la enumeración de usuarios** | Oculta los nombres de usuario de las páginas de autor | Los visitantes dejan de ver esas páginas |
| **Proteger rutas comunes** | Impide listar carpetas y abrir archivos PHP dentro de uploads | Necesita un servidor que lea `.htaccess` |
| **Ocultar la versión de WordPress** | Quita el número de versión de las páginas | Nada |
| **Ocultar la enumeración de usuarios en el acceso** | Da el mismo error si falla el usuario o la contraseña | Nada |
| **Límite de intentos de acceso** | Impide entrar a una dirección tras demasiados fallos. Empieza en 5 intentos y 5 minutos | No actúa si otro plugin ya lo hace |

## Activar una opción

1. Activa una sola opción y pulsa **Guardar cambios**.
2. Vacía la caché de páginas, si usas una.
3. Prueba la web en una ventana privada: acceso, formularios y pago.
4. Repite con la siguiente opción.

:::caution
Apunta la nueva dirección de acceso antes de cerrar sesión. Si la pierdes, desactiva la opción desde el panel. Si la web no está conectada, cambia por FTP el nombre de la carpeta `wp-content/plugins/siem-wordpress`: el plugin se desactiva y vuelve la página de acceso normal.
:::
