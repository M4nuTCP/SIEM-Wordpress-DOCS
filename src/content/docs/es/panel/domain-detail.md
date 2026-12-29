---
title: Página de un dominio
description: "Qué puedes ver y cambiar en la página de cada web: alertas, sistema, mitigación, hardening y ajustes."
---
Cada web tiene su propia página, con todo lo que el panel sabe de ella. Ábrela desde el menú de la izquierda o con **Ver dominio** en **Gestión de Dominios**. Solo se pueden abrir las webs activas.

![Página de shop.example con sus pestañas y sus alertas por severidad](../../../../assets/screens/es/domain-alerts.webp)

Arriba a la derecha, **Ir al Plugin** abre los ajustes del plugin en la web y **Entrar a wp-admin** [inicia sesión en WordPress](../wp-admin-access/).

## Las pestañas

| Pestaña | Para qué sirve |
| --- | --- |
| **Alertas** | [Las alertas](../alerts/) de esta web. |
| **Sistema** | Versión de WordPress, plugins, temas y sus cambios recientes. También muestra los problemas que ha encontrado el plugin, con una guía para resolverlos. |
| **Mitigación** | IPs bloqueadas, whitelist, [reglas de bloqueo automático](../mitigation-rules/) e historial. |
| **Hardening** | Protecciones que puedes activar, como ocultar la dirección de acceso o limitar los intentos de login. |
| **Resumen** | Cifras y gráficos de la web. |
| **Ajustes** | Nombre, cliente, contacto y logo, alertas silenciadas y acceso a wp-admin. |

## Activar protecciones

1. Abre **Hardening**.
2. Activa las opciones que quieras o parte de la plantilla **Recomendado**.
3. Pulsa **Guardar cambios**.
4. Visita la web e inicia sesión para comprobar que todo sigue funcionando.

[Hardening](../../plugin/hardening/) explica cada opción.

## Silenciar una alerta que ya conoces

Si una tarea normal provoca siempre la misma alerta, añade una regla en **Ajustes** → **Reglas de Silenciamiento**. Hazla lo más concreta posible, para que no oculte un ataque real.

:::note
Si la web está detrás de Cloudflare o de otro proxy, revisa **IP real del visitante** en **Mitigación** → **Reglas**. Si está mal, el panel puede bloquear al proxy en lugar de al atacante.
:::
