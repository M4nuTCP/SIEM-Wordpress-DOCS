---
title: "Plugin changes"
description: "What to check when a plugin is installed, activated, deactivated or deleted on your site."
sidebar:
  order: 9
---

Someone has installed, activated, deactivated or deleted a plugin.

## What triggers it

| Severity | Title |
|---|---|
| Info | **Plugin Installed** |
| Low | **Plugin Deactivated** |
| Medium | **Plugin Activated** |
| High | **Plugin Deleted** |

Updates have [their own alert](../component-updates/). The changes to SIEM WordPress itself do not create this one.

## Why it matters

A plugin can do anything on the site. An intruder may install one as a back door, or deactivate your security plugin before going on.

## What to do now

1. Read which plugin it was and which user did it. Ask that person.
2. Pay special attention to two cases: a plugin that nobody asked for, and a security plugin that is now off.
3. If you do not recognise the plugin, deactivate it and delete it. Then check that there are no new [users](../user-changes/).
4. If a plugin was deactivated without reason, activate it again.
5. Change the password of the account that made the change if its owner did not do it.

If you have WP-CLI, `wp plugin verify-checksums --all` tells you whether the code of your plugins matches the one published on wordpress.org. Paid plugins do not appear there.

## When it is a false alarm

Normal maintenance. If you know who made the change, mark the alert as resolved.

Alert type: `plugin_change`. MITRE ATT&CK: [T1072](https://attack.mitre.org/techniques/T1072/), [T1505](https://attack.mitre.org/techniques/T1505/).
