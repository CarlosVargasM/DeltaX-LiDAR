# DeltaX-LiDAR
rocesamiento y visualización 3D de terrenos agrícolas con LiDAR y modelos de elevación. La primera versión usa conjuntos de prueba abiertos o sintéticos y registra la fuente y resolución de cada escena.

## Aplicación

Desde este directorio ejecuta `python3 -m http.server 8150` y abre `http://localhost:8150`. Selecciona el país y carga un CSV UTF-8 con los encabezados `x,y,z`. Los archivos se procesan en el navegador.

La ficha JSON de trazabilidad registra país, referencia y fecha de fuente declaradas, conteos y huellas SHA-256 del archivo de entrada y del CSV exportado. La ficha se genera localmente en HTTPS o localhost. Conserva ambos archivos junto con la ficha para verificar el análisis.
