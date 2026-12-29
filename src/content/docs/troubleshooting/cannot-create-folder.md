---
title: "The plugin cannot create its folder"
description: "Create by hand the folder where the plugin keeps its firewall files and its log."
sidebar:
  order: 6
---

The plugin needs a private folder inside `wp-content`. Some hostings do not let plugins create folders there, so you have to create it once by hand.

You see one of these notices:

> SIEM WordPress could not create the secure firewall storage directory. Allow the web server or PHP process to create the path below inside wp-content to keep persistent IP blocking enabled.

> SIEM WordPress could not create its secure log storage directory. Allow the web server or PHP process to create the path below inside wp-content to enable local logging.

In the panel it is called **Cannot create the secure folder**.

## Create it with a file manager or FTP

1. Go to `wp-content`.
2. Create a folder called `siem-wordpress-data`.
3. Inside it, create two more: `firewall` and `logs`.
4. Set the permissions of the three folders to `755`.
5. Reload wp-admin. The notice must go away.

This folder is not the one with the same name in `wp-content/uploads`. The plugin uses both.

## Create it from the command line

Run this from the WordPress folder and replace `www-data` with the user that runs PHP on your server:

```bash
sudo mkdir -p wp-content/siem-wordpress-data/firewall wp-content/siem-wordpress-data/logs
sudo chown -R www-data:www-data wp-content/siem-wordpress-data
sudo chmod -R u+rwX,go+rX wp-content/siem-wordpress-data
```

## If the notice changes

If it now says that the plugin "could not write files inside it", the folder is there but the permissions are not right. Follow [The plugin cannot write in its folder](../folder-not-writable/).
