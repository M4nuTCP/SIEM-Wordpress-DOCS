---
title: "Storage"
description: "Choose whether the plugin keeps its list of blocked addresses in a file or in the database."
---

The plugin needs its list of blocked addresses on every visit. This page shows where that list is kept and lets you move it. Protection is active in both places. Open it in **SIEM WordPress → Storage**.

![Storage status page with the current mode, the folder and the buttons to test it or change the mode](../../../assets/screens/en/plugin-storage.webp)

## The modes

| Mode | What it means |
|---|---|
| **Disk (preferred)** | The list is a file inside `wp-content/uploads/siem-wordpress-data`. It is the fastest option. If the folder stops being writable, the plugin uses the database and warns you |
| **Database (fallback)** | The list is in the WordPress database. Choose it if your hosting does not let the plugin write files |
| **Auto (legacy)** | Older installations. It tries the disk and then the database. Choose one of the other two |

You choose between the first two when you connect the site. The credentials of the connection are always in the database.

## Go back to disk after fixing the folder

1. Look at **Disk writable now?**. If it says no, follow [The plugin is using the database](../../troubleshooting/database-fallback/).
2. Click **Re-probe disk permissions** to test the folder again.
3. When the light is green, click **Try migrating data back to disk now**.

## Change the mode

Click **Switch to disk mode** or **Switch to database fallback**. The plugin moves the list for you, and refuses to change to disk if it cannot write in the folder.

## If your server uses Nginx

The plugin protects its folders with `.htaccess` files, which Nginx ignores. Ask your hosting provider to deny web access to `/wp-content/uploads/siem-wordpress-data/` and `/wp-content/siem-wordpress-data/`.
