---
title: "Cambios de plugins"
description: "Qué comprobar cuando se instala, activa, desactiva o borra un plugin en tu web."
sidebar:
  order: 9
---

Alguien ha instalado, activado, desactivado o borrado un plugin.

## Cuándo salta

| Severidad | Título |
|---|---|
| Info | **Plugin Installed** (instalado) |
| Baja | **Plugin Deactivated** (desactivado) |
| Media | **Plugin Activated** (activado) |
| Alta | **Plugin Deleted** (borrado) |

Las actualizaciones tienen [su propia alerta](../component-updates/). Los cambios del propio SIEM WordPress no generan esta.

## Por qué importa

Un plugin puede hacer cualquier cosa en la web. Un intruso puede instalar uno como puerta trasera, o desactivar tu plugin de seguridad antes de seguir.

## Qué hacer ahora

1. Mira qué plugin fue y qué usuario lo hizo. Pregunta a esa persona.
2. Fíjate sobre todo en dos casos: un plugin que nadie ha pedido y un plugin de seguridad que ahora está apagado.
3. Si no reconoces el plugin, desactívalo y bórralo. Después comprueba que no haya [usuarios](../user-changes/) nuevos.
4. Si un plugin se ha desactivado sin motivo, actívalo de nuevo.
5. Cambia la contraseña de la cuenta que hizo el cambio si no fue su dueño.

Si tienes WP-CLI, `wp plugin verify-checksums --all` te dice si el código de tus plugins coincide con el publicado en wordpress.org. Los plugins de pago no aparecen ahí.

## Cuándo es una falsa alarma

El mantenimiento normal. Si sabes quién hizo el cambio, marca la alerta como resuelta.

Tipo de alerta: `plugin_change`. MITRE ATT&CK: [T1072](https://attack.mitre.org/techniques/T1072/), [T1505](https://attack.mitre.org/techniques/T1505/).
