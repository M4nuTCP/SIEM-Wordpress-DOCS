---
title: "Brute force attack"
description: "What the brute force alert means, how to tell if the attacker got in and what to do."
sidebar:
  order: 1
---

Someone is trying password after password to get into your site. The alert is called **Brute Force Attack Detected**.

## What triggers it

Three failed logins from the same address in a short time start a 60-second count. When it ends, you get one alert with the total.

| Severity | Failed logins |
|---|---|
| Low | 3 to 5 |
| Medium | 6 to 20 |
| High | 21 to 40 |
| Critical | 41 or more, or a **correct login** during the count |

There is at most one alert every five minutes per address.

## Why it matters

Most of these attacks are robots and fail. The serious one is **Successful Login After Brute Force Attack**: someone may have guessed a password and be inside.

## What to do now

1. If there was a correct login, change the password of that user now. In wp-admin, open the user and click **Log Out Everywhere Else** or **Log Out Everywhere**.
2. Then check that there are no new [users](../user-changes/) or [plugins](../plugin-changes/).
3. Open the alert in the panel and click **Block IP**.
4. Turn on **Login Attempt Limit** in [Hardening](../../plugin/hardening/).
5. To stop the next ones without doing anything, create a [mitigation rule](../../panel/mitigation-rules/) for this alert.

## When it is a false alarm

Someone who forgot their password, an app that still uses an old one, or several people behind the same office address. Ask before you block: the user names that were tried are in the alert.

Alert type: `brute_force`. MITRE ATT&CK: [T1110](https://attack.mitre.org/techniques/T1110/).
