---
title: Alertas
description: "Cómo leer, filtrar y cerrar las alertas de seguridad que tus webs envían al panel."
---
Una alerta avisa de que en una web ha pasado algo que conviene revisar. Abre **Panel general** → **Alertas** para ver las de todas tus webs, o la pestaña **Alertas** de una web concreta.

![Ventana de una alerta por un archivo PHP encontrado en la carpeta de subidas, con su estado, la web y la IP del atacante](../../../../assets/screens/es/alert-detail.webp)

## Revisar una alerta

1. Empieza por las críticas y las altas. Usa **Severidad** para ver solo esas y pulsa **Aplicar filtros**.
2. Pulsa **Ver** en la alerta. Quedará como leída.
3. Lee la **Descripción no Técnica** y mira la IP, el usuario y la fecha. ¿Fuiste tú o alguien de tu equipo?
4. Si es un ataque, pulsa **Bloquear IP**. Si se ha subido un archivo, también puedes pulsar **Eliminar archivo**.

La [lista de tipos de alerta](../../alerts/) explica qué hacer en cada caso. Los filtros se conservan para la próxima vez.

## Dos formas de trabajar

| Modo | Qué ofrece |
| --- | --- |
| **Log de Seguridad** (por defecto) | Marcas las alertas como leídas. Con **No leídas** ves lo nuevo. |
| **Gestión de Alertas** | Cada alerta está **Sin Resolver**, **En Proceso** o **Resuelta**. Puedes asignarla a una persona y escribir una nota. |

Un administrador cambia el modo en **Configuración** → **Ajustes Globales** → **Configuraciones SIEM Avanzadas**.

## Varias alertas a la vez

Pulsa **Seleccionar** y marca las alertas. Puedes juntarlas en un grupo o eliminarlas. En **Gestión de Alertas** también puedes cambiar su estado.

Para agrupar solas las alertas repetidas, activa **Agrupar alertas similares** en **Ajustes Globales**.

:::note
Las alertas se borran a los 365 días, salvo que quien instaló el panel haya puesto otro plazo. Guarda un [informe](../reports/) si necesitas conservar la información.
:::
