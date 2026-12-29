---
title: Usuarios y roles
description: "Añade personas a tu equipo, acepta solicitudes y elige qué puede hacer cada una en el panel."
---
Cada persona del equipo entra con su propia cuenta y todas comparten las mismas webs. La primera cuenta que se registra en una instalación nueva es su administrador.

## Añadir a una persona

Solo los administradores ven **Ajustes** → **Usuarios**. Hay dos formas:

- **Tú creas la cuenta.** Pulsa **Añadir miembro** y escribe el nombre, el correo y una contraseña temporal. Dale tú la contraseña: el correo que recibe solo le pide que confirme su dirección. Podrá entrar cuando lo haga.
- **La persona pide unirse.** Se registra, elige **Unirse a un SIEM** y escribe el **SIEM ID** y la contraseña que aparecen en **Credenciales de acceso**. Después tú pulsas **Aceptar** o **Denegar** en **Solicitudes pendientes**.

## Roles

| | **Administrador** | **SIEM Manager** |
| --- | --- | --- |
| Webs, alertas, bloqueos e informes | Sí | Sí |
| Usuarios y cuentas de envío | Sí | No |
| Ajustes globales y whitelist global | Sí | Solo puede verlos |
| Entrar a wp-admin desde el panel | Sí | No |

Los miembros nuevos empiezan como **SIEM Manager**. Cámbialo en **Miembros del equipo**. Quien creó la organización aparece como **Fundador** y siempre es administrador. Cualquier administrador puede eliminar toda la organización, así que elígelos con cuidado.

## Quitar a una persona

Usa el botón del final de su fila y confirma con **Expulsar**. Su cuenta sigue existiendo, pero ya no ve tus webs. Después pulsa **Regenerar** en **Credenciales de acceso**, porque puede conocer la contraseña.

## El panel del operador

La dirección `/admin` es un panel aparte para quien lleva la instalación. Tiene su propio usuario y contraseña, que se ponen [durante la instalación](../../reference/configuration/), y siempre pide un código de una app de autenticación. Muestra el uso del servidor y todas las organizaciones y webs, publica avisos y fija la última versión del plugin.

:::caution
Cualquiera que pueda abrir tu panel puede registrarse y crear su propia organización. No verá tus webs. Si no quieres que ocurra, cierra los registros en Supabase cuando tu equipo ya tenga sus cuentas.
:::
