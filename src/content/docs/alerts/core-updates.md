---
title: "Core updates"
description: "What it means when WordPress changes version and what to do if it goes back to an older one."
sidebar:
  order: 11
---

WordPress has changed version on this site, either because someone updated it or because it updated itself.

## What triggers it

| Severity | Title | What happened |
|---|---|---|
| Info | **WordPress Core Updated** | Someone installed a newer version |
| Info | **WordPress Auto-Updated** | WordPress updated itself |
| High | **WordPress Core Downgraded** | The site went back to an older version |

## Why it matters

An update is good news: it closes known faults. Going back does the opposite. An older version can bring back faults that attackers already know how to use.

## What to do now

If the site was updated, open it and check that it works. You do not need to do anything else.

If it went back to an older version:

1. Ask your team and your hosting whether someone restored a copy or went back on purpose.
2. In wp-admin, open **Dashboard → Updates** and install the current version.
3. If a plugin was the reason to go back, update that plugin or look for another one.
4. If nobody recognises the change, check the [users](../user-changes/) and the [plugins](../plugin-changes/), and change the passwords of the administrators.

If you have WP-CLI, `wp core verify-checksums` tells you whether the WordPress files are the original ones.

## When it is a false alarm

A copy restored by your hosting, or a downgrade that you decided after an incompatible update. Even so, plan when you will update again.

Alert type: `core_updated`. MITRE ATT&CK: [T1072](https://attack.mitre.org/techniques/T1072/).
