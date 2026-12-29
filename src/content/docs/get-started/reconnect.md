---
title: Reconnect a site
description: Bring back a site that shows as inactive, replace lost credentials or move a site to another address.
---

The plugin reports to the panel every six hours. If the panel receives nothing for 26 hours, it checks the site itself and creates an alert if the plugin does not answer. A site shows as inactive when someone disconnected it or turned the plugin off.

## Try the button first

1. Check that the site opens and that the plugin is active in WordPress.
2. In **Domain Management**, open the actions menu of the site and select **Reconnect**.

| The panel says | What it means |
|---|---|
| **Domain reactivated** | The site is connected again |
| **Reconnection pending** | The panel is waiting for the next report of the plugin |
| **Manual reconnection required** | The plugin no longer has valid credentials: pair it again |

## Pair it again

Do this when the credentials no longer match, for example after restoring an old backup or reinstalling the plugin from zero.

1. Copy the **Site ID** and the **Pair Code** that the panel shows after **Reconnect**. Only administrators of the organization see the code.
2. In WordPress, open **SIEM WordPress**. If the plugin still says it is connected, go to **Settings** and select **Disconnect**.
3. Paste both values and select **Connect to SIEM WordPress**.

The site keeps its history, alerts and settings in the panel.

## Move the site

- **To another server, same address.** The credentials are in the WordPress database, so the site stays connected if you copy it whole.
- **To another address.** The panel does not let you change the URL of a connected site. In the old site, go to **Settings** and select **Disconnect**. Then [add the new address](../connect-a-site/) as a new domain. The old alerts stay with the old domain.

Adding or removing `www`, or changing from HTTP to HTTPS, does not count as another address.

If the alert comes back again and again, see [WP-Cron](../../troubleshooting/wp-cron/) and [Site disconnected](../../troubleshooting/site-disconnected/).
