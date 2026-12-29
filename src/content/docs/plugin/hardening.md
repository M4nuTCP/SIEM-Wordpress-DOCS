---
title: "Hardening"
description: "Turn on the eight hardening options one at a time and know what each one can break."
---

Hardening closes doors that most sites do not need open. There are eight options, all optional. You can change them in **SIEM WordPress → Hardening** or in the **Hardening** tab of the site in the panel.

![Hardening tab with switches for XML-RPC, the login URL, the REST API and user enumeration](../../../assets/screens/en/plugin-hardening.webp)

| Option | What it does | Check first |
|---|---|---|
| **Disable XML-RPC** | Rejects sign-ins through XML-RPC with a 405 error. Public methods, such as `system.listMethods`, still answer | Jetpack, ManageWP and MainWP stop working |
| **Rename Login URL** | Moves the login page to the address you choose. The old one gives a 404 to visitors | Save the new address |
| **Restrict REST API** | Only signed-in users can use the REST API. Common shop and form plugins keep working | Test checkout and forms |
| **Block User Enumeration** | Hides user names from author pages | Author pages disappear for visitors |
| **Protect Common Paths** | Blocks folder listings, and PHP files inside uploads | Needs a server that reads `.htaccess` |
| **Hide WordPress Version** | Removes the version number from the pages | Nothing |
| **Hide Login User Enumeration** | Shows the same error for a wrong user and a wrong password | Nothing |
| **Login Attempt Limit** | Locks an address out of the login page after too many failures. It starts at 5 attempts and 5 minutes | Stays idle if another plugin already does it |

## Turn on an option

1. Switch on one option and click **Save Changes**.
2. Empty the page cache, if you use one.
3. Test the site in a private window: login, forms and checkout.
4. Repeat with the next option.

:::caution
Write down the new login address before you sign out. If you lose it, switch the option off in the panel. If the site is not connected, rename the folder `wp-content/plugins/siem-wordpress` by FTP to disable the plugin and use the normal login page again.
:::
