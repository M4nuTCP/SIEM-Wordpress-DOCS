---
title: "Subida de PHP sospechoso"
description: "Qué hacer si alguien sube un archivo PHP peligroso a tu web y cómo funciona la cuarentena."
sidebar:
  order: 5
---

Alguien ha subido un archivo que puede ejecutar código en tu servidor. La alerta se llama **Suspicious PHP File Uploaded to Uploads Directory** y siempre es crítica.

## Cuándo salta

Un archivo subido a través de WordPress tiene extensión PHP, contiene código PHP y muestra señales de ser malicioso. El plugin no ve los archivos que llegan por FTP o SSH.

Además, actúa solo. Prohíbe ejecutar PHP en la carpeta uploads y comprueba que el servidor obedece. Si no obedece, mueve el archivo a cuarentena.

## Por qué importa

Uploads es para imágenes y documentos. Un archivo PHP ahí suele ser una puerta trasera: quien lo ha puesto puede controlar la web.

![Detalle de la alerta en el panel con el estado, la web, la IP del atacante y la evidencia del archivo subido](../../../../assets/screens/es/alert-detail.webp)

## Qué hacer ahora

1. Abre la alerta en el panel. **Evidencia del archivo** muestra cómo se llama y dónde está.
2. No abras el archivo en el navegador. Si está en cuarentena, pulsa **Eliminar archivo**. No se puede deshacer. Si no lo está, bórralo por FTP.
3. Averigua qué usuario o plugin lo subió. Cambia la contraseña de ese usuario y cierra sus sesiones.
4. Actualiza todo y borra los plugins que no uses.
5. Busca otros archivos, [usuarios](../user-changes/) y [plugins](../plugin-changes/) nuevos del mismo día. Si los hay, pide ayuda para limpiar la web o restaura una copia anterior a ese día.

Si tu servidor usa Nginx, pide a tu alojamiento que prohíba PHP en `wp-content/uploads`.

## Cuándo es una falsa alarma

Un programador que subió un script a propósito. Confírmalo antes con él. Después puedes pulsar **Restaurar archivo**, aunque el mejor sitio para ese código es un plugin.

Tipo de alerta: `php_file_uploaded`. MITRE ATT&CK: [T1505.003](https://attack.mitre.org/techniques/T1505/003/).
