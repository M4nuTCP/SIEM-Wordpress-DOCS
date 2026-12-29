---
title: Configuración
description: Todas las variables, secretos, constantes y opciones del panel, el backend y el plugin, con su valor por defecto.
---

Usa estas tablas para buscar un ajuste. Para instalar desde cero, sigue mejor [Instalar el panel](../../get-started/install-panel/).

## Panel

Van en `.env`, en la raíz del repositorio de Core. Se leen al ejecutar `npm run build`: después de un cambio, vuelve a construir y subir el panel. Acaban en los archivos públicos del panel, así que nunca pongas aquí un secreto.

| Variable | Por defecto | Efecto |
|---|---|---|
| `VITE_SUPABASE_URL` | Entorno local | Dirección del proyecto de Supabase |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Ninguno | Clave publicable. También se acepta `VITE_SUPABASE_ANON_KEY` |
| `VITE_WORDPRESS_PLUGIN_URL` | Versiones de GitHub | Página desde la que se descarga el plugin |
| `VITE_SITE_PREVIEWS` | Desactivado | `true` muestra una captura de cada web y envía su dominio a un servicio externo |
| `VITE_ENABLE_GOOGLE_LOGIN` | Desactivado | `true` muestra el botón para entrar con Google. El proveedor tiene que estar activo en Supabase |

## Edge Functions

Van en `supabase/functions/.env`. Envíalas con `npx supabase secrets set --env-file supabase/functions/.env`. Supabase añade sus propias variables.

