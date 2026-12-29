---
title: Configuration
description: Every variable, secret, constant and option of the panel, the backend and the plugin, with its default.
---

Use these tables to look up a setting. To install from zero, follow [Install the panel](../../get-started/install-panel/) instead.

## Panel

They go in `.env`, at the root of the Core repository. They are read when you run `npm run build`: after a change, build and upload the panel again. They end up in the public files of the panel, so never put a secret here.

| Variable | Default | Effect |
|---|---|---|
| `VITE_SUPABASE_URL` | Local stack | Address of the Supabase project |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | None | Publishable key. `VITE_SUPABASE_ANON_KEY` is accepted too |
| `VITE_WORDPRESS_PLUGIN_URL` | GitHub releases | Page where the plugin is downloaded |
| `VITE_SITE_PREVIEWS` | Off | `true` shows a screenshot of each site and sends its domain to an external service |
| `VITE_ENABLE_GOOGLE_LOGIN` | Off | `true` shows the button to sign in with Google. The provider must be on in Supabase |

## Edge Functions

They go in `supabase/functions/.env`. Send them with `npx supabase secrets set --env-file supabase/functions/.env`. Supabase adds its own variables.

| Variable | Default | Effect |
|---|---|---|
| `APP_URL` | `http://localhost:8080` | Address of the panel, for the links in e-mails |
| `CRON_SECRET` | None | Lets the scheduled jobs call the functions |
| `PUSH_MITIGATION_INTERNAL_SECRET` | None | Lets the functions send rules and blocks to the sites |
| `ADMIN_PANEL_TOKEN` | None | Signs the sessions of `/admin`. Changing it closes them all |
| `SIEMWP_ADMIN_USERNAME` | None | User name for `/admin` |
| `SIEMWP_ADMIN_PASSWORD` | None | Password for `/admin` |
| `SUPABASE_PUBLISHABLE_KEY` | None | A second key accepted by the alert receiver, besides the anon key of Supabase |
| `SIEMWP_ROTATION_PRIVATE_KEY` | None | Signs [credential rotation](../security-model/#credential-rotation). Without it, nothing rotates |
| `RESEND_API_KEY` | None | Sends the e-mails for team accounts and operational notices through Resend. Without it, team accounts are confirmed through the mail server of Supabase, and there are no operational notices |
| `MAIL_FROM` | Resend test sender | Sender of those e-mails |
| `ADMIN_NOTIFY_EMAIL` | Off | Mailbox for operational notices. It needs `RESEND_API_KEY` |
| `ALERT_RETENTION_DAYS` | `365` | Days that alerts are kept |
| `HEARTBEAT_TIMEOUT_HOURS` | `26` | Hours of silence before a site is checked, from 8 to 168 |
| `SIEMWP_DISABLE_EXTERNAL_FAVICONS` | Off | `1` reads the icon of each site only from the site itself |
| `ALLOW_INSECURE_WP_HTTP_FALLBACK` | `false` | `true` allows plain HTTP to the sites. Only for local development |

Reports and alert notifications do not use these settings: they go through the SMTP account of each organization.

## Vault

The database reads these secrets to call the functions. Create them with `vault.create_secret('<value>', '<name>')` in the SQL editor. Until they exist, the scheduled jobs do nothing.

| Name | Value |
|---|---|
| `siemwp_functions_url` | `https://<project-ref>.supabase.co/functions/v1` |
| `siemwp_cron_secret` | The same value as `CRON_SECRET` |
| `siemwp_anon_key` | Publishable key of the project |

## Scheduled jobs

The migrations create them. Times are in UTC.

| Job | When | What it does |
|---|---|---|
| `siemwp-check-heartbeat-timeouts` | Every 5 minutes | Checks the sites that stopped reporting |
| `siemwp-schedule-reports` | Every 15 minutes | Sends the reports that are due |
| `rotate-site-credentials` | Every 30 minutes | Rotates pending credentials, if there is a key |
| `siemwp-auto-update-check` | 02:10 every day | Updates plugins and themes of the sites with automatic updates on, up to 50 sites |
| `siemwp-cleanup-old-alerts` | 03:20 every day | Deletes alerts past their retention |
| `cleanup-cron-run-details` | 03:40 every day | Deletes the old log of the jobs |

## Plugin: constants

They go in `wp-config.php`, above the line that says to stop editing. A constant takes priority over the option with the same purpose.

| Constant | Default | Effect |
|---|---|---|
| `SIEMWP_BASE_URL` | None | Address of the backend. Without it, the plugin contacts nobody |
| `SIEMWP_ROTATION_PUBLIC_KEY` | None | Public key that checks credential rotation |
| `SIEMWP_PANEL_ORIGINS` | None | Panels allowed to start an assisted connection, separated by commas. It adds to the one in the settings |
| `SIEMWP_BREAKER_THRESHOLD` | `5` | Failures in a row before the plugin pauses its calls |
| `SIEMWP_BREAKER_COOLDOWN` | `900` | Seconds that the pause lasts |
| `SIEMWP_RETRY_MAX_ATTEMPTS` | `10` | Attempts to send each queued alert |
| `SIEMWP_RETRY_QUEUE_MAX` | `50` | Alerts that fit in the queue |
| `SIEMWP_WP_CRON_DOC_URL` | This documentation | Help page linked from the WP-Cron notice |
| `SIEMWP_UNINSTALL_FULL_PURGE` | `false` | `true` also deletes the saved pairing data on uninstall |

## Plugin: options

The first three have a field in **SIEM WordPress > Settings > Backend**. Change the others with WP-CLI, for example `wp option update siemwp_delegated_login_enabled 0`.

| Option | Default | Effect |
|---|---|---|
| `siemwp_base_url` | Empty | Same as `SIEMWP_BASE_URL` |
| `siemwp_rotation_public_key` | Empty | Same as `SIEMWP_ROTATION_PUBLIC_KEY` |
| `siemwp_panel_origin` | Empty | One panel allowed to start an assisted connection |
| `siemwp_delegated_login_enabled` | `1` | `0` turns off [wp-admin access](../../panel/wp-admin-access/) from the panel |
| `siemwp_trusted_proxies` | Empty | Addresses or networks of your proxies, trusted to say that a visit used HTTPS |
| `siemwp_https_proxy_shim` | `1` | `0` stops the plugin from marking those visits as HTTPS in WordPress |
| `siemwp_uninstall_full_purge` | `0` | `1` also deletes the saved pairing data on uninstall |

## Nginx

Nginx ignores `.htaccess`. Add these rules to the `server` block and reload it, so that nobody can download the data of the plugin. Change the paths if your folders are not the usual ones.

```nginx
location ^~ /wp-content/uploads/siem-wordpress-data/ { deny all; }
location ^~ /wp-content/uploads/siem-wordpress-firewall/ { deny all; }
location ^~ /wp-content/uploads/siem-wordpress-logs/ { deny all; }
location ^~ /wp-content/siem-wordpress-data/ { deny all; }
location ^~ /wp-content/siem-wordpress-firewall/ { deny all; }
location ^~ /wp-content/siem-wordpress-logs/ { deny all; }
```
