---
title: Architecture
description: The parts of SIEM WordPress, how they talk to each other and how an alert and a block travel.
---

SIEM WordPress is a plugin on each site, a backend on Supabase and a web panel. Each site makes its own decisions, so it stays protected when the backend is down.

```text
  WordPress site                 Supabase project                Browser
+------------------+  alerts,  +---------------------+         +---------+
| Plugin           |  reports  | Edge Functions      | orders  | Panel   |
|  detection       | --------> |        |            | <------ | (React) |
|  local firewall  | <-------- | Postgres with RLS   | ------> |         |
+------------------+  rules,   | Vault, Storage,     |  data   +---------+
                      blocks   | scheduled jobs      |
                               +---------------------+
```

| Part | What it does |
|---|---|
| Plugin | Detects events, applies rules, blocks addresses and applies the hardening |
| Edge Functions | Receive from the plugins, send orders to them, and run actions that need more privileges |
| Postgres | Stores everything. Its access rules (RLS) keep each organization apart |
| Scheduled jobs | Check silent sites, send reports and delete old alerts |
| Panel | Static web page. It reads the database with the permissions of the person signed in |

## How an alert travels

1. The plugin detects the event and sends it to the backend.
2. The backend checks the credentials of the site, stores the alert and groups it with others like it.
3. If a notification rule matches, it sends an e-mail through the SMTP account of the organization.
4. If the backend does not answer, the plugin keeps the alert in a queue and tries again, with longer waits each time.

## How a block travels

A manual block starts in the panel:

1. The panel asks the backend to block the address.
2. The backend stores the block and sends it to the REST address of the plugin.
3. The plugin applies it, and visits from that address receive a 403.
4. The plugin confirms, and the panel shows the block as applied.

An automatic block starts on the site: a [mitigation rule](../../panel/mitigation-rules/) reaches its limit, the plugin blocks the address at once and then tells the backend.

## If a connection fails

The site keeps applying its last copy of the rules and blocks. After five failures in a row, the plugin stops calling the backend for 15 minutes.

The technical detail of each call is in [plugin-contract.md](https://github.com/M4nuTCP/SIEM-Wordpress-Core/blob/main/docs/plugin-contract.md), and the credentials are explained in the [security model](../security-model/).
