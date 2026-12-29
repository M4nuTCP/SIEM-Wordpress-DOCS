---
title: Entrar a wp-admin
description: "Entra en el wp-admin de una web desde el panel sin escribir su contraseña de WordPress."
---
**Entrar a wp-admin** te lleva al WordPress de una web como uno de sus administradores. Lo confirmas con tu contraseña del panel, así que no necesitas la contraseña de cada web.

## Qué necesitas

- Ser administrador en el panel.
- Una web activa, con el plugin conectado y al día.
- Una web que responda por HTTPS. Con HTTP sin cifrar no funciona.

## Entrar

1. Abre la web en el panel o busca su tarjeta en **Gestión de Dominios**.
2. Pulsa **Entrar a wp-admin**.
3. En **Iniciar sesión como**, elige el administrador de WordPress que quieres usar.
4. Escribe tu contraseña del panel. Si tienes la verificación en dos pasos, escribe también el código.
5. Pulsa **Entrar**. WordPress se abre en otra pestaña.

El enlace sirve una sola vez y caduca a los 60 segundos. Si tardas más, empieza de nuevo. El panel registra quién pidió el acceso, a qué web y cuándo.

Si el botón dice **Ir al Login de WP**, el plugin de esa web es demasiado antiguo. Actualízalo.

## Desactivarlo

- **Desde el panel**: abre la web, ve a **Ajustes** y desactiva **Acceso delegado a wp-admin**.
- **Desde la web**: su dueño puede rechazar este acceso, diga lo que diga el panel, con esta línea en un pequeño plugin propio dentro de `wp-content/mu-plugins`:

```php
add_filter( 'siemwp_delegated_login_enabled', '__return_false' );
```

:::caution
Cualquiera que tenga una cuenta de administrador en el panel puede entrar en todas tus webs. Activa la [verificación en dos pasos](../account-security/) en cada una de esas cuentas.
:::
