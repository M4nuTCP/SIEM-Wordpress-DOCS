---
title: "Suspicious query"
description: "What the suspicious query alert means, how serious each kind is and how to respond."
sidebar:
  order: 2
---

A visitor sent your site a request written like an attack. The alert is called **Suspicious Query Detected**, followed by the kind of attack.

## What triggers it

The plugin looks at the address of the page, some common form fields and the browser data, and searches for known attack patterns.

| Severity | Kind |
|---|---|
| Low | A template placeholder such as `${name}`, often harmless |
| Medium | Script injection (XSS). High if it repeats in the request |
| High | Access to private files, XXE and LDAP injection |
| Critical | SQL injection, code execution, or five or more attacks in 30 seconds |

## Why it matters

The alert says that someone tried, not that it worked. The plugin does not block that request by itself, so the danger depends on whether a plugin or theme of the site is out of date.

## What to do now

1. Open the alert in the panel and read which page and which field were attacked.
2. Update WordPress, the plugins and the themes. Start with the one that uses that page.
3. Click **Block IP** if the address keeps trying.
4. If the alert is critical, check that there are no new users, plugins or files from that same time.
5. For repeated attacks, create a [mitigation rule](../../panel/mitigation-rules/) that blocks the address on its own.

## When it is a false alarm

- A search on your site that contains code or symbols.
- Someone from your team writing HTML in a form.

If it is always the same trusted address, add it to the whitelist in the panel, in **IP Management**.

Alert type: `suspicious_query`. MITRE ATT&CK: [T1190](https://attack.mitre.org/techniques/T1190/).
