---
title: "Escáner detectado"
description: "Qué significa la alerta de escáner, qué herramientas son más graves y cuándo bloquearlas."
sidebar:
  order: 3
---

Un programa ha visitado tu web para buscar puntos débiles y ha dicho su propio nombre. La alerta se llama **Scanner Tool Detected**, seguido del tipo de herramienta.

## Cuándo salta

Cada visita lleva un texto que identifica al programa. El plugin lo compara con una lista de herramientas conocidas.

| Severidad | Herramientas |
|---|---|
| Baja | Scripts y clientes como curl, wget o Python, y rastreadores |
| Media | Herramientas que buscan carpetas ocultas o puertos abiertos |
| Alta | Escáneres de seguridad como WPScan, Nikto, Nessus o Burp |
| Crítica | Herramientas de ataque como sqlmap o Metasploit |

La severidad sube un nivel si la visita tiene otras señales sospechosas. Como mucho hay una alerta cada cinco minutos por IP y herramienta.

## Por qué importa

Un escaneo no hace daño por sí mismo, pero suele ir antes de un ataque. Un atacante cuidadoso esconde el nombre de la herramienta, así que no tener alertas no significa que nadie esté mirando.

## Qué hacer ahora

1. Pregunta a tu equipo y a tu alojamiento si han encargado un escaneo.
2. Si no, busca más alertas de la misma IP. Una [petición sospechosa](../suspicious-query/) o un [ataque de fuerza bruta](../brute-force/) lo hace más grave.
3. Pulsa **Bloquear IP** en la alerta si es alta o crítica, o si no para.
4. Instala las actualizaciones pendientes, porque es lo que buscan estas herramientas.

## Cuándo es una falsa alarma

Tu propia monitorización, una integración hecha con curl o Python, o una prueba de seguridad que has encargado. Los buscadores y los servicios de monitorización habituales no generan esta alerta.

Añade la IP de tus herramientas a la whitelist en el panel, en **Gestión de IPs**.

Tipo de alerta: `scanner_detected`. MITRE ATT&CK: [T1595](https://attack.mitre.org/techniques/T1595/), [T1046](https://attack.mitre.org/techniques/T1046/).
