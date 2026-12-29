---
title: "Theme changes"
description: "What to check when a theme is installed, activated or deleted on your site."
sidebar:
  order: 10
---

Someone has installed, activated or deleted a theme.

## What triggers it

| Severity | Title |
|---|---|
| Low | **Theme Deactivated** |
| Medium | **Theme Activated**, **Theme Deleted** |
| High | **New Theme Installed** |

When you switch themes you get two alerts: one for the theme that comes in and one for the theme that goes out. Theme updates have [their own alert](../component-updates/).

## Why it matters

A theme contains code that runs on every page. Paid themes downloaded for free from other sites often carry hidden code that adds spam or opens a back door.

## What to do now

1. Ask who made the change and where the theme comes from.
2. If nobody recognises it, activate your usual theme in **Appearance → Themes** and delete the other one.
3. Check that there are no new [users](../user-changes/) or [plugins](../plugin-changes/) from the same time.
4. Open the site in a private window and check that it looks right and does not send you to another site.
5. Change the password of the account that made the change if its owner did not do it.

## When it is a false alarm

A redesign, or a theme installed to try it. Delete the themes you are not going to use, and keep a default WordPress theme in case yours fails.

Alert type: `theme_change`. MITRE ATT&CK: [T1072](https://attack.mitre.org/techniques/T1072/).
