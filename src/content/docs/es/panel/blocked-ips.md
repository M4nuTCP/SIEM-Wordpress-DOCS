---
title: Gestión de IPs
description: "Bloquea una IP a mano, desbloquéala, guarda direcciones de confianza en la whitelist y revisa quién te ataca."
---
**Gestión de IPs** muestra las direcciones bloqueadas en tus webs y te permite bloquear o permitir otras. Un visitante bloqueado recibe un error 403; al desbloquear la dirección recupera el acceso.

![Tabla de IPs bloqueadas con la razón, la web, la duración y el botón para desbloquear](../../../../assets/screens/es/blocked-ips.webp)

## Bloquear una IP

1. En **IPs Bloqueadas**, pulsa **Bloquear nueva IP**.
2. Escribe la dirección. También puedes poner un rango, como `203.0.113.0/24`.
3. Elige las webs, la duración y, si quieres, una razón.
4. Pulsa **Bloquear IP**.

**Aplicación pendiente** pasa a **Aplicado en WordPress** cuando la web confirma el bloqueo.

Si el panel avisa de que la dirección es de Cloudflare, cancela. Bloquearla podría dejar fuera a muchos visitantes normales.

## Desbloquear una IP

Pulsa **Desbloquear IP** y elige si quieres hacerlo en una web o en todas. Si no recupera el acceso, busca un rango que también incluya esa dirección.

## Whitelist

Las direcciones de la whitelist no se bloquean. Añade las direcciones fijas de tu oficina o de tu equipo.

- **Todas las webs**: **Whitelist** → **Añadir IP**. Solo pueden hacerlo los administradores, una dirección cada vez.
- **Una web**: la página de la web → **Mitigación** → **Whitelist**. Si la dirección estaba bloqueada ahí, se desbloquea.

## Reputación global

**Reputación Global** muestra las IPs que aparecen en tus alertas, a cuántas de tus webs han llegado y qué han intentado. Abre una para ver su historial antes de decidir si la bloqueas. Usa solo tus alertas, no listas externas.

Si la pestaña sigue vacía, pregunta a quien instaló el panel: la tarea que la rellena es [opcional](../../reference/configuration/).

:::note
Una IP bloqueada puede seguir viendo las páginas que una caché o un CDN sirven sin ejecutar WordPress.
:::
