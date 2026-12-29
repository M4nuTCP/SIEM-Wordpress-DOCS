---
title: "User changes"
description: "What the user account alerts mean and how to check an administrator you do not recognise."
sidebar:
  order: 7
---

An account of the site has been created or deleted, or its role has changed.

## What triggers it

| Severity | Title | What happened |
|---|---|---|
| Info | **New User Account**, **User Account Removed** | A normal user was created or deleted |
| High | **Administrator Privileges Granted** | There is a new administrator |
| High | **User Privileges Elevated**, **User Privileges Reduced** | A role went up or down |

## Why it matters

An intruder often creates an administrator to come back later, even if you change the passwords. The account tends to have a name that does not draw attention, such as "support" or "backup".

## What to do now

1. Read who made the change and from which address. Ask that person.
2. In wp-admin, open **Users → Administrator** and check that you know every account.
3. If nobody recognises one, delete it. WordPress asks what to do with its content: assign it to another user.
4. Change the passwords of the other administrators, and close their sessions.
5. Look at the alerts from the hours before it. A [brute force attack](../brute-force/) or a [new plugin](../plugin-changes/) may explain how they got in.

## When it is a false alarm

New people on the team, sign-ups in a shop or a course, and bulk imports.

If your shop creates many accounts a day, these **Info** alerts are normal. Set your [notifications](../../panel/notifications/) to tell you only about the high ones.

Alert type: `user_management`. MITRE ATT&CK: [T1136](https://attack.mitre.org/techniques/T1136/), [T1098](https://attack.mitre.org/techniques/T1098/).
