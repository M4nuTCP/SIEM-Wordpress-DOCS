---
title: "Almacenamiento"
description: "Elige si el plugin guarda la lista de direcciones bloqueadas en un archivo o en la base de datos."
---

El plugin necesita su lista de direcciones bloqueadas en cada visita. Esta página te dice dónde está guardada y te deja moverla. La protección está activa en los dos sitios. Ábrela en **SIEM WordPress → Storage**.

![Página Estado del almacenamiento con el modo actual, la carpeta y los botones para probarla o cambiar de modo](../../../../assets/screens/es/plugin-storage.webp)

## Los modos

| Modo | Qué significa |
|---|---|
| **Disco (preferido)** | La lista es un archivo dentro de `wp-content/uploads/siem-wordpress-data`. Es lo más rápido. Si la carpeta deja de admitir escritura, el plugin usa la base de datos y te avisa |
| **Base de datos (respaldo)** | La lista está en la base de datos de WordPress. Elígelo si tu alojamiento no deja que el plugin escriba archivos |
| **Automático (antiguo)** | Instalaciones antiguas. Prueba primero el disco y después la base de datos. Elige uno de los otros dos |

Eliges entre los dos primeros al conectar la web. Las credenciales de la conexión están siempre en la base de datos.

## Volver al disco después de arreglar la carpeta

1. Mira **¿Se puede escribir en el disco?**. Si dice que no, sigue los pasos de [El plugin usa la base de datos](../../troubleshooting/database-fallback/).
2. Pulsa **Volver a probar los permisos del disco**.
3. Cuando la luz esté verde, pulsa **Intentar devolver los datos al disco**.

## Cambiar de modo

Pulsa **Cambiar al modo disco** o **Cambiar al respaldo en la base de datos**. El plugin mueve la lista por ti, y no te deja pasar al disco si no puede escribir en la carpeta.

## Si tu servidor usa Nginx

El plugin protege sus carpetas con archivos `.htaccess`, que Nginx no lee. Pide a tu alojamiento que impida el acceso web a `/wp-content/uploads/siem-wordpress-data/` y `/wp-content/siem-wordpress-data/`.
