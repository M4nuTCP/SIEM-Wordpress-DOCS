---
title: "Ataque de fuerza bruta"
description: "Qué significa la alerta de fuerza bruta, cómo saber si el atacante entró y qué hacer."
sidebar:
  order: 1
---

Alguien prueba una contraseña tras otra para entrar en tu web. La alerta se llama **Brute Force Attack Detected**.

## Cuándo salta

Tres accesos fallidos desde la misma IP en poco tiempo inician una cuenta de 60 segundos. Cuando termina, recibes una sola alerta con el total.

| Severidad | Accesos fallidos |
|---|---|
| Baja | De 3 a 5 |
| Media | De 6 a 20 |
| Alta | De 21 a 40 |
| Crítica | 41 o más, o un **acceso correcto** durante la cuenta |

Como mucho hay una alerta cada cinco minutos por IP.

## Por qué importa

Casi siempre son robots y no lo consiguen. La grave es **Successful Login After Brute Force Attack**: puede que alguien haya acertado una contraseña y esté dentro.

## Qué hacer ahora

1. Si hubo un acceso correcto, cambia ya la contraseña de ese usuario. En wp-admin, abre el usuario y cierra todas sus sesiones.
2. Después comprueba que no haya [usuarios](../user-changes/) ni [plugins](../plugin-changes/) nuevos.
3. Abre la alerta en el panel y pulsa **Bloquear IP**.
4. Activa **Límite de intentos de acceso** en [Hardening](../../plugin/hardening/).
5. Para frenar los siguientes sin hacer nada, crea una [regla de mitigación](../../panel/mitigation-rules/) para esta alerta.

## Cuándo es una falsa alarma

Alguien que ha olvidado su contraseña, una app que sigue usando una antigua o varias personas que comparten la IP de la oficina. Pregunta antes de bloquear: la alerta incluye los usuarios que se probaron.

Tipo de alerta: `brute_force`. MITRE ATT&CK: [T1110](https://attack.mitre.org/techniques/T1110/).
