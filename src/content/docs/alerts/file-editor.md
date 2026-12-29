---
title: "File editor"
description: "What it means when someone opens the WordPress file editor or changes code with it."
sidebar:
  order: 6
---

Someone has used the editor that WordPress has for changing the code of themes and plugins. The titles are **Editor Access** and **FILE MODIFIED**.

## What triggers it

| Severity | What happened |
|---|---|
| Low | Someone opened the editor, or changed a text file |
| Medium | Someone changed a file that affects how the site looks (HTML, CSS or JavaScript) |
| Critical | Someone changed a PHP file, or the new text contains suspicious code |

Opening the editor creates at most one alert every 15 minutes per user.

## Why it matters

A stolen administrator account is enough to change the code of the site from this editor. It is one of the first places an intruder looks for.

## What to do now

1. Read in the alert which user and which file it was, and ask that person.
2. If they did not do it, change their password and close their sessions.
3. Undo the change: reinstall that plugin or theme from its official source, or restore the file from a copy.
4. Check that there are no new [users](../user-changes/) or [plugins](../plugin-changes/).
5. Turn the editor off. Few sites need it. Add this line to `wp-config.php`, above "That's all, stop editing":

   ```php
   define('DISALLOW_FILE_EDIT', true);
   ```

## When it is a false alarm

A developer or a designer making a quick change from wp-admin. Suggest that they work on a copy of the site: a mistake in this editor can take it down.

Alert type: `file_editor_used`. MITRE ATT&CK: [T1059](https://attack.mitre.org/techniques/T1059/).
