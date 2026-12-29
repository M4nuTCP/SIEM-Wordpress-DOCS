---
title: "Petición sospechosa"
description: "Qué significa la alerta de petición sospechosa, qué gravedad tiene cada tipo y cómo responder."
sidebar:
  order: 2
---

Un visitante ha enviado a tu web una petición escrita como un ataque. La alerta se llama **Suspicious Query Detected**, seguido del tipo de ataque.

## Cuándo salta

El plugin mira la dirección de la página, algunos campos habituales de formularios y los datos del navegador, y busca patrones de ataque conocidos.

| Severidad | Tipo |
|---|---|
| Baja | Un marcador de plantilla como `${name}`, a menudo inofensivo |
| Media | Inyección de scripts (XSS). Alta si se repite en la petición |
| Alta | Acceso a archivos privados, XXE e inyección LDAP |
| Crítica | Inyección SQL, ejecución de código o cinco ataques o más en 30 segundos |

## Por qué importa

La alerta dice que alguien lo ha intentado, no que haya funcionado. El plugin no bloquea esa petición por sí solo, así que el peligro depende de si algún plugin o tema de la web está sin actualizar.

## Qué hacer ahora

1. Abre la alerta en el panel y mira qué página y qué campo atacaron.
2. Actualiza WordPress, los plugins y los temas. Empieza por el que usa esa página.
3. Pulsa **Bloquear IP** si la dirección sigue intentándolo.
4. Si la alerta es crítica, comprueba que no haya usuarios, plugins ni archivos nuevos de esa misma hora.
5. Si los ataques se repiten, crea una [regla de mitigación](../../panel/mitigation-rules/) que bloquee la IP sola.

## Cuándo es una falsa alarma

- Una búsqueda en tu web que contiene código o símbolos.
- Alguien de tu equipo que escribe HTML en un formulario.

Si es siempre la misma IP de confianza, añádela a la whitelist en el panel, en **Gestión de IPs**.

Tipo de alerta: `suspicious_query`. MITRE ATT&CK: [T1190](https://attack.mitre.org/techniques/T1190/).
