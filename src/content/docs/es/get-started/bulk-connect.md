---
title: Conectar muchas webs
description: Instala el plugin y conecta de una vez todas las webs WordPress de un servidor, con el script del panel.
---

Si un servidor aloja varias webs WordPress, el panel puede escribir un script que instala el plugin y las conecta todas. Tú pegas los comandos en el terminal de ese servidor.

**El servidor necesita** bash, [WP-CLI](https://wp-cli.org/), `curl` o `wget`, y `sha256sum` o `shasum`. Ejecuta los comandos como root o como el usuario dueño de las webs.

1. En **Gestión de Dominios**, pulsa **Añadir en masa**.
2. **Detectar WordPress.** Copia el comando, ejecútalo en el servidor y pega su resultado en el panel. Lista las instalaciones que hay en `/home` y `/var/www` y no cambia nada.
3. **Seleccionar webs.** Elige las que quieres conectar y, si quieres, una plantilla para todas.
4. **Comprobación previa.** Ejecuta el segundo comando y pega el resultado. Solo siguen las webs marcadas con `[OK]`.
5. **Instalar y emparejar.** Pulsa **Generar clave**, copia el **Comando de instalación y emparejado** y ejecútalo.
6. Mira los contadores **Conectadas**, **Errores** y **Saltadas**. Cuando acabe, pulsa **Finalizar y revocar clave**.

El script descarga el plugin una vez y comprueba que el archivo es el publicado. Si la comprobación falla, se para sin tocar ninguna web. Si falla una web, sigue con la siguiente. Con **Reintentar webs con error** puedes repetirlo solo para esas.

Las webs que ya están conectadas no se vuelven a conectar: el panel las muestra como **Saltadas**.

:::caution
Mientras vale, la clave permite añadir webs a tu organización. Dura 24 horas como máximo, sirve solo para el número de webs que has elegido y se revoca al salir del asistente. No la guardes en un archivo ni en un tique.
:::

## Sin el script

Si el plugin ya está instalado y tiene la dirección del backend, puedes conectar una web con la misma clave:

```bash
wp siem-wordpress connect --pairing-key=<clave>
```

| Opción | Efecto |
|---|---|
| `--dry-run` | Comprueba la web y no cambia nada |
| `--force` | Vuelve a vincular una web que ya tiene conexión |
| `--allow-db-fallback` | Guarda los datos del firewall en la base de datos si no se puede escribir en la carpeta |
| `--public-ip-whitelist=<ip>` | Añade una dirección IP a la lista blanca de la web |
