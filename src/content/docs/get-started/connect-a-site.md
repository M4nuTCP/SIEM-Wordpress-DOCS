---
title: Connect a site
description: Link a WordPress site to your panel, with a one-time link or with a Site ID and a pairing code.
---

Connecting a site links it to your organization, so that it can send alerts and receive your settings. [Install the plugin](../install-plugin/) and save its **Backend URL** before you start.

1. In the panel, open **Domain Management** and select **Add Domain**.
2. Write the **Full WordPress URL**, with `https://` and the subfolder if there is one. It must be the address that WordPress uses for itself. Select **Next**.
3. If you have templates, choose one or continue without it.
4. Connect the site in one of the two ways below. The panel detects it on its own and shows **Successfully linked!**

![First step of the assistant, with the WordPress URL and the backend address to copy](../../../assets/screens/en/add-domain.webp)

## Automatic connection

It needs three things: the site uses HTTPS, the plugin has your panel in **Panel origin (assisted connection)**, and you are signed in to that WordPress as an administrator in the same browser.

1. Select **Connect automatically**. WordPress opens with a card that shows your organization and the domain.
2. Write your WordPress password and select **Connect now**.

The link works once and lasts 15 minutes. If it expires, or after three wrong passwords, return to the panel and select **Generate again**.

## Manual connection

Use it if the site has no HTTPS or the automatic connection fails.

1. In the panel, copy the **Site ID** and the **Pair Code**. Only administrators of the organization can see the code.
2. In WordPress, open **SIEM WordPress** and paste both values in **Site ID** and **Pairing Code**.
3. If you want, add your own public IP address in **Whitelist IP** so that it is never blocked.
4. Select **Connect to SIEM WordPress**.

The panel must also be able to reach the site to send it blocks and settings. A site that only exists on your own computer can send alerts, but it receives nothing back.

If the site does not connect, see [Alerts do not arrive](../../troubleshooting/alerts-not-arriving/). If it was connected before, see [Reconnect a site](../reconnect/).
