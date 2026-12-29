---
title: "Permission changes"
description: "What it means when a role or a user gets new permissions and how to check who did it."
sidebar:
  order: 8
---

WordPress roles are a list of permissions. This alert says that someone changed that list, for a whole role or for one user.

## What triggers it

The titles are **Role Permissions Changed** and **Direct User Permissions Changed**.

| Severity | What happened |
|---|---|
| Medium | A permission was removed or changed |
| High | A role was added to a user, or a permission was granted |
| Critical | A powerful permission was granted, such as managing the settings, installing plugins or editing users |

## Why it matters

This change is easy to miss. The user still shows as "Subscriber" or "Editor" in the list, but may be able to do the same as an administrator.

## What to do now

1. Read in the alert which role or user changed and which permission it got.
2. Look for a [plugin](../plugin-changes/) that was activated at the same time. Many add their own permissions.
3. If there is none, ask the person who was connected at that moment.
4. If nobody recognises the change, undo it with a role editor plugin, or delete the user if you do not know them.
5. Change the password of the account that made the change, and close its sessions.

## When it is a false alarm

Shop, course, forum and SEO plugins that add permissions when you activate them, and changes made on purpose with a role editor. If the time matches the plugin activation, you can resolve the alert.

Alert type: `permission_elevated`.
