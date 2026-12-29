---
title: Users and roles
description: "Add people to your team, accept requests and choose what each one can do in the panel."
---
Everyone on your team signs in with their own account and shares the same sites. The first account registered in a new installation is its administrator.

## Add a person

Only administrators see **Settings** → **Users**. There are two ways:

- **You create the account.** Choose **Add member** and enter the name, the e-mail address and a temporary password. Give them the password yourself: the e-mail they receive only asks them to confirm the address. They can sign in once they have.
- **The person asks to join.** They register, choose **Join a SIEM** and enter the **SIEM ID** and the password shown in **Access credentials**. You then choose **Accept** or **Deny** in **Pending requests**.

## Roles

| | **Administrator** | **SIEM Manager** |
| --- | --- | --- |
| Sites, alerts, blocks and reports | Yes | Yes |
| Users and sending accounts | Yes | No |
| Global settings and global whitelist | Yes | Can only look |
| Open wp-admin from the panel | Yes | No |

New members start as **SIEM Manager**. Change it in **Team members**. The person who created the organization is marked **Founder** and is always an administrator. Any administrator can delete the whole organization, so choose them with care.

## Remove a person

Use the button at the end of their row and confirm with **Kick**. Their account still exists, but they no longer see your sites. Then choose **Regenerate** in **Access credentials**, because they may know the password.

## The operator panel

The address `/admin` is a separate panel for whoever runs the installation. It has its own user and password, set [during installation](../../reference/configuration/), and always asks for a code from an authenticator app. It shows the use of the server and all the organizations and sites, publishes announcements and sets the latest plugin version.

:::caution
Anyone who can open your panel can register and create their own organization. They do not see your sites. If you do not want this, close sign-ups in Supabase once your team has its accounts.
:::
