---
title: Arquitectura
description: Las partes de SIEM WordPress, cómo hablan entre ellas y cómo viajan una alerta y un bloqueo.
---

SIEM WordPress es un plugin en cada web, un backend en Supabase y un panel web. Cada web toma sus propias decisiones, así que sigue protegida aunque el backend se caiga.

```text
  Web WordPress                  Proyecto de Supabase            Navegador
+------------------+  alertas, +---------------------+         +---------+
| Plugin           |  informes | Edge Functions      | órdenes | Panel   |
|  detección       | --------> |        |            | <------ | (React) |
|  firewall local  | <-------- | Postgres con RLS    | ------> |         |
+------------------+  reglas,  | Vault, Storage,     |  datos  +---------+
                      bloqueos | tareas programadas  |
                               +---------------------+
```

| Parte | Qué hace |
|---|---|
| Plugin | Detecta eventos, aplica reglas, bloquea direcciones y aplica el hardening |
| Edge Functions | Reciben lo que envían los plugins, les mandan órdenes y ejecutan las acciones que piden más privilegios |
| Postgres | Lo guarda todo. Sus reglas de acceso (RLS) separan cada organización |
| Tareas programadas | Comprueban las webs que callan, envían informes y borran alertas antiguas |
| Panel | Página web estática. Lee la base de datos con los permisos de quien ha iniciado sesión |

## Cómo viaja una alerta

1. El plugin detecta el evento y lo envía al backend.
2. El backend comprueba las credenciales de la web, guarda la alerta y la agrupa con otras parecidas.
3. Si coincide con una regla de notificación, envía un correo por la cuenta SMTP de la organización.
4. Si el backend no responde, el plugin deja la alerta en una cola y lo reintenta, con esperas cada vez más largas.

## Cómo viaja un bloqueo

Un bloqueo manual empieza en el panel:

1. El panel pide al backend que bloquee la dirección.
2. El backend guarda el bloqueo y lo envía a la dirección REST del plugin.
3. El plugin lo aplica, y las visitas desde esa dirección reciben un 403.
4. El plugin lo confirma y el panel muestra el bloqueo como aplicado.

Un bloqueo automático empieza en la web: una [regla de mitigación](../../panel/mitigation-rules/) llega a su límite, el plugin bloquea la dirección al momento y después avisa al backend.

## Si falla la conexión

La web sigue aplicando su última copia de las reglas y los bloqueos. Tras cinco fallos seguidos, el plugin deja de llamar al backend durante 15 minutos.

El detalle técnico de cada llamada está en [plugin-contract.md](https://github.com/M4nuTCP/SIEM-Wordpress-Core/blob/main/docs/plugin-contract.md), y las credenciales se explican en el [modelo de seguridad](../security-model/).
