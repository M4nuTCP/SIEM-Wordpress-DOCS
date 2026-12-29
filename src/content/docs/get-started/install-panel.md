---
title: Install the panel
description: Deploy the SIEM WordPress panel and its backend on your own Supabase project, step by step.
---

The panel has two pieces: a backend on Supabase (database and functions) and a web page that you put on any host. Do these steps once, in order. Replace every value between `< >` with your own.

**You need** Node.js 20 or later with npm, git, a Supabase project (in their cloud or on your server) and a static web host with HTTPS.

## 1. Database

```bash
git clone https://github.com/M4nuTCP/SIEM-Wordpress-Core.git
cd SIEM-Wordpress-Core
npx supabase login
npx supabase link --project-ref <project-ref>
npx supabase db push
```

`db push` creates the tables, the access rules, the scheduled jobs and the file storage.

## 2. Functions

```bash
cp supabase/functions/.env.example supabase/functions/.env
```

Edit the new file. Create each random value with `openssl rand -hex 32`.

| Variable | Value |
|---|---|
| `APP_URL` | Address of the panel, for example `https://panel.example.com` |
| `CRON_SECRET` | Random value |
| `PUSH_MITIGATION_INTERNAL_SECRET` | Another random value |
| `ADMIN_PANEL_TOKEN` | Another random value |
| `SIEMWP_ADMIN_USERNAME`, `SIEMWP_ADMIN_PASSWORD` | Your sign-in for the operator panel at `/admin` |

The rest are optional: see [Configuration](../../reference/configuration/). Then send the values and publish the functions:

```bash
npx supabase secrets set --env-file supabase/functions/.env
npx supabase functions deploy
```

## 3. Scheduled jobs

Run this in the SQL editor of Supabase. Without it, no reports are sent and nobody notices when a site stops reporting.

```sql
SELECT vault.create_secret('https://<project-ref>.supabase.co/functions/v1', 'siemwp_functions_url');
SELECT vault.create_secret('<same value as CRON_SECRET>', 'siemwp_cron_secret');
SELECT vault.create_secret('<publishable key>', 'siemwp_anon_key');
```

## 4. Web page

```bash
cp .env.example .env
```

In `.env`, set `VITE_SUPABASE_URL` (`https://<project-ref>.supabase.co`) and `VITE_SUPABASE_PUBLISHABLE_KEY`. Then:

```bash
npm ci
npm run build
```

Upload the content of `dist/` to your host. Any address that is not a file must return `index.html`. In Nginx:

```nginx
location / {
    try_files $uri /index.html;
}
```

## 5. Sign-in

In Supabase, open **Authentication**:

1. In **URL Configuration**, set **Site URL** to the address of the panel.
2. Add these redirect URLs: `https://<panel>/auth/confirm`, `https://<panel>/reset-password` and `https://<panel>/app`.
3. Set up your own SMTP server. The one from Supabase sends very few messages.

## 6. First account

1. Open `https://<panel>/register`, create your account and open the link of the e-mail in the same browser. This first account is the administrator.
2. Create your organization.
3. Turn on [two-step verification](../../panel/account-security/).

:::caution
Registration stays open: anyone who reaches the panel can create an account and an organization of their own, although they never see yours. To close it, turn off **Allow new users to sign up** in Supabase, in **Authentication → Sign In / Providers**. After that, add people from [Users](../../panel/users-and-roles/).
:::

Now [install the plugin](../install-plugin/) on your first site.

## Update the panel

Make a copy of the database first. Then run this and upload `dist/` again:

```bash
git pull
npx supabase db push
npx supabase functions deploy
npm ci
npm run build
```
