---
title: Mitigation rules
description: "Decide when the plugin blocks an IP automatically, for how long and on which sites."
---
Mitigation rules block an IP automatically when it repeats a suspicious action. The plugin applies them on the site itself, so they keep working if the panel cannot be reached.

![Mitigation rules in the general panel](../../../assets/screens/en/rules.webp)

## Where they are

- **One site**: open the site and go to **Mitigation** → **Rules**.
- **Several sites**: open **General panel** → **Rules**.

## Set the rules

1. Start with the **Recommended** template and choose **Apply template**.
2. Adjust the rules you need.
3. Save. On the page of a site the button is **Save and send to plugin**; in the general panel it is **Save changes**. Nothing changes until you save.

| Setting | Meaning |
| --- | --- |
| Threshold | How many times it has to happen before the block. |
| Duration | How long the block lasts, from 15 minutes to permanent. |
| **Minimum severity** | Less serious alerts are ignored. |

## What each rule watches

| Rule | It counts |
| --- | --- |
| **Brute Force Attacks** | Failed logins in a row |
| **Successful Login After Brute Force** | A login that works after many failures |
| **PHP File Upload** | PHP files uploaded to the site |
| **Suspicious Queries** | Requests that try to attack the site |
| **Vulnerability Scanner** | Tools that look for weak points |
| **User Manipulation** | Changes to users |
| **File Editor Usage** | Use of the WordPress file editor |

To repeat an automatic block on your other sites, an administrator can turn on **Auto-Block Propagation** in **Configuration** → **Global Settings** and choose at least two sites.

:::caution
**User Manipulation** and **File Editor Usage** can block your own team. Add its addresses to the [whitelist](../blocked-ips/) before you turn them on.
:::
