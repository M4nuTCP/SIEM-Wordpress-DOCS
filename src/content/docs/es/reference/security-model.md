---
title: Modelo de seguridad
description: Cómo confían entre sí el panel y el plugin, dónde se guardan los secretos y qué tienes que proteger tú.
---

Esto es lo que protege la conexión entre tu panel y tus webs, y lo que depende de ti.

## Cómo confían entre sí

Al vincular una web, recibe un **token** y un **secreto de firma** propios. El token va en cada llamada, en los dos sentidos. Los mensajes más delicados van además firmados con el secreto (HMAC-SHA256).

Los enlaces de vinculación duran 15 minutos y sirven una vez. Las claves en masa duran 24 horas como máximo. La base de datos solo guarda su hash SHA-256.

El [acceso a wp-admin](../../panel/wp-admin-access/) usa otro enlace, que dura 60 segundos, sirve una vez y necesita HTTPS. Cada web puede [desactivarlo](../configuration/#plugin-opciones).

## Dónde están los secretos

| Secreto | Lugar |
|---|---|
| Token y secreto de firma | Base de datos de la web y base de datos del backend |
| Códigos de emparejamiento | Base de datos del backend. Solo los leen los administradores de la organización |
| Contraseñas SMTP | Base de datos del backend. El panel puede escribirlas, pero nunca leerlas |
| Secretos del backend | Secretos de Supabase y Vault |

El backend tiene que usar los tokens y las contraseñas SMTP, así que no los guarda como hash.

## Organizaciones

Las reglas de acceso de la base de datos (RLS) limitan a cada persona a los datos de su organización. Si una cuenta tiene verificación en dos pasos, también la exige la base de datos, no solo el panel.

## Rotación de credenciales

Es opcional. Con una pareja de claves Ed25519, el backend cambia las credenciales de cada web activa **una vez**, sin desconectarla.

```bash
openssl genpkey -algorithm ed25519 -out rotation.pem
# SIEMWP_ROTATION_PRIVATE_KEY, en las Edge Functions
openssl pkey -in rotation.pem -outform DER | openssl base64 -A
# SIEMWP_ROTATION_PUBLIC_KEY, en cada web
openssl pkey -in rotation.pem -pubout -outform DER | tail -c 32 | openssl base64 -A
```

Pon primero la clave pública en las webs. Para volver a rotar una web:

```bash
curl -X POST "https://<project-ref>.supabase.co/functions/v1/rotate-site-credentials" \
  -H "x-cron-secret: <CRON_SECRET>" -H "Content-Type: application/json" \
  -d '{"site_id":"<Site ID>"}'
```

:::caution
Protege la clave service role de Supabase, los valores de `supabase/functions/.env`, `rotation.pem` y las copias de la base de datos. Quien los tenga puede enviar órdenes a todas tus webs.
:::

## Servicios externos

No hay telemetría. El plugin solo contacta con tu backend, con su propia web y con el DNS. Los rangos de Cloudflare vienen dentro del plugin y no se descargan.

| Servicio | Desde dónde | Para qué | Cómo quitarlo |
|---|---|---|---|
| Google Fonts | Navegador | Tipografía del panel y de los informes HTML | Edita `index.html` y la plantilla del informe |
| `ps.w.org`, `i0.wp.com` | Navegador | Iconos de plugins y temas | Edita el código |
| `s0.wp.com` | Navegador | Capturas de las webs | Desactivado por defecto |
| Google, DuckDuckGo | Backend | Icono de cada web; reciben su dominio | `SIEMWP_DISABLE_EXTERNAL_FAVICONS=1` |
| `api.wordpress.org` | Backend | Últimas versiones de plugins y temas | Sin ajuste |
| Resend | Backend | Correos de las cuentas del equipo y avisos de operación | Desactivado sin clave |

## Avisa de una vulnerabilidad

No abras una incidencia pública. En el repositorio de GitHub, ve a **Security > Report a vulnerability**. Las normas están en el `SECURITY.md` del [panel](https://github.com/M4nuTCP/SIEM-Wordpress-Core/blob/main/SECURITY.md) y del [plugin](https://github.com/M4nuTCP/SIEM-Wordpress-Plugin/blob/main/SECURITY.md).
