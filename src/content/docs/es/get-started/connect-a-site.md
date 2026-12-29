---
title: Conectar una web
description: Vincula una web WordPress a tu panel, con un enlace de un solo uso o con un Site ID y un código.
---

Al conectar una web la vinculas a tu organización, para que pueda enviar alertas y recibir tus ajustes. Antes de empezar, [instala el plugin](../install-plugin/) y guarda su **URL del backend**.

1. En el panel, abre **Gestión de Dominios** y pulsa **Añadir Dominio**.
2. Escribe la **URL completa del WordPress**, con `https://` y la subcarpeta si la hay. Tiene que ser la dirección que WordPress usa para sí mismo. Pulsa **Siguiente**.
3. Si tienes plantillas, elige una o sigue sin ella.
4. Conecta la web de una de las dos formas de abajo. El panel la detecta solo y muestra **¡Enlazado correctamente!**

![Primer paso del asistente, con la URL del WordPress y la dirección del backend para copiar](../../../../assets/screens/es/add-domain.webp)

## Conexión automática

Necesita tres cosas: que la web use HTTPS, que el plugin tenga tu panel en **Origen del panel (conexión asistida)** y que hayas iniciado sesión como administrador en ese WordPress con el mismo navegador.

1. Pulsa **Conectar automáticamente**. Se abre WordPress con una tarjeta que muestra tu organización y el dominio.
2. Escribe tu contraseña de WordPress y pulsa **Conectar ahora**.

El enlace sirve una vez y dura 15 minutos. Si caduca, o tras tres contraseñas mal escritas, vuelve al panel y pulsa **Generar de nuevo**.

## Conexión manual

Úsala si la web no tiene HTTPS o falla la conexión automática.

1. En el panel, copia el **Site ID** y el **Código de emparejamiento**. Solo los administradores de la organización pueden ver el código.
2. En WordPress, abre **SIEM WordPress** y pega los dos valores en **Site ID** y **Código de vinculación**.
3. Si quieres, añade tu IP pública en **IP para la lista blanca** para que nunca se bloquee.
4. Pulsa **Conectar con SIEM WordPress**.

El panel también tiene que poder llegar a la web para enviarle bloqueos y ajustes. Una web que solo existe en tu ordenador puede enviar alertas, pero no recibe nada.

Si la web no conecta, mira [Las alertas no llegan](../../troubleshooting/alerts-not-arriving/). Si ya estuvo conectada, mira [Reconectar una web](../reconnect/).
