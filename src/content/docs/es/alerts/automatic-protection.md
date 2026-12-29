---
title: "Protección automática"
description: "Qué significa que el plugin empiece a frenar un escaneo repetido y qué tienes que comprobar."
sidebar:
  order: 4
---

El plugin ha reconocido un escaneo que se repite y ha empezado a rechazarlo. La alerta se llama **Automatic scanner request protection activated** y siempre es alta.

## Cuándo salta

Cubre un escaneo conocido: una herramienta llamada GitFinder que pide el archivo `/.git/config`. Suele llegar desde una IP distinta cada vez, así que bloquear direcciones no lo detiene.

La protección empieza cuando la web recibe tantas peticiones de este tipo como permite tu [regla de mitigación](../../panel/mitigation-rules/) para escáneres. Termina cuando pasa la duración del bloqueo de esa regla. Sin una regla activa para escáneres, no empieza.

## Por qué importa

Ese archivo es de Git, una herramienta de programadores. Si está público en tu web, un desconocido puede descargarse el código y, a veces, también contraseñas.

## Qué hacer ahora

1. Abre `https://example.com/.git/config` con tu dominio en una ventana privada.
2. Si ves un error, no hay nada que arreglar. El plugin ya está rechazando el escaneo con un error 403.
3. Si ves texto, la carpeta está pública. Pide a tu programador o a tu alojamiento que quite la carpeta `.git` de la web o que impida el acceso.
4. Si estaba pública, cambia las contraseñas que hubiera en el código, empezando por la de la base de datos.

## Cuándo es una falsa alarma

Es raro. Solo se rechaza ese escaneo exacto y los demás visitantes no notan nada. No se bloquea ninguna IP.

Tipo de alerta: `scanner_detected`, el mismo que [Escáner detectado](../scanner-detected/). MITRE ATT&CK: [T1595](https://attack.mitre.org/techniques/T1595/), [T1046](https://attack.mitre.org/techniques/T1046/).
