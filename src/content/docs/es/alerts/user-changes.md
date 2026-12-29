---
title: "Cambios de usuarios"
description: "Qué significan las alertas de cuentas de usuario y cómo revisar un administrador que no conoces."
sidebar:
  order: 7
---

Una cuenta de la web se ha creado, se ha borrado o ha cambiado de rol.

## Cuándo salta

| Severidad | Título | Qué ha pasado |
|---|---|---|
| Info | **New User Account**, **User Account Removed** | Se ha creado o borrado un usuario normal |
| Alta | **Administrator Privileges Granted** | Hay un administrador nuevo |
| Alta | **User Privileges Elevated**, **User Privileges Reduced** | Un rol ha subido o ha bajado |

## Por qué importa

Un intruso suele crear un administrador para volver más tarde, aunque cambies las contraseñas. La cuenta acostumbra a tener un nombre que no llama la atención, como "soporte" o "backup".

## Qué hacer ahora

1. Mira quién hizo el cambio y desde qué IP. Pregunta a esa persona.
2. En wp-admin, abre **Usuarios → Administrador** y comprueba que conoces todas las cuentas.
3. Si nadie reconoce una, bórrala. WordPress te pregunta qué hacer con su contenido: asígnalo a otro usuario.
4. Cambia las contraseñas de los demás administradores y cierra sus sesiones.
5. Mira las alertas de las horas anteriores. Un [ataque de fuerza bruta](../brute-force/) o un [plugin nuevo](../plugin-changes/) puede explicar cómo entraron.

## Cuándo es una falsa alarma

Gente nueva en el equipo, registros en una tienda o un curso, e importaciones de usuarios.

Si tu tienda crea muchas cuentas al día, estas alertas de severidad **Info** son normales. Configura tus [notificaciones](../../panel/notifications/) para que solo te avisen de las altas.

Tipo de alerta: `user_management`. MITRE ATT&CK: [T1136](https://attack.mitre.org/techniques/T1136/), [T1098](https://attack.mitre.org/techniques/T1098/).
