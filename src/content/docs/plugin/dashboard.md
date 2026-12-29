---
title: "Dashboard"
description: "Read the plugin dashboard: alert counts, delivery to the panel and the health of the connection."
---

The dashboard tells you two things at a glance: what has happened on this site, and whether the panel is receiving it. Open it in **SIEM WordPress → Dashboard**.

![Plugin dashboard with the alert counts by severity, the delivery status and the distribution of the last 24 hours](../../../assets/screens/en/plugin-dashboard.webp)

## What each block shows

| Block | What it tells you |
|---|---|
| **Security overview** | Alerts stored on this site: the total, the last 24 hours and the count for each severity |
| **Alert Delivery Status** | How many alerts reached the panel (**Sent to SIEM**) and how many did not (**Failed / Pending**) |
| **Alert Distribution (24h)** | Recent alerts by severity |
| **System Status** | Connection, last synchronization and scheduled tasks |

The plugin keeps the last 100 alerts of the site. The full history is in the [panel](../../panel/alerts/).

## Check that everything works

1. In **System Status**, look at **SIEM Connection** and **Last Sync**. The badge says **Operational** when the last synchronization went well, and **Needs review** when it did not.
2. Look at **Heartbeat / WP-Cron**. The heartbeat is a short signal that the plugin sends every six hours to say that the site is alive. **WP-Cron healthy** and **External cron confirmed** are good.
3. If you see another message there, open the **Setup guide** link next to it, or read [WP-Cron is not running](../../troubleshooting/wp-cron/).
4. If **Failed / Pending** is not zero, open the [Alerts](../alerts/) tab and send those alerts again.

If the connection itself is in doubt, go to **Settings** and click **Test Connection**.
