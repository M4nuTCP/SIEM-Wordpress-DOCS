---
title: Avisos por correo
description: "Añade una cuenta SMTP y elige qué alertas envía el panel por correo y a quién."
---
El panel puede enviarte un correo cuando llega una alerta o cuando una web deja de responder. Lo envía desde tu propia cuenta de correo, así que primero tienes que añadirla.

![Cuentas de correo en el panel](../../../../assets/screens/es/settings-notifications.webp)

## Añadir la cuenta de envío

Solo pueden hacerlo los administradores.

1. Abre el menú de arriba a la derecha y elige **Ajustes** → **Correo**.
2. Pulsa **Añadir cuenta**.
3. Escribe el servidor SMTP, el puerto, el usuario, la contraseña y la dirección del remitente que te da tu proveedor de correo.
4. Pulsa **Probar conexión**. No podrás guardar hasta que la prueba funcione.
5. Pulsa **Guardar**.

Gmail no acepta aquí tu contraseña habitual. Necesitas una contraseña de aplicación; el formulario explica cómo crearla.

## Elegir qué alertas se envían

1. Ve a **Configuración** → **Notificaciones** y pulsa **Nueva regla**.
2. Ponle un nombre y elige las webs. Si no eliges ninguna, vale para todas.
3. Elige las severidades. Si no eliges ninguna, vale para todas. **Crítica** y **Alta** son un buen comienzo.
4. Elige la cuenta SMTP y añade los destinatarios.
5. Cambia el asunto y el texto si quieres. Las variables, como `{dominio}`, se sustituyen por los datos de la alerta.
6. Haz un **Envío de prueba** a tu dirección y pulsa **Crear regla**.

## Saber si una web deja de responder

Un administrador puede activar **Avisos de desconexión** en **Configuración** → **Ajustes Globales**. Elige el tiempo de espera, la cuenta y los destinatarios.

## Recibir menos correos

En **Ajustes Globales**, activa **Agrupar alertas similares** y **Agrupar emails y notificaciones**. Así, las alertas repetidas dentro del plazo elegido envían un solo correo.

No hay un resumen diario de alertas. Para recibir un resumen periódico, programa un [informe](../reports/).

Si no llega nada, consulta [No llegan las alertas](../../troubleshooting/alerts-not-arriving/).