| Variable | Por defecto | Efecto |
|---|---|---|
| `APP_URL` | `http://localhost:8080` | Dirección del panel, para los enlaces de los correos |
| `CRON_SECRET` | Ninguno | Permite que las tareas programadas llamen a las funciones |
| `PUSH_MITIGATION_INTERNAL_SECRET` | Ninguno | Permite que las funciones envíen reglas y bloqueos a las webs |
| `ADMIN_PANEL_TOKEN` | Ninguno | Firma las sesiones de `/admin`. Si lo cambias, se cierran todas |
| `SIEMWP_ADMIN_USERNAME` | Ninguno | Usuario de `/admin` |
| `SIEMWP_ADMIN_PASSWORD` | Ninguno | Contraseña de `/admin` |
| `SUPABASE_PUBLISHABLE_KEY` | Ninguno | Segunda clave que acepta el receptor de alertas, además de la clave anon de Supabase |
| `SIEMWP_ROTATION_PRIVATE_KEY` | Ninguno | Firma la [rotación de credenciales](../security-model/#rotación-de-credenciales). Sin ella no se rota nada |
| `RESEND_API_KEY` | Ninguno | Envía por Resend los correos de las cuentas del equipo y los avisos de operación. Sin ella, las cuentas del equipo se confirman por el servidor de correo de Supabase y no hay avisos de operación |
| `MAIL_FROM` | Remitente de pruebas de Resend | Remitente de esos correos |
| `ADMIN_NOTIFY_EMAIL` | Desactivado | Buzón para los avisos de operación. Necesita `RESEND_API_KEY` |
| `ALERT_RETENTION_DAYS` | `365` | Días que se guardan las alertas |
| `HEARTBEAT_TIMEOUT_HOURS` | `26` | Horas de silencio antes de comprobar una web, de 8 a 168 |
| `SIEMWP_DISABLE_EXTERNAL_FAVICONS` | Desactivado | `1` lee el icono de cada web solo de la propia web |
| `ALLOW_INSECURE_WP_HTTP_FALLBACK` | `false` | `true` permite usar HTTP sin cifrar con las webs. Solo para desarrollo local |

Los informes y las notificaciones de alertas no usan estos ajustes: salen por la cuenta SMTP de cada organización.

## Vault

La base de datos lee estos secretos para llamar a las funciones. Créalos con `vault.create_secret('<valor>', '<nombre>')` en el editor SQL. Hasta que existen, las tareas programadas no hacen nada.

| Nombre | Valor |
|---|---|
| `siemwp_functions_url` | `https://<project-ref>.supabase.co/functions/v1` |
| `siemwp_cron_secret` | El mismo valor que `CRON_SECRET` |
| `siemwp_anon_key` | Clave publicable del proyecto |

## Tareas programadas

Las crean las migraciones. Las horas son UTC.

| Tarea | Cuándo | Qué hace |
|---|---|---|
| `siemwp-check-heartbeat-timeouts` | Cada 5 minutos | Comprueba las webs que han dejado de informar |
| `siemwp-schedule-reports` | Cada 15 minutos | Envía los informes que tocan |
| `rotate-site-credentials` | Cada 30 minutos | Rota las credenciales pendientes, si hay clave |
| `siemwp-auto-update-check` | 02:10 cada día | Actualiza plugins y temas de las webs con las actualizaciones automáticas activadas, hasta 50 webs |
| `siemwp-cleanup-old-alerts` | 03:20 cada día | Borra las alertas que pasan de su plazo |
| `cleanup-cron-run-details` | 03:40 cada día | Borra el registro antiguo de las tareas |

## Plugin: constantes

Van en `wp-config.php`, por encima de la línea que dice que dejes de editar. Una constante tiene prioridad sobre la opción que sirve para lo mismo.

| Constante | Por defecto | Efecto |
|---|---|---|
| `SIEMWP_BASE_URL` | Ninguno | Dirección del backend. Sin ella, el plugin no contacta con nadie |
| `SIEMWP_ROTATION_PUBLIC_KEY` | Ninguno | Clave pública que comprueba la rotación de credenciales |
| `SIEMWP_PANEL_ORIGINS` | Ninguno | Paneles que pueden iniciar una conexión asistida, separados por comas. Se suman al de los ajustes |
| `SIEMWP_BREAKER_THRESHOLD` | `5` | Fallos seguidos antes de que el plugin pause sus llamadas |
| `SIEMWP_BREAKER_COOLDOWN` | `900` | Segundos que dura la pausa |
| `SIEMWP_RETRY_MAX_ATTEMPTS` | `10` | Intentos de envío de cada alerta en cola |
| `SIEMWP_RETRY_QUEUE_MAX` | `50` | Alertas que caben en la cola |
| `SIEMWP_WP_CRON_DOC_URL` | Esta documentación | Página de ayuda que enlaza el aviso de WP-Cron |
| `SIEMWP_UNINSTALL_FULL_PURGE` | `false` | `true` borra también los datos de vinculación guardados al desinstalar |

## Plugin: opciones

Las tres primeras tienen un campo en la tarjeta **Backend** de **Configuración**. Cambia las demás con WP-CLI, por ejemplo `wp option update siemwp_delegated_login_enabled 0`.

| Opción | Por defecto | Efecto |
|---|---|---|
| `siemwp_base_url` | Vacía | Lo mismo que `SIEMWP_BASE_URL` |
| `siemwp_rotation_public_key` | Vacía | Lo mismo que `SIEMWP_ROTATION_PUBLIC_KEY` |
| `siemwp_panel_origin` | Vacía | Un panel que puede iniciar una conexión asistida |
| `siemwp_delegated_login_enabled` | `1` | `0` desactiva el [acceso a wp-admin](../../panel/wp-admin-access/) desde el panel |
| `siemwp_trusted_proxies` | Vacía | Direcciones o redes de tus proxies, en los que se confía cuando dicen que una visita usó HTTPS |
| `siemwp_https_proxy_shim` | `1` | `0` evita que el plugin marque esas visitas como HTTPS en WordPress |
| `siemwp_uninstall_full_purge` | `0` | `1` borra también los datos de vinculación guardados al desinstalar |

## Nginx

Nginx no hace caso de `.htaccess`. Añade estas reglas al bloque `server` y recárgalo, para que nadie pueda descargar los datos del plugin. Cambia las rutas si tus carpetas no son las habituales.

```nginx
location ^~ /wp-content/uploads/siem-wordpress-data/ { deny all; }
location ^~ /wp-content/uploads/siem-wordpress-firewall/ { deny all; }
location ^~ /wp-content/uploads/siem-wordpress-logs/ { deny all; }
location ^~ /wp-content/siem-wordpress-data/ { deny all; }
location ^~ /wp-content/siem-wordpress-firewall/ { deny all; }
location ^~ /wp-content/siem-wordpress-logs/ { deny all; }
```
