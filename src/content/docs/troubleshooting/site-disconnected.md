---
title: "The site is disconnected"
description: "Find out why the panel stopped hearing from a site and bring it back."
sidebar:
  order: 1
---

The plugin sends the panel a signal every six hours, called the heartbeat. If the panel hears nothing for 26 hours, it checks the site from outside. If the plugin does not answer either, it marks the site as inactive and creates an alert.

## Find the cause

1. Open the site in your browser. If it does not load, fix that first with your hosting.
2. In wp-admin, check in **Plugins** that SIEM WordPress is active.
3. Open **SIEM WordPress**. If you see the connection screen, the plugin has lost its connection: go to the last section.
4. In **Settings**, click **Test Connection**. If it fails, check the **Backend URL** and ask your hosting whether it blocks outgoing HTTPS connections.
5. In **Dashboard**, look at **Heartbeat / WP-Cron**. If there is a warning, follow [WP-Cron is not running](../wp-cron/).

If all that is correct, something may be stopping the panel from reaching the site. Allow the addresses that start with `/wp-json/siem-wordpress/v1/` in your firewall, CDN or security plugin.

## Bring it back

In **Domain Management**, click **Reactivate** in the red notice, or open the actions menu of the site and click **Reconnect**.

| Result | What to do |
|---|---|
| The domain is reactivated | Nothing else |
| **Reconnection pending** | Wait for the next heartbeat, up to six hours |
| **Manual reconnection required** | Pair the site again with the Site ID and the code that the panel shows |

[Reconnect a site](../../get-started/reconnect/) explains each case.

:::caution
A site that was disconnected on purpose, from the panel or from the plugin, has no hardening and no blocked addresses until you reconnect it.
:::

Alert type: `heartbeat_lost`.
