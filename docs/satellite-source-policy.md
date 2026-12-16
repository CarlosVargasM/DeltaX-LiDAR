# Satellite terrain source

The terrain viewer reads the existing native Copernicus GLO30 archive export in DeltaX-EarthEngine's shared-satellite-archive branch. No additional server, API token, external elevation request or acquisition. The currently published data is limited to the three public Panama parks, preserving native grid, validity, value and original asset. Outside stored polygons or missing cells return null. Original SQL remains in EarthEngine. Ground observations and other independent sources are unchanged.
