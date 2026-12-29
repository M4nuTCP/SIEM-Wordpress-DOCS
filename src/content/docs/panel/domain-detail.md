---
title: Domain page
description: "What you can check and change on the page of each site: alerts, system, mitigation, hardening and settings."
---
Each site has its own page with everything the panel knows about it. Open it from the left menu or with **View domain** in **Domain Management**. Only active sites can be opened.

![Page of shop.example with its tabs and its alerts by severity](../../../assets/screens/en/domain-alerts.webp)

At the top right, **Go to Plugin** opens the plugin settings on the site and **Open wp-admin** [signs you in to WordPress](../wp-admin-access/).

## The tabs

| Tab | What it is for |
| --- | --- |
| **Alerts** | [The alerts](../alerts/) of this site only. |
| **System** | WordPress version, plugins, themes and their recent changes. It also shows problems found by the plugin, with a guide to fix them. |
| **Mitigation** | Blocked IPs, whitelist, [automatic blocking rules](../mitigation-rules/) and history. |
| **Hardening** | Protections you can turn on, such as hiding the login address or limiting login attempts. |
| **Overview** | Figures and charts of the site. |
| **Settings** | Name, client, contact and logo, silenced alerts and access to wp-admin. |

## Turn on protections

1. Open **Hardening**.
2. Turn on the options you want, or start from the **Recommended** template.
3. Choose **Save changes**.
4. Visit the site and sign in to check that everything still works.

[Hardening](../../plugin/hardening/) explains each option.

## Silence an alert you already know

If a normal task keeps raising the same alert, add a rule in **Settings** → **Silencing Rules**. Make it as narrow as you can, so that it does not hide a real attack.

:::note
If the site is behind Cloudflare or another proxy, check **Real visitor IP** in **Mitigation** → **Rules**. If it is wrong, the panel may block the proxy instead of the attacker.
:::
