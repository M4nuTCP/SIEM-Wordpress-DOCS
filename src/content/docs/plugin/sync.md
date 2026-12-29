---
title: "Synchronization"
description: "See what inventory the plugin sends to the panel, when it does it and who manages the updates."
---

Synchronization keeps the panel up to date with what is installed on the site, so that it can tell you what needs updating. It works on its own. Open **SIEM WordPress → Synchronization** to check it.

![Synchronization tab with the last and next synchronization, the updates managed from the panel and the inventory](../../../assets/screens/en/plugin-sync.webp)

## What the plugin sends

- Installed plugins and themes, with their versions and pending updates.
- The WordPress and PHP versions.
- The number of users and administrators.

It sends this after each plugin, theme or WordPress change, and once a day in any case. **Last sync** and **Next scheduled sync** give you the times.

## If the information looks old

1. Compare **Last sync** with today's date.
2. If it is more than a day old, check [WP-Cron](../../troubleshooting/wp-cron/), which runs the scheduled tasks.
3. Go to **Settings** and click **Test Connection**.

## Automatic updates

The panel can update the other plugins and themes of the site. It checks once a day. The card **Automatic updates managed from the panel** shows whether that is on, but the switches here are only for reading. To change them, open the site in the panel and go to its **System** tab.

These updates are separate from the automatic updates of WordPress. If you turn them off in the panel, the ones you turned on in WordPress keep running.

:::note
SIEM WordPress never updates itself. Download each new version from [GitHub](https://github.com/M4nuTCP/SIEM-Wordpress-Plugin/releases/latest) and [install it by hand](../../get-started/install-plugin/).
:::
