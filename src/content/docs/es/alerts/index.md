---
title: "Catálogo de alertas"
description: "Todas las alertas que crea SIEM WordPress, qué significan y qué severidad suelen tener."
sidebar:
  order: 0
---

Busca aquí la alerta que has recibido y abre su página para saber qué hacer. Los títulos de las alertas salen en inglés.

Empieza por las críticas y las altas. Las de severidad **Info** son un registro del trabajo normal: solo tienes que mirarlas si nadie de tu equipo hizo el cambio.

| Alerta | Qué significa | Severidad habitual |
|---|---|---|
| [Ataque de fuerza bruta](./brute-force/) | Alguien está probando contraseñas | De baja a crítica |
| [Petición sospechosa](./suspicious-query/) | Una petición tiene pinta de ataque | De baja a crítica |
| [Escáner detectado](./scanner-detected/) | Una herramienta busca puntos débiles | De baja a crítica |
| [Protección automática](./automatic-protection/) | El plugin ha empezado a frenar un escaneo repetido | Alta |
| [Subida de PHP sospechoso](./php-upload/) | Alguien ha subido un archivo peligroso | Crítica |
| [Editor de archivos](./file-editor/) | Alguien ha editado código desde wp-admin | De baja a crítica |
| [Cambios de usuarios](./user-changes/) | Una cuenta se ha creado, borrado o ha cambiado de rol | Info o alta |
| [Cambios de permisos](./permission-changes/) | Un rol o un usuario puede hacer más cosas, o menos | De media a crítica |
| [Cambios de plugins](./plugin-changes/) | Un plugin se ha instalado, activado, desactivado o borrado | De info a alta |
| [Cambios de temas](./theme-changes/) | Un tema se ha instalado, activado o borrado | De baja a alta |
| [Actualizaciones de WordPress](./core-updates/) | WordPress ha cambiado de versión | Info o alta |
| [Actualizaciones de plugins y temas](./component-updates/) | Un componente se ha actualizado | Info |
| [La web no responde al panel](../troubleshooting/site-disconnected/) | El panel ha dejado de recibir señales de la web | Media o alta |

## Lo que es igual en todas

- El panel muestra la web, la IP o el usuario implicado y la hora. En [Alertas](../panel/alerts/) se explica cómo asignarlas y cerrarlas.
- El panel también tiene esta lista, con más detalle técnico, en **Catálogo**.
- Las IP de la lista blanca no generan alertas, salvo que cambies esa opción.
