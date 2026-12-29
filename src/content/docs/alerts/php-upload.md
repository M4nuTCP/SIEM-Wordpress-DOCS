---
title: "Suspicious PHP upload"
description: "What to do when someone uploads a dangerous PHP file to your site, and how quarantine works."
sidebar:
  order: 5
---

Someone has uploaded a file that can run code on your server. The alert is called **Suspicious PHP File Uploaded to Uploads Directory** and is always critical.

## What triggers it

A file uploaded through WordPress has a PHP extension, contains PHP code and shows signs of being malicious. The plugin does not see files that arrive by FTP or SSH.

It also acts by itself. It forbids running PHP in the uploads folder and checks that the server obeys. If the server does not, it moves the file to quarantine.

## Why it matters

Uploads is for images and documents. A PHP file there is usually a back door: whoever put it there can control the site.

![Alert detail in the panel with the status, the site, the attacker address and the evidence of the uploaded file](../../../assets/screens/en/alert-detail.webp)

## What to do now

1. Open the alert in the panel. **File evidence** shows the name of the file and where it is.
2. Do not open the file in the browser. If it is in quarantine, click **Delete file**. This cannot be undone. If it is not, delete it by FTP.
3. Find out which user or plugin uploaded it. Change the password of that user and close their sessions.
4. Update everything and delete the plugins you do not use.
5. Look for other new files, [users](../user-changes/) and [plugins](../plugin-changes/) from the same day. If you find any, ask for help to clean the site or restore a copy from before that day.

If your server uses Nginx, ask your hosting to forbid PHP in `wp-content/uploads`.

## When it is a false alarm

A developer who uploaded a script on purpose. Confirm it with them first. Then you can click **Restore file**, although the best place for that code is a plugin.

Alert type: `php_file_uploaded`. MITRE ATT&CK: [T1505.003](https://attack.mitre.org/techniques/T1505/003/).
