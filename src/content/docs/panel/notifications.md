---
title: E-mail notifications
description: "Add an SMTP account and choose which alerts the panel sends by e-mail, and to whom."
---
The panel can send you an e-mail when an alert arrives or when a site stops answering. It sends it from your own e-mail account, so you have to add that account first.

![Mail accounts in the panel](../../../assets/screens/en/settings-notifications.webp)

## Add the sending account

Only administrators can do this.

1. Open the menu at the top right and choose **Settings** → **Email**.
2. Choose **Add account**.
3. Enter the SMTP server, port, user, password and sender address given by your e-mail provider.
4. Choose **Test connection**. You cannot save until the test works.
5. Choose **Save**.

Gmail does not accept your usual password here. You need an app password, and the form explains how to create one.

## Choose which alerts are sent

1. Go to **Configuration** → **Notifications** and choose **New rule**.
2. Give it a name and choose the sites. If you choose none, it applies to all.
3. Choose the severities. If you choose none, it applies to all. **Critical** and **High** are a good start.
4. Choose the SMTP account and add the recipients.
5. Change the subject and the text if you want. The variables, such as `{dominio}`, are replaced with the data of the alert.
6. Send yourself a **Test send** and choose **Create rule**.

## Know when a site stops answering

An administrator can turn on **Disconnection alerts** in **Configuration** → **Global Settings**. Choose the waiting time, the account and the recipients.

## Receive fewer e-mails

In **Global Settings**, turn on **Group similar alerts** and **Group emails and notifications**. Repeated alerts inside the chosen window then send only one e-mail.

There is no daily digest of alerts. For a regular summary, schedule a [report](../reports/).

If nothing arrives, see [Alerts do not arrive](../../troubleshooting/alerts-not-arriving/).
