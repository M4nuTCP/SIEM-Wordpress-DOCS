---
title: "Alerts are not arriving"
description: "Check why an alert detected on the site does not appear in the panel or in your inbox."
sidebar:
  order: 2
---

Follow these steps when you expected an alert and it is not in the panel. First find out where it stopped: on the site, on the way or in the notification.

## 1. Did the plugin detect it?

Open **SIEM WordPress → Alerts** on the site.

- **The alert is there and says Sent to SIEM.** It reached the panel. Check the filters of the panel. If you are only missing the e-mail, check your [notifications](../../panel/notifications/).
- **The alert is there and says Not Sent.** Continue with step 2.
- **The alert is not there.** The address may be on the whitelist, whose events do not create alerts. Some alerts also wait to group events: brute force waits 60 seconds, and brute force and scanner alerts do not repeat for the same address for 5 minutes. Plugin and theme updates only show in the panel.

## 2. Can the site reach the panel?

1. Read the text after **Error:** on the alert.
2. In **Settings**, click **Test Connection**.
3. If it fails, check the **Backend URL**, and ask your hosting whether it blocks outgoing HTTPS connections.
4. If it says that calls are paused, wait 15 minutes. The plugin rests for that time after five failures in a row.

## 3. Send them again

1. Back in **Alerts**, click **Retry All Failed**. It sends up to 10 at a time, so repeat it if there are more.
2. If they fail again, look at **Heartbeat / WP-Cron** in the dashboard. The hourly retries need [WP-Cron](../wp-cron/).

When a critical alert cannot be sent, WordPress shows a red notice that begins with "SIEM WordPress Alert:". Treat that alert from the plugin while you fix the connection.
