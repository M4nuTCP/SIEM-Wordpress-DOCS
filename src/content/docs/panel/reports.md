---
title: Reports
description: "Create a security report of your sites in PDF or HTML, or schedule it to arrive by e-mail."
---
A report sums up the security of one or more sites over a period. You can download it or have it sent to your client by e-mail on a schedule.

![Automation tab with two active scheduled reports and one paused](../../../assets/screens/en/report-automations.webp)

## Prepare a template

The template decides what the report contains and how it looks.

1. Go to **Reports** → **Templates** and choose **New template**.
2. Enter the name, the language and the details of the cover. You can add your logo in PNG, JPG or SVG, up to 2 MB.
3. Choose the sections and the footer.
4. Choose **Save template**.

## Create a report now

1. Open **Generate** and choose the template, the sites, the period and the format, PDF or HTML.
2. Choose **Generate** to download it, or **Generate & save** to keep a copy in **Saved reports** too.

## Schedule it

You need an [SMTP account](../notifications/).

1. Open **Automation** and choose **New automation**. To prepare many at once, use **Bulk create**.
2. Choose the template, the sites, how often it is sent and the period it covers.
3. Choose the SMTP account and add the recipients.
4. Check it with **Preview** and **Test send**, then save.

The times are those of mainland Spain (Europe/Madrid). You can pause an automation or use **Send now** at any moment.

## Check that it was sent

**Deliveries** shows the last and the next delivery **By domain**, and every past one in **Send history**. If one failed, test the SMTP account again.

:::caution
Deleting a template also deletes the automations that use it.
:::
