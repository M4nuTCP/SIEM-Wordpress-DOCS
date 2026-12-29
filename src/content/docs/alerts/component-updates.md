---
title: "Plugin and theme updates"
description: "What the update events mean and how to use them when the site breaks after an update."
sidebar:
  order: 12
---

These events are a record of what was updated on the site and when. Most of the time you do not need to do anything.

## What triggers it

A plugin or a theme has changed to a newer version, or someone turned its automatic updates on or off. The event says which one it was, the old version, the new one, and whether it was automatic.

They are always **Info** and they only appear in the panel, not in the plugin. The updates of SIEM WordPress itself are not included.

## Why it matters

They are the first place to look when something stops working. They also tell you whether the updates really happen: a plugin that is out of date is the most common way into a WordPress site.

## What to do now

If the site works, nothing. If something broke after an update:

1. In the panel, find the last thing that was updated before the problem.
2. Deactivate that plugin in wp-admin and check the site again.
3. If that was the cause, restore the previous version from a copy, or ask its author for a fix.
4. Keep an eye on it, and install the corrected version when it comes out.

If automatic updates were turned off and it was not you, ask your team. Turn them on again unless there is a reason.

## When it is a false alarm

They are not alarms. If you get too many, leave the **Info** severity out of your [notifications](../../panel/notifications/).

Alert type: `plugin_update`, `theme_update` and `auto_update_state_changed`. MITRE ATT&CK: [T1562.001](https://attack.mitre.org/techniques/T1562/001/).
