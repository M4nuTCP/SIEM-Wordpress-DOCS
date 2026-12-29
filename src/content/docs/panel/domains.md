---
title: Domains
description: "Add, filter, reconnect, disconnect and delete the sites that you watch from the panel."
---
**Domain Management** lists every site connected to the panel, with its status and the last time it answered. It is the first page you see after signing in.

![List of sites as cards, each with its status and a button to open wp-admin](../../../assets/screens/en/domains.webp)

## Add sites

Choose **Add Domain** for one site or **Bulk add** for many. The steps are in [Connect a site](../../get-started/connect-a-site/) and [Connect several sites](../../get-started/bulk-connect/).

## What the status means

| Status | Meaning |
| --- | --- |
| **Active** | The site is connected. |
| **Pending** | It was added but the plugin is not connected yet. |
| **Inactive** | It was disconnected. It sends nothing. |

An active site also shows its heartbeat, a signal that the plugin sends every six hours. **Warning** or **Critical** means that the signal is late. See [The site shows as disconnected](../../troubleshooting/site-disconnected/).

**Health warnings** appears when the plugin has found a problem on the site. Open the site to read it.

## Actions for a site

| Action | What happens |
| --- | --- |
| **View domain** | Opens [the page of the site](../domain-detail/). |
| **Reconnect** | [Links the plugin again](../../get-started/reconnect/). |
| **Disconnect** | The site stops sending data. Its history stays in the panel. |
| **Delete** | The site leaves the panel. Its alerts are kept for two days, in case you add it again. |

:::caution
When you disconnect a site, the plugin also turns off its hardening options and removes its blocks. The site is left without that protection until you connect it again.
:::
