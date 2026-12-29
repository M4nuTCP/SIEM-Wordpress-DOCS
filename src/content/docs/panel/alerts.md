---
title: Alerts
description: "How to read, filter and close the security alerts that your sites send to the panel."
---
An alert is a notice that something worth checking has happened on a site. Open **General panel** → **Alerts** to see those of all your sites, or the **Alerts** tab of one site.

![Window of an alert about a PHP file found in the uploads folder, with its status, the site and the attacker's IP](../../../assets/screens/en/alert-detail.webp)

## Review an alert

1. Start with the critical and high ones. Use **Severity** to show only those, then **Apply filters**.
2. Choose **View** on the alert. It becomes read.
3. Read the **Non-Technical Description** and look at the IP, the user and the date. Did you or someone on your team do it?
4. If it is an attack, choose **Block IP**. For an uploaded file you can also choose **Delete file**.

The [list of alert types](../../alerts/) says what to do in each case. Your filters are kept for the next visit.

## Two ways of working

| Mode | What you get |
| --- | --- |
| **Security Log** (default) | You mark alerts as read. Use **Unread** to see what is new. |
| **Alert Management** | Each alert is **Unresolved**, **In Progress** or **Resolved**. You can assign it to a person and write a note. |

An administrator changes the mode in **Configuration** → **Global Settings** → **Advanced SIEM Configurations**.

## Several alerts at once

Choose **Select** and mark the alerts. You can put them in one group or delete them. In **Alert Management** you can also change their status.

To group repeated alerts automatically, turn on **Group similar alerts** in **Global Settings**.

:::note
Alerts are deleted after 365 days, unless the person who installed the panel has set another period. Save a [report](../reports/) if you need to keep the information.
:::
