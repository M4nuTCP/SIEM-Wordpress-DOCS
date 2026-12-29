---
title: "Automatic protection"
description: "What it means when the plugin starts to stop a repeated scan and what you have to check."
sidebar:
  order: 4
---

The plugin has recognised a scan that repeats and has started to reject it. The alert is called **Automatic scanner request protection activated** and is always high.

## What triggers it

It covers one known scan: a tool called GitFinder that asks for the file `/.git/config`. The scan usually comes from a different address each time, so blocking addresses does not stop it.

The protection starts when the site gets as many of these requests as your [mitigation rule](../../panel/mitigation-rules/) for scanners allows. It ends after the block duration of that rule. Without an active rule for scanners, it does not start.

## Why it matters

That file belongs to Git, a tool used by developers. If it is public on your site, a stranger can download the code, and sometimes passwords too.

## What to do now

1. Open `https://example.com/.git/config` with your own domain in a private window.
2. If you see an error, there is nothing to fix. The plugin is already rejecting the scan with a 403 error.
3. If you see text, the folder is public. Ask your developer or your hosting to remove the `.git` folder from the site, or to block access to it.
4. If it was public, change the passwords that were in the code, starting with the one for the database.

## When it is a false alarm

It is unusual. Only that exact scan is rejected, and the rest of the visitors do not notice anything. No address is blocked.

Alert type: `scanner_detected`, the same as [Scanner detected](../scanner-detected/). MITRE ATT&CK: [T1595](https://attack.mitre.org/techniques/T1595/), [T1046](https://attack.mitre.org/techniques/T1046/).
