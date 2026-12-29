---
title: "Mitigation"
description: "Block and unblock IP addresses from wp-admin and check the rules and whitelist sent by the panel."
---

Mitigation is where the plugin stops visitors you do not want. A blocked address gets a 403 error from the site until the block ends or you remove it. Open it in **SIEM WordPress → Mitigation**.

![Blocked IPs tab with the manual blocking form and the list of blocked addresses with reason, expiry and source](../../../assets/screens/en/plugin-blocked.webp)

## Block an address

1. Open **Blocked IPs**.
2. Type an IP address, or a range such as `192.0.2.0/24` to block a whole network.
3. Write a reason, so you remember later why you did it.
4. Choose how long it lasts, from 15 minutes to **Permanent**.
5. Click **Block IP**.

:::caution
Do not block your own address or the address of your proxy or CDN. If you use a service such as Cloudflare, blocking one of its addresses can shut out all your visitors.
:::

## Unblock an address

Click **Unblock** on its row, or select several and click **Unblock Selected**. If the address is also inside a blocked range, remove the range too.

## The other tabs

| Tab | What you can do |
|---|---|
| **Overview** | See the totals and, under **IP detection**, the address that the plugin sees for you. If it is not yours, read [Compatibility](../compatibility/#cloudflare-and-other-proxies) |
| **Whitelist** | See the addresses that are never blocked. You add and remove them in the [panel](../../panel/blocked-ips/). Here you only choose whether their events create alerts |
| **Mitigation Rules** | See the rules that block automatically. You change them in the [panel](../../panel/mitigation-rules/) and they reach the site on their own |

The **Source** column says who created each block: **Auto** is a rule, **Manual** is a person in wp-admin and **SIEM** is the panel.
