---
title: "Actualizaciones de WordPress"
description: "Qué significa que WordPress cambie de versión y qué hacer si vuelve a una más antigua."
sidebar:
  order: 11
---

WordPress ha cambiado de versión en esta web, porque alguien lo actualizó o porque se actualizó solo.

## Cuándo salta

| Severidad | Título | Qué ha pasado |
|---|---|---|
| Info | **WordPress Core Updated** | Alguien ha instalado una versión más nueva |
| Info | **WordPress Auto-Updated** | WordPress se ha actualizado solo |
| Alta | **WordPress Core Downgraded** | La web ha vuelto a una versión anterior |

## Por qué importa

Una actualización es una buena noticia: cierra fallos conocidos. Volver atrás hace lo contrario. Una versión antigua puede recuperar fallos que los atacantes ya saben usar.

## Qué hacer ahora

Si la web se ha actualizado, ábrela y comprueba que funciona. No tienes que hacer nada más.

Si ha vuelto a una versión anterior:

1. Pregunta a tu equipo y a tu alojamiento si alguien restauró una copia o volvió atrás a propósito.
2. En wp-admin, abre **Escritorio → Actualizaciones** e instala la versión actual.
3. Si se volvió atrás por culpa de un plugin, actualiza ese plugin o busca otro.
4. Si nadie reconoce el cambio, revisa los [usuarios](../user-changes/) y los [plugins](../plugin-changes/), y cambia las contraseñas de los administradores.

Si tienes WP-CLI, `wp core verify-checksums` te dice si los archivos de WordPress son los originales.

## Cuándo es una falsa alarma

Una copia restaurada por tu alojamiento, o una vuelta atrás que decidiste tú tras una actualización incompatible. Aun así, planea cuándo volverás a actualizar.

Tipo de alerta: `core_updated`. MITRE ATT&CK: [T1072](https://attack.mitre.org/techniques/T1072/).
