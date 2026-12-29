---
title: "Alert catalog"
description: "Every alert that SIEM WordPress creates, what it means and how serious it usually is."
sidebar:
  order: 0
---

Find here the alert you have received and open its page to know what to do.

Start with the critical and high ones. The **Info** ones are a record of normal work: you only need to look at them if nobody on your team made the change.

| Alert | What it means | Usual severity |
|---|---|---|
| [Brute force attack](./brute-force/) | Someone is guessing passwords | Low to critical |
| [Suspicious query](./suspicious-query/) | A request looks like an attack | Low to critical |
| [Scanner detected](./scanner-detected/) | A tool is looking for weak points | Low to critical |
| [Automatic protection](./automatic-protection/) | The plugin has started to stop a repeated scan | High |
| [Suspicious PHP upload](./php-upload/) | Someone uploaded a dangerous file | Critical |
| [File editor](./file-editor/) | Someone edited code from wp-admin | Low to critical |
| [User changes](./user-changes/) | An account was created, deleted or changed role | Info or high |
| [Permission changes](./permission-changes/) | A role or a user can now do more, or less | Medium to critical |
| [Plugin changes](./plugin-changes/) | A plugin was installed, activated, deactivated or deleted | Info to high |
| [Theme changes](./theme-changes/) | A theme was installed, activated or deleted | Low to high |
| [Core updates](./core-updates/) | WordPress changed version | Info or high |
| [Plugin and theme updates](./component-updates/) | A component was updated | Info |
| [Site not reporting](../troubleshooting/site-disconnected/) | The panel has stopped hearing from the site | Medium or high |

## What is the same in all of them

- The panel shows the site, the address or the user involved, and the time. [Alerts](../panel/alerts/) explains how to assign and close them.
- The panel also has this list, with more technical detail, in **Catalog**.
- Addresses on the whitelist do not create alerts unless you change that option.
