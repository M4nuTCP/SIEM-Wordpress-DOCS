---
title: "El plugin no puede crear su carpeta"
description: "Crea a mano la carpeta donde el plugin guarda los archivos del firewall y su registro."
sidebar:
  order: 6
---

El plugin necesita una carpeta privada dentro de `wp-content`. Algunos alojamientos no dejan que los plugins creen carpetas ahí, así que tienes que crearla a mano una vez.

Verás uno de estos avisos, que salen en inglés:

> SIEM WordPress could not create the secure firewall storage directory. Allow the web server or PHP process to create the path below inside wp-content to keep persistent IP blocking enabled.

> SIEM WordPress could not create its secure log storage directory. Allow the web server or PHP process to create the path below inside wp-content to enable local logging.

En el panel se llama **No se puede crear la carpeta segura**.

## Créala con un gestor de archivos o por FTP

1. Ve a `wp-content`.
2. Crea una carpeta llamada `siem-wordpress-data`.
3. Dentro, crea otras dos: `firewall` y `logs`.
4. Pon en `755` los permisos de las tres carpetas.
5. Recarga wp-admin. El aviso tiene que desaparecer.

Esta carpeta no es la que tiene el mismo nombre en `wp-content/uploads`. El plugin usa las dos.

## Créala desde la línea de comandos

Ejecuta esto desde la carpeta de WordPress y cambia `www-data` por el usuario que ejecuta PHP en tu servidor:

```bash
sudo mkdir -p wp-content/siem-wordpress-data/firewall wp-content/siem-wordpress-data/logs
sudo chown -R www-data:www-data wp-content/siem-wordpress-data
sudo chmod -R u+rwX,go+rX wp-content/siem-wordpress-data
```

## Si el aviso cambia

Si ahora dice "could not write files inside it", la carpeta ya existe, pero los permisos no son correctos. Sigue los pasos de [El plugin no puede escribir en su carpeta](../folder-not-writable/).
