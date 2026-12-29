---
title: Inicio rápido
description: De un servidor vacío a una web WordPress conectada que envía sus primeras alertas, en seis pasos.
---

Estos son los pasos para pasar de cero a una web WordPress que informa a tu panel. Cada uno enlaza a una página con los detalles.

1. **[Instala el panel](../install-panel/).** Necesitas un proyecto de Supabase y un alojamiento web con HTTPS. Es el paso más largo y solo se hace una vez.
2. **Crea tu cuenta.** Abre el panel, regístrate y confirma tu correo. La primera cuenta de una instalación nueva es la administradora. Crea tu organización cuando el panel te la pida.
3. **[Instala el plugin](../install-plugin/)** en una web WordPress e indícale la dirección de tu backend.
4. **[Conecta la web](../connect-a-site/).** En **Gestión de Dominios**, pulsa **Añadir Dominio** y sigue el asistente. La web aparece como activa en unos segundos. Si tienes un servidor con muchas webs, usa el [asistente en masa](../bulk-connect/).
5. **Decide qué se bloquea.** Revisa las [reglas de mitigación](../../panel/mitigation-rules/) y las opciones de [hardening](../../plugin/hardening/) de la web.
6. **Decide a quién se avisa.** Configura las [notificaciones](../../panel/notifications/) para recibir las alertas por correo.

![Resumen del panel con datos de ejemplo: alertas del último día y de la semana, dominios y tendencia de alertas](../../../../assets/screens/es/overview.webp)

## Mira antes la demo

Puedes ver el panel con datos de ejemplo antes de instalar nada en un servidor. Necesitas Node.js 20 o posterior y git en tu ordenador:

```bash
git clone https://github.com/M4nuTCP/SIEM-Wordpress-Core.git
cd SIEM-Wordpress-Core
npm ci
npm run dev
```

Abre `http://localhost:8080/demo`. La demo no necesita backend ni cuenta, y no guarda nada de lo que hagas en ella.

## Por dónde seguir

- [Vista general del panel](../../panel/overview/): qué significa cada número de la primera pantalla.
- [Alertas](../../panel/alerts/): cómo leer una alerta y cerrarla.
- [Solución de problemas](../../troubleshooting/): qué hacer si una web no conecta o deja de informar.
