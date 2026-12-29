---
title: "Editor de archivos"
description: "Qué significa que alguien abra el editor de archivos de WordPress o cambie código con él."
sidebar:
  order: 6
---

Alguien ha usado el editor que trae WordPress para cambiar el código de temas y plugins. Los títulos son **Editor Access** y **FILE MODIFIED**.

## Cuándo salta

| Severidad | Qué ha pasado |
|---|---|
| Baja | Alguien ha abierto el editor o ha cambiado un archivo de texto |
| Media | Alguien ha cambiado un archivo que afecta al aspecto de la web (HTML, CSS o JavaScript) |
| Crítica | Alguien ha cambiado un archivo PHP, o el texto nuevo contiene código sospechoso |

Abrir el editor genera como mucho una alerta cada 15 minutos por usuario.

## Por qué importa

Con una cuenta de administrador robada basta para cambiar el código de la web desde este editor. Es uno de los primeros sitios que busca un intruso.

## Qué hacer ahora

1. Mira en la alerta qué usuario y qué archivo fue, y pregunta a esa persona.
2. Si no fue ella, cambia su contraseña y cierra sus sesiones.
3. Deshaz el cambio: reinstala ese plugin o tema desde su origen oficial, o restaura el archivo desde una copia.
4. Comprueba que no haya [usuarios](../user-changes/) ni [plugins](../plugin-changes/) nuevos.
5. Desactiva el editor. Pocas webs lo necesitan. Añade esta línea a `wp-config.php`, encima de "That's all, stop editing" (o "¡Eso es todo, deja de editar!"):

   ```php
   define('DISALLOW_FILE_EDIT', true);
   ```

## Cuándo es una falsa alarma

Un programador o un diseñador que hace un cambio rápido desde wp-admin. Proponle trabajar en una copia de la web: un error en este editor puede dejarla caída.

Tipo de alerta: `file_editor_used`. MITRE ATT&CK: [T1059](https://attack.mitre.org/techniques/T1059/).
