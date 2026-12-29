---
title: "Compatibility"
description: "What the plugin needs to run and how it behaves with Cloudflare, caches and other security plugins."
---

Check this page before you install the plugin, or when something on the site behaves oddly after a change.

## Requirements

| What | Needed |
|---|---|
| WordPress | 6.2 or newer. On older versions the plugin stays inactive |
| PHP | 7.4 or newer |
| Installation | A single site. Multisite is not supported and activation is blocked |
| Connections | The site must reach the panel's server over HTTPS, and that server must reach `/wp-json/siem-wordpress/v1/` on the site |

## Cloudflare and other proxies

The plugin detects Cloudflare on its own after about a day of normal traffic. To check it, open **Mitigation → Overview** and look at **IP the plugin sees for you**. It has to be your own address.

If it is not, open the site in the panel, go to **Mitigation** and choose **Always Cloudflare**, or add your proxy under **Own proxies**.

## Other plugins

| Type | What to do |
|---|---|
| Page cache | Empty it after changing hardening options. A page served straight from the cache may also reach a blocked visitor |
| Wordfence, Solid Security, Sucuri and similar | Use one plugin to limit login attempts and only one firewall. If they block the REST API, allow `/wp-json/siem-wordpress/v1/` |
| WPS Hide Login | Do not use it together with **Rename Login URL** |
| Jetpack, ManageWP, MainWP | Leave **Disable XML-RPC** off |
| WooCommerce | Test the checkout after turning on **Restrict REST API** |
| Backups and staging copies | A copy carries the connection of the original. Disconnect it and connect it as a new site |

## Scheduled tasks

The plugin depends on WP-Cron, the task scheduler of WordPress. If your hosting has it turned off, [set up a server cron](../../troubleshooting/wp-cron/).
