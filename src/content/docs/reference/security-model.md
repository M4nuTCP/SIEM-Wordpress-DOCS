---
title: Security model
description: How the panel and the plugin trust each other, where secrets are kept and what you must protect.
---

This is what protects the connection between your panel and your sites, and what depends on you.

## How they trust each other

When a site is paired, it receives a **token** and a **signing secret** of its own. The token goes with every call, in both directions. The most delicate messages are also signed with the secret (HMAC-SHA256).

Pairing links last 15 minutes and work once. Bulk keys last 24 hours at most. The database keeps only their SHA-256 hash.

[wp-admin access](../../panel/wp-admin-access/) uses another link, which lasts 60 seconds, works once and needs HTTPS. A site can [turn it off](../configuration/#plugin-options).

## Where secrets are

| Secret | Place |
|---|---|
| Token and signing secret | Database of the site, and database of the backend |
| Pairing codes | Database of the backend. Only administrators of the organization can read them |
| SMTP passwords | Database of the backend. The panel can write them but never read them |
| Backend secrets | Supabase secrets and Vault |

The backend has to use the tokens and the SMTP passwords, so it does not store them as hashes.

## Organizations

The access rules of the database (RLS) limit each person to the data of their organization. If an account has two-step verification, the database also demands it, not only the panel.

## Credential rotation

It is optional. With a pair of Ed25519 keys, the backend replaces the credentials of each active site **once**, without disconnecting it.

```bash
openssl genpkey -algorithm ed25519 -out rotation.pem
# SIEMWP_ROTATION_PRIVATE_KEY, in the Edge Functions
openssl pkey -in rotation.pem -outform DER | openssl base64 -A
# SIEMWP_ROTATION_PUBLIC_KEY, in each site
openssl pkey -in rotation.pem -pubout -outform DER | tail -c 32 | openssl base64 -A
```

Set the public key on the sites first. To rotate one site again:

```bash
curl -X POST "https://<project-ref>.supabase.co/functions/v1/rotate-site-credentials" \
  -H "x-cron-secret: <CRON_SECRET>" -H "Content-Type: application/json" \
  -d '{"site_id":"<Site ID>"}'
```

:::caution
Protect the service role key of Supabase, the values of `supabase/functions/.env`, `rotation.pem` and the copies of the database. Whoever has them can send orders to all your sites.
:::

## External services

There is no telemetry. The plugin contacts only your backend, its own site and the DNS. The ranges of Cloudflare come inside the plugin and are not downloaded.

| Service | Contacted from | What for | Turn it off |
|---|---|---|---|
| Google Fonts | Browser | Font of the panel and of HTML reports | Edit `index.html` and the report template |
| `ps.w.org`, `i0.wp.com` | Browser | Icons of plugins and themes | Edit the code |
| `s0.wp.com` | Browser | Screenshots of the sites | Off by default |
| Google, DuckDuckGo | Backend | Icon of each site; they receive its domain | `SIEMWP_DISABLE_EXTERNAL_FAVICONS=1` |
| `api.wordpress.org` | Backend | Latest versions of plugins and themes | No setting |
| Resend | Backend | E-mails for team accounts and operational notices | Off without a key |

## Report a vulnerability

Do not open a public issue. In the GitHub repository, go to **Security > Report a vulnerability**. The rules are in the `SECURITY.md` of the [panel](https://github.com/M4nuTCP/SIEM-Wordpress-Core/blob/main/SECURITY.md) and of the [plugin](https://github.com/M4nuTCP/SIEM-Wordpress-Plugin/blob/main/SECURITY.md).
