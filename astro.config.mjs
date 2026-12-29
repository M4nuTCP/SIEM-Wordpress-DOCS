// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Set SITE_URL and BASE_PATH to publish the site somewhere else, for example
// SITE_URL=https://docs.example.com BASE_PATH=/ npm run build
const site = process.env.SITE_URL ?? 'https://m4nutcp.github.io';
const base = process.env.BASE_PATH ?? '/SIEM-Wordpress-DOCS';

/** @param {string} label @param {string} es @param {string} slug */
const page = (label, es, slug) => ({ label, translations: { es }, slug });

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'SIEM WordPress',
      description:
        'Documentation for SIEM WordPress, the open-source security plugin and self-hosted panel for WordPress sites.',
      logo: { src: './src/assets/logo.svg', alt: '' },
      favicon: '/favicon.svg',
      customCss: ['./src/styles/custom.css'],
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        es: { label: 'Español', lang: 'es' },
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/M4nuTCP/SIEM-Wordpress-Core' },
      ],
      sidebar: [
        {
          label: 'Get started',
          translations: { es: 'Primeros pasos' },
          items: [
            page('Quickstart', 'Inicio rápido', 'get-started/quickstart'),
            page('Install the panel', 'Instalar el panel', 'get-started/install-panel'),
            page('Install the plugin', 'Instalar el plugin', 'get-started/install-plugin'),
            page('Connect a site', 'Conectar una web', 'get-started/connect-a-site'),
            page('Connect many sites', 'Conectar muchas webs', 'get-started/bulk-connect'),
            page('Reconnect a site', 'Reconectar una web', 'get-started/reconnect'),
          ],
        },
        {
          label: 'Panel',
          items: [
            page('Overview', 'Vista general', 'panel/overview'),
            page('Alerts', 'Alertas', 'panel/alerts'),
            page('Domains', 'Dominios', 'panel/domains'),
            page('Domain detail', 'Detalle de un dominio', 'panel/domain-detail'),
            page('Domain risk', 'Riesgo de dominios', 'panel/domain-risk'),
            page('Mitigation rules', 'Reglas de mitigación', 'panel/mitigation-rules'),
            page('Blocked IPs', 'IP bloqueadas', 'panel/blocked-ips'),
            page('Notifications', 'Notificaciones', 'panel/notifications'),
            page('Reports', 'Informes', 'panel/reports'),
            page('wp-admin access', 'Acceso a wp-admin', 'panel/wp-admin-access'),
            page('Users and roles', 'Usuarios y roles', 'panel/users-and-roles'),
            page('Account security', 'Seguridad de la cuenta', 'panel/account-security'),
          ],
        },
        {
          label: 'Plugin',
          items: [
            page('Dashboard', 'Panel del plugin', 'plugin/dashboard'),
            page('Alerts', 'Alertas', 'plugin/alerts'),
            page('Mitigation', 'Mitigación', 'plugin/mitigation'),
            page('Hardening', 'Hardening', 'plugin/hardening'),
            page('Synchronization', 'Sincronización', 'plugin/sync'),
            page('Storage', 'Almacenamiento', 'plugin/storage'),
            page('Settings', 'Ajustes', 'plugin/settings'),
            page('Compatibility', 'Compatibilidad', 'plugin/compatibility'),
          ],
        },
        {
          label: 'Alert catalog',
          translations: { es: 'Catálogo de alertas' },
          collapsed: true,
          items: [{ autogenerate: { directory: 'alerts' } }],
        },
        {
          label: 'Troubleshooting',
          translations: { es: 'Solución de problemas' },
          collapsed: true,
          items: [{ autogenerate: { directory: 'troubleshooting' } }],
        },
        {
          label: 'Reference',
          translations: { es: 'Referencia' },
          items: [
            page('Architecture', 'Arquitectura', 'reference/architecture'),
            page('Configuration', 'Configuración', 'reference/configuration'),
            page('Security model', 'Modelo de seguridad', 'reference/security-model'),
          ],
        },
      ],
    }),
  ],
});
