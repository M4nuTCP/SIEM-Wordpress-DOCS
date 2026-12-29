---
title: "El plugin usa la base de datos"
description: "Da permiso de escritura al plugin en su carpeta de uploads o deja la lista en la base de datos."
sidebar:
  order: 4
---

El plugin prefiere guardar su lista de direcciones bloqueadas en un archivo. Cuando no puede escribirlo, usa la base de datos de WordPress y muestra este aviso:

> Ahora mismo no se puede escribir en /wp-content/uploads/siem-wordpress-data, así que el firewall usa la base de datos de WordPress como respaldo. La protección está activa. Para un mejor rendimiento, devuelve los permisos de escritura a esa carpeta.

La web sigue protegida. En el panel, el mismo aviso se llama **Firewall usando la base de datos**.

## Da permiso de escritura a la carpeta

1. Abre el gestor de archivos de tu alojamiento, o conéctate por FTP, y ve a `wp-content/uploads`.
2. Pon los permisos de `siem-wordpress-data` en `755`, también en lo que hay dentro. Si la carpeta no existe, créala.
3. Si no basta, la carpeta es de otro usuario del servidor. Pide a tu alojamiento que se la asigne al usuario que ejecuta PHP. Si el servidor lo llevas tú, ejecuta esto desde la carpeta de WordPress y cambia `www-data` por tu usuario de PHP:

   ```bash
   sudo chown -R www-data:www-data wp-content/uploads/siem-wordpress-data
   sudo chmod -R u+rwX,go+rX wp-content/uploads/siem-wordpress-data
   ```

4. En **SIEM WordPress → Storage**, pulsa **Volver a probar los permisos del disco**.
5. Cuando **¿Se puede escribir en el disco?** diga que sí, pulsa **Intentar devolver los datos al disco**.

No uses `777`. Permite que cualquier otra cuenta del servidor cambie el archivo.

## O quédate con la base de datos

Si tu alojamiento no lo permite, abre **SIEM WordPress → Storage** y pulsa **Cambiar al respaldo en la base de datos**. Es una opción válida y el aviso no vuelve a salir.
