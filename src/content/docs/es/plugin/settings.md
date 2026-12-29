---
title: "Ajustes"
description: "Indica la dirección de tu panel, prueba la conexión, cambia el idioma o desconecta la web."
---

Aquí está la conexión entre esta web y tu panel. Ábrela en **SIEM WordPress → Settings**; dentro del plugin, la pestaña se llama **Configuración**.

![Pestaña Configuración con la tarjeta Backend a la izquierda y los datos de conexión, la prueba y el idioma a la derecha](../../../../assets/screens/es/plugin-settings.webp)

## Backend

| Campo | Qué escribir |
|---|---|
| **URL del backend** | La dirección de tu instalación, como `https://YOUR-PROJECT.supabase.co/functions/v1`. Hasta que la pongas, el plugin no contacta con nadie |
| **Origen del panel (conexión asistida)** | La dirección con la que abres el panel, como `https://panel.example.com`. Sin ella, solo puedes conectar con el ID del sitio y el código |
| **Clave pública de rotación (Ed25519, base64)** | Opcional. Permite que el panel renueve las credenciales de la web. La tiene quien instaló el panel |

Pulsa **Guardar ajustes del backend** al terminar. Si un campo está bloqueado, su valor viene de `wp-config.php` y hay que cambiarlo ahí. Mira [Configuración](../../reference/configuration/).

## Conexión

Esta tarjeta muestra el estado, el **ID del sitio**, la versión del plugin y las horas de sincronización. Pulsa **Probar conexión** después de mover la web o de cambiar un firewall, un proxy o un certificado.

## Idioma

Elige **Español** o **English**. Solo cambia las páginas de este plugin, no el resto de wp-admin.

## Desconectar

**Desconectar** hace que la web deje de enviar datos al panel. También apaga el hardening y quita los bloqueos, así que la web pierde esa protección. El panel conserva la web y su historial, y puedes [reconectarla](../../get-started/reconnect/) más adelante.
