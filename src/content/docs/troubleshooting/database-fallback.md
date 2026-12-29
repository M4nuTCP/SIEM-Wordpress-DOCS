---
title: "The plugin is using the database"
description: "Give the plugin write access to its folder in uploads, or keep the block list in the database."
sidebar:
  order: 4
---

The plugin prefers to keep its list of blocked addresses in a file. When it cannot write that file, it uses the WordPress database and shows this notice:

> Right now we cannot write to /wp-content/uploads/siem-wordpress-data, so the firewall is using the WordPress database as a fallback. Protection is active. For best performance, restore write permissions on that folder.

The site is still protected. In the panel, the same warning is called **Firewall using database fallback**.

## Give the folder write permission

1. Open the file manager of your hosting, or connect by FTP, and go to `wp-content/uploads`.
2. Set the permissions of `siem-wordpress-data` to `755`, including what is inside. If the folder does not exist, create it.
3. If that is not enough, the folder belongs to another user of the server. Ask your hosting to give it to the user that runs PHP. If you manage the server, run this from the WordPress folder and replace `www-data` with your PHP user:

   ```bash
   sudo chown -R www-data:www-data wp-content/uploads/siem-wordpress-data
   sudo chmod -R u+rwX,go+rX wp-content/uploads/siem-wordpress-data
   ```

4. In **SIEM WordPress → Storage**, click **Re-probe disk permissions**.
5. When **Disk writable now?** says yes, click **Try migrating data back to disk now**.

Do not use `777`. It lets any other account on the server change the file.

## Or stay with the database

If your hosting does not allow it, open **SIEM WordPress → Storage** and click **Switch to database fallback**. It is a supported option and the notice does not come back.
