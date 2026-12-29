---
title: "Scanner detected"
description: "What the scanner alert means, which tools are the most serious and when to block them."
sidebar:
  order: 3
---

A program has visited your site to look for weak points, and it said its own name. The alert is called **Scanner Tool Detected**, followed by the kind of tool.

## What triggers it

Every visit carries a text that identifies the program. The plugin compares it with a list of known tools.

| Severity | Tools |
|---|---|
| Low | Scripts and clients such as curl, wget or Python, and crawlers |
| Medium | Tools that look for hidden folders or open ports |
| High | Security scanners such as WPScan, Nikto, Nessus or Burp |
| Critical | Attack tools such as sqlmap or Metasploit |

The severity goes up one level if the visit has other suspicious signs. There is at most one alert every five minutes per address and tool.

## Why it matters

A scan does no damage by itself, but it often comes before an attack. A careful attacker hides the name of the tool, so having no alerts does not mean that nobody is looking.

## What to do now

1. Ask your team and your hosting whether they ordered a scan.
2. If not, look for more alerts from the same address. A [suspicious query](../suspicious-query/) or a [brute force attack](../brute-force/) makes it more serious.
3. Click **Block IP** in the alert if it is high or critical, or if it does not stop.
4. Install the pending updates, because that is what these tools look for.

## When it is a false alarm

Your own monitoring, an integration written with curl or Python, or a security test that you ordered. Search engines and the usual monitoring services do not create this alert.

Add your own tools' address to the whitelist in the panel, in **IP Management**.

Alert type: `scanner_detected`. MITRE ATT&CK: [T1595](https://attack.mitre.org/techniques/T1595/), [T1046](https://attack.mitre.org/techniques/T1046/).
