---
title: "Troubleshooting"
description: "Find your problem by the message you see in WordPress or in the panel."
sidebar:
  order: 0
---

Look for the message or the symptom you have and open its page.

| What you see | Page |
|---|---|
| The panel marks the site as inactive or disconnected | [The site is disconnected](./site-disconnected/) |
| The site is connected but its alerts are missing | [Alerts are not arriving](./alerts-not-arriving/) |
| **External cron required**, **Heartbeat delayed** or another message about WP-Cron | [WP-Cron is not running](./wp-cron/) |
| "the firewall is using the WordPress database as a fallback" | [The plugin is using the database](./database-fallback/) |
| "could not write files inside it" | [The plugin cannot write in its folder](./folder-not-writable/) |
| "could not create the secure firewall storage directory" | [The plugin cannot create its folder](./cannot-create-folder/) |

If your problem is not here, check [Compatibility](../plugin/compatibility/). You can also open an issue on GitHub, for the [plugin](https://github.com/M4nuTCP/SIEM-Wordpress-Plugin/issues) or for the [panel](https://github.com/M4nuTCP/SIEM-Wordpress-Core/issues). Include the versions of WordPress and PHP and the exact message. Never include codes, keys or customer data.
