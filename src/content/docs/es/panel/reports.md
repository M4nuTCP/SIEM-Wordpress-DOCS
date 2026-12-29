---
title: Informes
description: "Crea un informe de seguridad de tus webs en PDF o HTML, o prográmalo para que llegue por correo."
---
Un informe resume la seguridad de una o varias webs durante un periodo. Puedes descargarlo o hacer que le llegue a tu cliente por correo cada cierto tiempo.

![Pestaña Automatización con dos informes programados activos y uno en pausa](../../../../assets/screens/es/report-automations.webp)

## Preparar una plantilla

La plantilla decide qué contiene el informe y qué aspecto tiene.

1. Ve a **Informes** → **Plantillas** y pulsa **Nueva plantilla**.
2. Escribe el nombre, el idioma y los datos de la portada. Puedes añadir tu logo en PNG, JPG o SVG, de hasta 2 MB.
3. Elige las secciones y el pie de página.
4. Pulsa **Guardar plantilla**.

## Crear un informe ahora

1. Abre **Generar** y elige la plantilla, las webs, el periodo y el formato, PDF o HTML.
2. Pulsa **Generar** para descargarlo, o **Generar y guardar** para dejar además una copia en **Informes guardados**.

## Programarlo

Necesitas una [cuenta SMTP](../notifications/).

1. Abre **Automatización** y pulsa **Nueva automatización**. Para preparar muchas a la vez, usa **Creación masiva**.
2. Elige la plantilla, las webs, cada cuánto se envía y qué periodo abarca.
3. Elige la cuenta SMTP y añade los destinatarios.
4. Compruébalo con **Vista previa** y **Envío de prueba**, y guarda.

Las horas son las de la España peninsular (Europe/Madrid). Puedes pausar una automatización o usar **Enviar ahora** cuando quieras.

## Comprobar que se ha enviado

**Envíos** muestra el último envío y el próximo en **Vista por dominio**, y todos los anteriores en **Historial de envíos**. Si alguno ha fallado, vuelve a probar la cuenta SMTP.

:::caution
Al eliminar una plantilla también se eliminan las automatizaciones que la usan.
:::
