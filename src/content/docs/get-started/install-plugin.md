---
title: Install the plugin
description: Download the SIEM WordPress plugin, install it on a site and tell it the address of your backend.
---

The plugin is what detects and blocks attacks on each site. It is not in the WordPress.org directory, so you download it from GitHub and upload it yourself.

**The site needs** WordPress 6.2 or later, PHP 7.4 or later and HTTPS. Multisite networks are not supported. See [Compatibility](../../plugin/compatibility/).

## Install it

1. Download `siem-wordpress.zip` from the [latest release](https://github.com/M4nuTCP/SIEM-Wordpress-Plugin/releases/latest).
2. In WordPress, go to **Plugins > Add New Plugin > Upload Plugin** and choose the ZIP.
3. Select **Install Now** and then **Activate**.

With WP-CLI: `wp plugin install ./siem-wordpress.zip --activate`

## Set the backend

The plugin has no default backend. It contacts nobody until you give it the address of yours.

1. Open **SIEM WordPress** in the WordPress menu. The **Backend** card is on that screen until the site is connected; after that, it is in **Settings**.
2. In **Backend URL**, write `https://<project-ref>.supabase.co/functions/v1`. The panel shows the exact address when you add a domain.
3. In **Panel origin (assisted connection)**, write the address of your panel, for example `https://panel.example.com`. You only need it to connect the site with a link.
4. Select **Save backend settings**.

![Backend card of the plugin, with the fields Backend URL, Rotation public key and Panel origin](../../../assets/screens/en/plugin-connect.webp)

You can also set the address in `wp-config.php`. It takes priority over the field, which then cannot be edited:

```php
define( 'SIEMWP_BASE_URL', 'https://<project-ref>.supabase.co/functions/v1' );
```

Then [connect the site](../connect-a-site/).

:::caution
Nginx ignores the `.htaccess` files that protect the data folders of the plugin. If your server uses it, add the rules in [Configuration](../../reference/configuration/#nginx).
:::

## Update it

WordPress does not announce new versions of this plugin. Download the new ZIP and upload it in the same way: WordPress offers to replace the installed version and keeps the settings and the connection.
