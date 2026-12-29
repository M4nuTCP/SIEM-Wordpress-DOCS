---
title: "Actualizaciones de plugins y temas"
description: "Qué significan los avisos de actualización y cómo usarlos si la web falla tras actualizar."
sidebar:
  order: 12
---

Estos avisos son un registro de qué se ha actualizado en la web y cuándo. Casi nunca tienes que hacer nada.

## Cuándo salta

Un plugin o un tema ha pasado a una versión más nueva, o alguien ha activado o desactivado sus actualizaciones automáticas. El aviso dice cuál fue, la versión anterior, la nueva y si fue automático.

Siempre son de severidad **Info** y solo aparecen en el panel, no en el plugin. Las actualizaciones del propio SIEM WordPress no se incluyen.

## Por qué importa

Son el primer sitio donde mirar cuando algo deja de funcionar. También te dicen si las actualizaciones se hacen de verdad: un plugin sin actualizar es la forma más habitual de entrar en una web con WordPress.

## Qué hacer ahora

Si la web funciona, nada. Si algo ha fallado después de actualizar:

1. En el panel, busca lo último que se actualizó antes del problema.
2. Desactiva ese plugin en wp-admin y vuelve a probar la web.
3. Si era la causa, recupera la versión anterior desde una copia o pide una solución a su autor.
4. Tenlo vigilado e instala la versión corregida cuando salga.

Si se han desactivado las actualizaciones automáticas y no fuiste tú, pregunta a tu equipo. Actívalas de nuevo, salvo que haya un motivo.

## Cuándo es una falsa alarma

No son alarmas. Si recibes demasiadas, deja la severidad **Info** fuera de tus [notificaciones](../../panel/notifications/).

Tipo de alerta: `plugin_update`, `theme_update` y `auto_update_state_changed`. MITRE ATT&CK: [T1562.001](https://attack.mitre.org/techniques/T1562/001/).
