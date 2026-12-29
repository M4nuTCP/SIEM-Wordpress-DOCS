---
title: "Cambios de temas"
description: "Qué comprobar cuando se instala, activa o borra un tema en tu web."
sidebar:
  order: 10
---

Alguien ha instalado, activado o borrado un tema.

## Cuándo salta

| Severidad | Título |
|---|---|
| Baja | **Theme Deactivated** (desactivado) |
| Media | **Theme Activated** (activado), **Theme Deleted** (borrado) |
| Alta | **New Theme Installed** (instalado) |

Al cambiar de tema recibes dos alertas: una del tema que entra y otra del que sale. Las actualizaciones de temas tienen [su propia alerta](../component-updates/).

## Por qué importa

Un tema contiene código que se ejecuta en todas las páginas. Los temas de pago que se descargan gratis en otras webs suelen llevar código oculto que añade spam o abre una puerta trasera.

## Qué hacer ahora

1. Pregunta quién hizo el cambio y de dónde sale el tema.
2. Si nadie lo reconoce, activa tu tema habitual en **Apariencia → Temas** y borra el otro.
3. Comprueba que no haya [usuarios](../user-changes/) ni [plugins](../plugin-changes/) nuevos de la misma hora.
4. Abre la web en una ventana privada y comprueba que se ve bien y no te envía a otro sitio.
5. Cambia la contraseña de la cuenta que hizo el cambio si no fue su dueño.

## Cuándo es una falsa alarma

Un rediseño, o un tema instalado para probarlo. Borra los temas que no vayas a usar y conserva uno de los que trae WordPress por si falla el tuyo.

Tipo de alerta: `theme_change`. MITRE ATT&CK: [T1072](https://attack.mitre.org/techniques/T1072/).
