---
title: Reglas de mitigación
description: "Decide cuándo bloquea el plugin una IP automáticamente, durante cuánto tiempo y en qué webs."
---
Las reglas de mitigación bloquean automáticamente una IP cuando repite una acción sospechosa. El plugin las aplica en la propia web, así que siguen funcionando aunque el panel no esté disponible.

![Reglas de mitigación en el panel general](../../../../assets/screens/es/rules.webp)

## Dónde están

- **Una web**: abre la web y ve a **Mitigación** → **Reglas**.
- **Varias webs**: abre **Panel general** → **Reglas**.

## Configurar las reglas

1. Empieza con la plantilla **Recomendado** y pulsa **Aplicar plantilla**.
2. Ajusta las reglas que necesites.
3. Guarda. En la página de una web el botón es **Guardar y enviar al plugin**; en el panel general es **Guardar cambios**. Nada cambia hasta que guardas.

| Ajuste | Significado |
| --- | --- |
| Umbral | Cuántas veces tiene que ocurrir antes del bloqueo. |
| Duración | Cuánto dura el bloqueo, desde 15 minutos hasta permanente. |
| **Severidad mínima** | Las alertas menos graves no cuentan. |

## Qué vigila cada regla

| Regla | Qué cuenta |
| --- | --- |
| **Ataques de Fuerza Bruta** | Intentos de login fallidos seguidos |
| **Inicio Exitoso tras Fuerza Bruta** | Un login correcto después de muchos fallos |
| **Subida de Archivos PHP** | Archivos PHP subidos a la web |
| **Consultas Sospechosas** | Peticiones que intentan atacar la web |
| **Escáner de Vulnerabilidades** | Herramientas que buscan puntos débiles |
| **Manipulación de Usuarios** | Cambios en los usuarios |
| **Uso del Editor de Archivos** | Uso del editor de archivos de WordPress |

Para repetir un bloqueo automático en tus otras webs, un administrador puede activar **Propagación Auto-Block** en **Configuración** → **Ajustes Globales** y elegir al menos dos webs.

:::caution
**Manipulación de Usuarios** y **Uso del Editor de Archivos** pueden bloquear a tu propio equipo. Añade sus direcciones a la [whitelist](../blocked-ips/) antes de activarlas.
:::
