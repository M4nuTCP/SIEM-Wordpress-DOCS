---
title: IP management
description: "Block an IP by hand, unblock it, keep trusted addresses in the whitelist and check the IPs that attack you."
---
**IP Management** shows the addresses blocked on your sites and lets you block or allow others. A blocked visitor gets a 403 error; unblocking the address gives access back.

![Table of blocked IPs with the reason, the site, the duration and the button to unblock](../../../assets/screens/en/blocked-ips.webp)

## Block an IP

1. In **Blocked IPs**, choose **Block new IP**.
2. Enter the address. You can also enter a range, such as `203.0.113.0/24`.
3. Choose the sites, the duration and, if you want, a reason.
4. Choose **Block IP**.

**Application pending** changes to **Applied in WordPress** when the site confirms the block.

If the panel warns that the address belongs to Cloudflare, cancel. Blocking it could shut out many normal visitors.

## Unblock an IP

Choose **Unblock IP** and decide whether to do it on one site or on all. If access does not come back, look for a range that also covers that address.

## Whitelist

The addresses in the whitelist are not blocked. Add the fixed ones of your office or your team.

- **All sites**: **Whitelist** → **Add IP**. Only administrators can do it, one address at a time.
- **One site**: the page of the site → **Mitigation** → **Whitelist**. If the address was blocked there, it is unblocked.

## Global reputation

**Global Reputation** lists the IPs that appear in your alerts, how many of your sites they have reached and what they tried. Open one to see its history before you decide to block it. It uses only your own alerts, not outside lists.

If the tab stays empty, ask the person who installed the panel: the task that fills it is [optional](../../reference/configuration/).

:::note
Pages that a cache or a CDN serves without running WordPress can still be seen from a blocked IP.
:::
