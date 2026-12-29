---
title: Instalar el panel
description: Despliega el panel de SIEM WordPress y su backend en tu propio proyecto de Supabase, paso a paso.
---

El panel tiene dos piezas: un backend en Supabase (base de datos y funciones) y una página web que pones en cualquier alojamiento. Haz estos pasos una vez y en orden. Cambia cada valor entre `< >` por el tuyo.

**Necesitas** Node.js 20 o posterior con npm, git, un proyecto de Supabase (en su nube o en tu servidor) y un alojamiento web estático con HTTPS.

## 1. Base de datos

```bash
git clone https://github.com/M4nuTCP/SIEM-Wordpress-Core.git
cd SIEM-Wordpress-Core
npx supabase login
npx supabase link --project-ref <project-ref>
npx supabase db push
```

`db push` crea las tablas, las reglas de acceso, las tareas programadas y el almacén de archivos.

## 2. Funciones

```bash
cp supabase/functions/.env.example supabase/functions/.env
```

Edita el archivo nuevo. Crea cada valor aleatorio con `openssl rand -hex 32`.

| Variable | Valor |
|---|---|
| `APP_URL` | Dirección del panel, por ejemplo `https://panel.example.com` |
| `CRON_SECRET` | Valor aleatorio |
| `PUSH_MITIGATION_INTERNAL_SECRET` | Otro valor aleatorio |
| `ADMIN_PANEL_TOKEN` | Otro valor aleatorio |
| `SIEMWP_ADMIN_USERNAME`, `SIEMWP_ADMIN_PASSWORD` | Tu acceso al panel de operador, en `/admin` |

El resto son opcionales: míralas en [Configuración](../../reference/configuration/). Después envía los valores y publica las funciones:

```bash
npx supabase secrets set --env-file supabase/functions/.env
npx supabase functions deploy
```

## 3. Tareas programadas

Ejecuta esto en el editor SQL de Supabase. Sin ello no se envían los informes y nadie se entera de que una web ha dejado de informar.

```sql
SELECT vault.create_secret('https://<project-ref>.supabase.co/functions/v1', 'siemwp_functions_url');
SELECT vault.create_secret('<el mismo valor que CRON_SECRET>', 'siemwp_cron_secret');
SELECT vault.create_secret('<clave publicable>', 'siemwp_anon_key');
```

## 4. Página web

```bash
cp .env.example .env
```

En `.env`, rellena `VITE_SUPABASE_URL` (`https://<project-ref>.supabase.co`) y `VITE_SUPABASE_PUBLISHABLE_KEY`. Después:

```bash
npm ci
npm run build
```

Sube el contenido de `dist/` a tu alojamiento. Cualquier dirección que no sea un archivo debe devolver `index.html`. En Nginx:

```nginx
location / {
    try_files $uri /index.html;
}
```

## 5. Inicio de sesión

En Supabase, abre **Authentication**:

1. En **URL Configuration**, pon en **Site URL** la dirección del panel.
2. Añade estas URL de redirección: `https://<panel>/auth/confirm`, `https://<panel>/reset-password` y `https://<panel>/app`.
3. Configura tu propio servidor SMTP. El de Supabase envía muy pocos mensajes.

## 6. Primera cuenta

1. Abre `https://<panel>/register`, crea tu cuenta y abre el enlace del correo en el mismo navegador. Esta primera cuenta es la administradora.
2. Crea tu organización.
3. Activa la [verificación en dos pasos](../../panel/account-security/).

:::caution
El registro queda abierto: cualquiera que llegue al panel puede crear una cuenta y una organización propias, aunque nunca verá la tuya. Para cerrarlo, desactiva **Allow new users to sign up** en Supabase, en **Authentication → Sign In / Providers**. A partir de ahí, añade personas desde [Usuarios](../../panel/users-and-roles/).
:::

Ahora [instala el plugin](../install-plugin/) en tu primera web.

## Actualizar el panel

Haz antes una copia de la base de datos. Luego ejecuta esto y vuelve a subir `dist/`:

```bash
git pull
npx supabase db push
npx supabase functions deploy
npm ci
npm run build
```
