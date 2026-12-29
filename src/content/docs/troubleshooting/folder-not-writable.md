---
title: "The plugin cannot write in its folder"
description: "Fix the permissions of the folder where the plugin keeps its firewall files and its log."
sidebar:
  order: 5
---

The plugin has a private folder, `wp-content/siem-wordpress-data`, for its firewall files and its log. This page is for you if the folder exists but the plugin cannot write in it. It is common after moving the site or restoring a backup.

You see one of these notices:

> SIEM WordPress found the secure firewall storage directory, but it could not write files inside it.

> SIEM WordPress found its secure log storage directory, but it could not write files inside it.

In the panel they are called **Firewall folder not writable** and **Logs folder not writable**.

If only the log folder is affected, the plugin still detects and blocks. If it is the firewall folder, fix it soon, because blocks may not be saved.

## Fix it

1. Read the path that appears under the notice.
2. Open the file manager of your hosting, or connect by FTP, and find `wp-content/siem-wordpress-data`. It is directly inside `wp-content`, not in `uploads`.
3. Set the permissions of that folder, and of the `firewall` and `logs` folders inside it, to `755`.
4. If the notice stays, the folder belongs to another user of the server. Ask your hosting to give it to the user that runs PHP. If you manage the server, run this from the WordPress folder and replace `www-data` with your PHP user:

   ```bash
   sudo chown -R www-data:www-data wp-content/siem-wordpress-data
   sudo chmod -R u+rwX,go+rX wp-content/siem-wordpress-data
   ```

5. Reload wp-admin. The plugin checks the folder again by itself, and the warning in the panel goes away with the next heartbeat, within six hours.

Do not use `777`. It lets any other account on the server change those files.
