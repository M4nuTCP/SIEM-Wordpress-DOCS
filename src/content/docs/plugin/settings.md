---
title: "Settings"
description: "Set the address of your panel, test the connection, change the language or disconnect the site."
---

Settings holds the connection between this site and your panel. Open it in **SIEM WordPress → Settings**.

![Settings tab with the Backend card on the left and the connection details, the test and the language on the right](../../../assets/screens/en/plugin-settings.webp)

## Backend

| Field | What to write |
|---|---|
| **Backend URL** | The address of your installation, such as `https://YOUR-PROJECT.supabase.co/functions/v1`. Until you set it, the plugin contacts nobody |
| **Panel origin (assisted connection)** | The address you open to use the panel, such as `https://panel.example.com`. Without it, you can only connect with the Site ID and the code |
| **Rotation public key (Ed25519, base64)** | Optional. It lets the panel renew the credentials of the site. The person who installed the panel has it |

Click **Save backend settings** when you finish. If a field is locked, its value comes from `wp-config.php` and has to be changed there. See [Configuration](../../reference/configuration/).

## Connection

This card shows the status, the **Site ID**, the plugin version and the synchronization times. Click **Test Connection** after you move the site or change a firewall, a proxy or a certificate.

## Language

Choose **Español** or **English**. It only changes the pages of this plugin, not the rest of wp-admin.

## Disconnect

**Disconnect** stops the site from sending data to the panel. It also switches off hardening and removes the blocks, so the site loses that protection. The panel keeps the site and its history, and you can [reconnect it](../../get-started/reconnect/) later.
