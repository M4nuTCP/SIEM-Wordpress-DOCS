---
title: "WP-Cron is not running"
description: "Fix the WP-Cron and heartbeat warnings of the plugin with a scheduled task on your server."
sidebar:
  order: 3
---

WP-Cron runs the scheduled tasks of WordPress. The plugin uses it to tell the panel, every six hours, that the site is alive. That signal is called the heartbeat. If it does not run, the panel can mark the site as disconnected after 26 hours.

## What the message means

You find it in **SIEM WordPress → Dashboard → Heartbeat / WP-Cron**.

| Message | Meaning |
|---|---|
| **External cron required** | WP-Cron is turned off in `wp-config.php` and nothing replaces it |
| **Heartbeat schedule missing** | The task has disappeared. Open any wp-admin page and the plugin creates it again |
| **Traffic fallback active** | WP-Cron is late, so the plugin sends the signal when somebody visits the site |
| **No recent heartbeat success** or **Heartbeat delayed** | The panel has not confirmed a signal in the last 12 hours |

## Set up a server cron

1. In the control panel of your hosting, look for "Cron jobs" or "Scheduled tasks".
2. Create a task that runs every five minutes with this command. Change the address to yours:

   ```txt
   */5 * * * * curl -fsS 'https://example.com/wp-cron.php?doing_wp_cron' >/dev/null
   ```

3. Add this line to `wp-config.php`, above "That's all, stop editing", so that visits do not run the tasks as well:

   ```php
   define('DISABLE_WP_CRON', true);
   ```

4. Wait until the next heartbeat, up to six hours. The message must change to **External cron confirmed**.

If your hosting has no scheduled tasks, ask them to create this one for you.

## If the message stays

- Open `https://example.com/wp-cron.php` on your own domain. A blank page is correct. An error means that something blocks that file.
- In **SIEM WordPress → Settings**, click **Test Connection**. If it fails, ask your hosting whether it blocks outgoing HTTPS connections.
