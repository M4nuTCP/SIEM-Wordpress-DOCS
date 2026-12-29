<p align="center">
  <img src="public/favicon.svg" alt="" width="84" height="84">
</p>

<h1 align="center">SIEM WordPress Docs</h1>

<p align="center">
  How to install and use SIEM WordPress, in English and Spanish.
</p>

<p align="center">
  <a href="LICENSE"><img alt="License: CC BY 4.0" src="https://img.shields.io/badge/license-CC%20BY%204.0-0f766e"></a>
  <img alt="Astro Starlight" src="https://img.shields.io/badge/site-Astro%20Starlight-334155">
  <img alt="Languages: English and Spanish" src="https://img.shields.io/badge/languages-EN%20%C2%B7%20ES-334155">
</p>

<p align="center">
  <a href="https://m4nutcp.github.io/SIEM-Wordpress-DOCS/"><b>Read the docs</b></a> ·
  <a href="https://github.com/M4nuTCP/SIEM-Wordpress-Core">Panel</a> ·
  <a href="https://github.com/M4nuTCP/SIEM-Wordpress-Plugin">Plugin</a>
</p>

![Home page of the documentation](.github/images/home.webp)

SIEM WordPress watches many WordPress sites from one self-hosted panel. It has two parts: a **plugin** on each site and a **panel** that you host. This repository holds the guides for both.

## Read it

| | English | Español |
|---|---|---|
| Install it | [Get started](https://m4nutcp.github.io/SIEM-Wordpress-DOCS/get-started/quickstart/) | [Primeros pasos](https://m4nutcp.github.io/SIEM-Wordpress-DOCS/es/get-started/quickstart/) |
| Use the panel | [Panel](https://m4nutcp.github.io/SIEM-Wordpress-DOCS/panel/overview/) | [Panel](https://m4nutcp.github.io/SIEM-Wordpress-DOCS/es/panel/overview/) |
| Use the plugin | [Plugin](https://m4nutcp.github.io/SIEM-Wordpress-DOCS/plugin/dashboard/) | [Plugin](https://m4nutcp.github.io/SIEM-Wordpress-DOCS/es/plugin/dashboard/) |
| Understand an alert | [Alerts](https://m4nutcp.github.io/SIEM-Wordpress-DOCS/alerts/) | [Alertas](https://m4nutcp.github.io/SIEM-Wordpress-DOCS/es/alerts/) |
| Fix a problem | [Troubleshooting](https://m4nutcp.github.io/SIEM-Wordpress-DOCS/troubleshooting/) | [Problemas](https://m4nutcp.github.io/SIEM-Wordpress-DOCS/es/troubleshooting/) |

![A guide with a screenshot of the panel](.github/images/guide.webp)

## Run the site

**You need** Node.js 22.12 or later.

```bash
git clone https://github.com/M4nuTCP/SIEM-Wordpress-DOCS.git
cd SIEM-Wordpress-DOCS
npm ci
npm run dev
```

Open <http://localhost:4321/SIEM-Wordpress-DOCS/>. To publish it on your own address, set `SITE_URL` and `BASE_PATH` before `npm run build` and upload `dist/`.

## Contributing

Every page exists in both languages: change `src/content/docs/<page>.md` and `src/content/docs/es/<page>.md` together. Use invented names and `.example` domains in texts and screenshots.

## License

Text and images: [CC BY 4.0](LICENSE).

WordPress is a registered trademark of the WordPress Foundation. This project is not affiliated with it or endorsed by it.
