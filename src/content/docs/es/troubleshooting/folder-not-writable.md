---
title: "El plugin no puede escribir en su carpeta"
description: "Corrige los permisos de la carpeta donde el plugin guarda los archivos del firewall y su registro."
sidebar:
  order: 5
---

El plugin tiene una carpeta privada, `wp-content/siem-wordpress-data`, para los archivos del firewall y su registro. Esta página es para ti si la carpeta existe, pero el plugin no puede escribir en ella. Suele pasar después de mover la web o de restaurar una copia.

Verás uno de estos avisos, que salen en inglés:

> SIEM WordPress found the secure firewall storage directory, but it could not write files inside it.

> SIEM WordPress found its secure log storage directory, but it could not write files inside it.

En el panel se llaman **Carpeta del firewall sin permisos de escritura** y **Carpeta de logs sin permisos de escritura**.

Si solo falla la carpeta del registro, el plugin sigue detectando y bloqueando. Si es la del firewall, arréglala pronto, porque puede que los bloqueos no se guarden.

## Cómo arreglarlo

1. Lee la ruta que aparece debajo del aviso.
2. Abre el gestor de archivos de tu alojamiento, o conéctate por FTP, y busca `wp-content/siem-wordpress-data`. Está directamente dentro de `wp-content`, no en `uploads`.
3. Pon en `755` los permisos de esa carpeta y de las carpetas `firewall` y `logs` que tiene dentro.
4. Si el aviso sigue, la carpeta es de otro usuario del servidor. Pide a tu alojamiento que se la asigne al usuario que ejecuta PHP. Si el servidor lo llevas tú, ejecuta esto desde la carpeta de WordPress y cambia `www-data` por tu usuario de PHP:

   ```bash
   sudo chown -R www-data:www-data wp-content/siem-wordpress-data
   sudo chmod -R u+rwX,go+rX wp-content/siem-wordpress-data
   ```

5. Recarga wp-admin. El plugin vuelve a probar la carpeta solo, y el aviso del panel desaparece con el siguiente heartbeat, en un máximo de seis horas.

No uses `777`. Permite que cualquier otra cuenta del servidor cambie esos archivos.
