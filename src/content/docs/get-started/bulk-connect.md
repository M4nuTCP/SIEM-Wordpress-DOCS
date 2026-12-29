---
title: Connect many sites
description: Install the plugin and connect all the WordPress sites of a server at once, with the script from the panel.
---

If a server hosts several WordPress sites, the panel can write a script that installs the plugin and connects all of them. You paste the commands in the terminal of that server.

**The server needs** bash, [WP-CLI](https://wp-cli.org/), `curl` or `wget`, and `sha256sum` or `shasum`. Run the commands as root or as the user that owns the sites.

1. In **Domain Management**, select **Bulk add**.
2. **Detect WordPress.** Copy the command, run it on the server and paste its result in the panel. It lists the installations under `/home` and `/var/www` and changes nothing.
3. **Select sites.** Choose the ones to connect and, if you want, a template for all of them.
4. **WordPress precheck.** Run the second command and paste the result. Only the sites marked `[OK]` continue.
5. **Install and pair.** Select **Generate key**, copy the **Install and pair command** and run it.
6. Watch the counters **Connected**, **Errors** and **Skipped**. When it ends, select **Finish and revoke key**.

The script downloads the plugin once and checks that the file is the published one. If the check fails, it stops without touching any site. If one site fails, it continues with the next. With **Retry sites with errors** you can run it again for those only.

Sites that are already connected are not connected again: the panel shows them as **Skipped**.

:::caution
While it is valid, the key can add sites to your organization. It lasts 24 hours at most, works only for the number of sites you selected, and is revoked when you leave the assistant. Do not save it in a file or a ticket.
:::

## Without the script

If the plugin is already installed and has its backend address, you can connect one site with the same key:

```bash
wp siem-wordpress connect --pairing-key=<key>
```

| Option | Effect |
|---|---|
| `--dry-run` | Checks the site and changes nothing |
| `--force` | Pairs again a site that already has a connection |
| `--allow-db-fallback` | Keeps the firewall data in the database if the folder is not writable |
| `--public-ip-whitelist=<ip>` | Adds an IP address to the whitelist of the site |
