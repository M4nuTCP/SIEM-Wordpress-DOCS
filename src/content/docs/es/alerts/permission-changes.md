---
title: "Cambios de permisos"
description: "Qué significa que un rol o un usuario reciba permisos nuevos y cómo saber quién lo hizo."
sidebar:
  order: 8
---

Los roles de WordPress son una lista de permisos. Esta alerta dice que alguien ha cambiado esa lista, para un rol entero o para un usuario.

## Cuándo salta

Los títulos son **Role Permissions Changed** y **Direct User Permissions Changed**.

| Severidad | Qué ha pasado |
|---|---|
| Media | Se ha quitado o cambiado un permiso |
| Alta | Se ha añadido un rol a un usuario o se ha dado un permiso |
| Crítica | Se ha dado un permiso con mucho poder, como gestionar los ajustes, instalar plugins o editar usuarios |

## Por qué importa

Este cambio pasa desapercibido. El usuario sigue apareciendo como "Suscriptor" o "Editor" en la lista, pero puede que ya pueda hacer lo mismo que un administrador.

## Qué hacer ahora

1. Mira en la alerta qué rol o usuario ha cambiado y qué permiso ha recibido.
2. Busca un [plugin](../plugin-changes/) que se activara a la misma hora. Muchos añaden sus propios permisos.
3. Si no lo hay, pregunta a la persona que estaba conectada en ese momento.
4. Si nadie reconoce el cambio, deshazlo con un plugin de edición de roles, o borra el usuario si no lo conoces.
5. Cambia la contraseña de la cuenta que hizo el cambio y cierra sus sesiones.

## Cuándo es una falsa alarma

Los plugins de tienda, cursos, foros y SEO que añaden permisos al activarlos, y los cambios hechos a propósito con un editor de roles. Si la hora coincide con la activación del plugin, puedes dar la alerta por resuelta.

Tipo de alerta: `permission_elevated`.
