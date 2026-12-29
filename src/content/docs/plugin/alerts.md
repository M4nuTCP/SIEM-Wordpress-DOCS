---
title: "Alerts"
description: "See the alerts detected on this site and send again the ones that did not reach the panel."
---
This tab is the local copy of what the plugin has detected on this site. Use it when you are already in wp-admin, or when an alert has not reached the panel. Open it in **SIEM WordPress → Alerts**.

![Alerts tab of the plugin with three alerts](../../../assets/screens/en/plugin-alerts.webp)

The list shows the 50 most recent alerts of the 100 that the plugin keeps. Each one has a title, a short message, the time, and a label that says whether it arrived: **Sent to SIEM** or **Not Sent**.

## Read an alert

1. Click **View Details** to see the technical data, such as the address, the user or the file involved.
2. Look up the title in the [alert catalog](../../alerts/) to learn what it means and what to do.
3. Click **Mark as Viewed** when you have checked it.

**Mark as Viewed**, **Mark All as Viewed** and **Clear All** only change this local list. To assign an alert or mark it as resolved, use the [panel](../../panel/alerts/).

## Send an alert again

1. Click **Retry Send** on the alert, or **Retry All Failed** at the top. This second button sends up to 10 alerts each time you click it, and stops if several fail in a row.
2. If it fails again, read the text after **Error:** on that alert.
3. Follow [Alerts are not arriving](../../troubleshooting/alerts-not-arriving/).

The plugin also retries on its own every hour. Critical alerts get more attempts than the rest.

## Alerts you will not see here

- Events from an address on the whitelist, while **Suppress alerts for whitelisted IPs** is on. See [Mitigation](../mitigation/).
- Plugin and theme updates. They only appear in the panel.
