---
title: Open wp-admin
description: "Sign in to the wp-admin of a site from the panel without typing its WordPress password."
---
**Open wp-admin** takes you into the WordPress of a site as one of its administrators. You confirm it with your panel password, so you do not need the password of each site.

## What you need

- To be an administrator in the panel.
- An active site, with the plugin connected and up to date.
- A site that answers over HTTPS. With plain HTTP it does not work.

## Sign in

1. Open the site in the panel, or find its card in **Domain Management**.
2. Choose **Open wp-admin**.
3. In **Log in as**, choose the WordPress administrator you want to use.
4. Enter your panel password. If you have two-step verification, enter the code too.
5. Choose **Enter**. WordPress opens in a new tab.

The link works once and expires after 60 seconds. If you take longer, start again. The panel records who asked for access, to which site and when.

If the button says **Go to WP Login**, the plugin of that site is too old. Update it.

## Turn it off

- **From the panel**: open the site, go to **Settings** and turn off **Delegated wp-admin access**.
- **From the site**: its owner can refuse this access, whatever the panel says, with this line in a small plugin of their own in `wp-content/mu-plugins`:

```php
add_filter( 'siemwp_delegated_login_enabled', '__return_false' );
```

:::caution
Anyone with an administrator account in the panel can enter all your sites. Turn on [two-step verification](../account-security/) for each of them.
:::
