---
title: Quickstart
description: From an empty server to a connected WordPress site that sends its first alerts, in six steps.
---

These are the steps from nothing to a WordPress site that reports to your panel. Each one links to a page with the details.

1. **[Install the panel](../install-panel/).** You need a Supabase project and a web host with HTTPS. This is the longest step, and you do it once.
2. **Create your account.** Open the panel, register and confirm your e-mail. The first account of a new installation is the administrator. Create your organization when the panel asks for it.
3. **[Install the plugin](../install-plugin/)** on a WordPress site and tell it the address of your backend.
4. **[Connect the site](../connect-a-site/).** In **Domain Management**, select **Add Domain** and follow the assistant. The site shows as active in a few seconds. For a server with many sites, use the [bulk assistant](../bulk-connect/).
5. **Decide what to block.** Look at the [mitigation rules](../../panel/mitigation-rules/) and the [hardening](../../plugin/hardening/) options of the site.
6. **Decide who is told.** Set up the [notifications](../../panel/notifications/) to receive alerts by e-mail.

![Overview of the panel with sample data: alerts of the last day and week, domains and alert trend](../../../assets/screens/en/overview.webp)

## Look at the demo first

You can see the panel with sample data before you install anything on a server. You need Node.js 20 or later and git on your computer:

```bash
git clone https://github.com/M4nuTCP/SIEM-Wordpress-Core.git
cd SIEM-Wordpress-Core
npm ci
npm run dev
```

Open `http://localhost:8080/demo`. The demo needs no backend and no account, and nothing you do in it is saved.

## Where to go next

- [Panel overview](../../panel/overview/): what each number on the first screen means.
- [Alerts](../../panel/alerts/): how to read an alert and close it.
- [Troubleshooting](../../troubleshooting/): what to do when a site does not connect or stops reporting.
