---
title: Instalar el plugin
description: Descarga el plugin de SIEM WordPress, instálalo en una web e indícale la dirección de tu backend.
---

El plugin es lo que detecta y bloquea los ataques en cada web. No está en el directorio de WordPress.org, así que lo descargas de GitHub y lo subes tú.

**La web necesita** WordPress 6.2 o posterior, PHP 7.4 o posterior y HTTPS. No funciona en redes Multisite. Mira [Compatibilidad](../../plugin/compatibility/).

## Instálalo

1. Descarga `siem-wordpress.zip` de la [última versión publicada](https://github.com/M4nuTCP/SIEM-Wordpress-Plugin/releases/latest).
2. En WordPress, ve a **Plugins > Añadir nuevo > Subir plugin** y elige el ZIP.
3. Pulsa **Instalar ahora** y luego **Activar**.

Con WP-CLI: `wp plugin install ./siem-wordpress.zip --activate`

## Indica el backend

El plugin no trae ningún backend. No contacta con nadie hasta que le das la dirección del tuyo.

1. Abre **SIEM WordPress** en el menú de WordPress. La tarjeta **Backend** está en esa pantalla hasta que la web se conecta; después está en **Configuración**.
2. En **URL del backend**, escribe `https://<project-ref>.supabase.co/functions/v1`. El panel te muestra la dirección exacta al añadir un dominio.
3. En **Origen del panel (conexión asistida)**, escribe la dirección de tu panel, por ejemplo `https://panel.example.com`. Solo hace falta para conectar la web con un enlace.
4. Pulsa **Guardar ajustes del backend**.

![Tarjeta Backend del plugin, con los campos URL del backend, Clave pública de rotación y Origen del panel](../../../../assets/screens/es/plugin-connect.webp)

También puedes poner la dirección en `wp-config.php`. Tiene prioridad sobre el campo, que deja de poder editarse:

```php
define( 'SIEMWP_BASE_URL', 'https://<project-ref>.supabase.co/functions/v1' );
```

Después, [conecta la web](../connect-a-site/).

:::caution
Nginx no hace caso de los archivos `.htaccess` que protegen las carpetas de datos del plugin. Si tu servidor lo usa, añade las reglas de [Configuración](../../reference/configuration/#nginx).
:::

## Actualízalo

WordPress no avisa de las versiones nuevas de este plugin. Descarga el ZIP nuevo y súbelo igual: WordPress ofrece sustituir la versión instalada y conserva los ajustes y la conexión.
