---
title: "Mitigación"
description: "Bloquea y desbloquea IP desde wp-admin y consulta las reglas y la lista blanca que envía el panel."
---

En esta pestaña el plugin frena a los visitantes que no quieres. Una IP bloqueada recibe un error 403 de la web hasta que el bloqueo caduca o lo quitas. Ábrela en **SIEM WordPress → Mitigation**.

![Pestaña de IPs bloqueadas con el formulario de bloqueo manual y la lista de direcciones con motivo, caducidad y origen](../../../../assets/screens/es/plugin-blocked.webp)

## Bloquear una dirección

1. Abre **IPs bloqueadas**.
2. Escribe una IP, o un rango como `192.0.2.0/24` para bloquear una red entera.
3. Escribe un motivo, para recordar después por qué lo hiciste.
4. Elige cuánto dura, desde 15 minutos hasta **Permanente**.
5. Pulsa **Bloquear IP**.

:::caution
No bloquees tu propia dirección ni la de tu proxy o CDN. Si usas un servicio como Cloudflare, bloquear una de sus direcciones puede dejar fuera a todos tus visitantes.
:::

## Desbloquear una dirección

Pulsa **Desbloquear** en su fila, o marca varias y pulsa **Desbloquear seleccionadas**. Si la dirección también está dentro de un rango bloqueado, quita además el rango.

## Las otras pestañas

| Pestaña | Qué puedes hacer |
|---|---|
| **Resumen** | Ver los totales y, en **Detección de la IP**, la dirección que el plugin ve de ti. Si no es la tuya, lee [Compatibilidad](../compatibility/#cloudflare-y-otros-proxies) |
| **Lista blanca** | Ver las direcciones que nunca se bloquean. Se añaden y se quitan en el [panel](../../panel/blocked-ips/). Aquí solo eliges si lo que hacen genera alertas |
| **Reglas de mitigación** | Ver las reglas que bloquean automáticamente. Se cambian en el [panel](../../panel/mitigation-rules/) y llegan solas a la web |

La columna **Origen** dice quién creó cada bloqueo: **Auto** es una regla, **Manual** es una persona desde wp-admin y **SIEM** es el panel.
