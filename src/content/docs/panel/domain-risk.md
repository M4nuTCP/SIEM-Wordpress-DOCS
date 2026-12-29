---
title: Domain risk
description: "How the risk score of each site is calculated and how to use it to decide where to look first."
---
**Domain Risk** gives each active site a score from 0 to 100 and puts the highest first. Use it to decide which site to check first.

![Sites ordered by risk score, with their alerts by severity and the date of the last alert](../../../assets/screens/en/domain-risk.webp)

## Read the score

| Score | Level |
| --- | --- |
| 75 to 100 | **Critical** |
| 50 to 74 | **High** |
| 25 to 49 | **Medium** |
| 0 to 24 | **Low** |

You can choose the last 7, 14, 30 or 90 days. The arrow next to the score compares it with the period before.

A new site shows **Pending** until it has 15 days of history.

## What raises it

- **The alerts of the period.** A critical alert counts far more than a low one, and the total is spread over the days you chose.
- **A recent alert.** The score goes up if the last alert was less than 24 hours ago, and more if it was less than an hour ago.
- **A site that does not answer.** The score goes up when the plugin's signal is late or missing.

A high score means that a site receives many alerts or serious ones. It does not mean that someone has got in.

## What to do with a high score

1. Open the site and read its critical and high [alerts](../alerts/).
2. Check in **System** that its plugins and themes are up to date.
3. Review its [blocking rules](../mitigation-rules/) and its **Hardening** options.

If the site does not answer, start with [The site shows as disconnected](../../troubleshooting/site-disconnected/).
