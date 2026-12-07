# DeltaX-LiDAR
Procesamiento y visualización 3D de terrenos agrícolas con LiDAR y modelos de elevación. La primera versión usa conjuntos de prueba abiertos o sintéticos y registra la fuente y resolución de cada escena.

## Aplicación

Desde este directorio ejecuta `python3 -m http.server 8150` y abre `http://localhost:8150`. Selecciona el país y carga un CSV UTF-8 con los encabezados `x,y,z`. Los archivos se procesan en el navegador.

La ficha JSON de trazabilidad registra país, referencia y fecha de fuente declaradas, conteos y huellas SHA-256 del archivo de entrada y del CSV exportado. La ficha se genera localmente en HTTPS o localhost. Conserva ambos archivos junto con la ficha para verificar el análisis.

Para usar la misma resolución en varios levantamientos, indica el lado de celda en metros. Si dejas el campo vacío, se calcula automáticamente a partir de la extensión del archivo. Las celdas se anclan al mínimo X e Y de cada archivo. La ficha registra el lado aplicado y el sistema de coordenadas declarado. La aplicación conserva las coordenadas de entrada.

## Cuadrícula común para comparaciones temporales

Se puede declarar origen fijo X/Y y lado de celda en metros. La ficha conserva ambos valores y el CRS declarado. Para comparar levantamientos, usar el mismo CRS, datum vertical, resolución y origen. Si no se indica origen, se conserva el método original. Esta mejora alinea celdas, no registra ni alinea automáticamente nubes de puntos y no identifica suelo, árboles ni biomasa. Pruebas: `node --test tests/grid-origin.test.mjs`. Pendiente ejecución y validación de levantamientos reales.
