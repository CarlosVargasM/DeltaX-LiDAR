# Satellite data source

All satellite observations, including satellite-derived terrain, must originate from MRV or EarthEngine archives. The DEM consumer uses DELTAX_EARTHENGINE_API (browser global or CLI environment), POST /api/satellite/elevation. It does not query Open-Meteo for satellite-derived elevation. Retain native source provenance and missing values. Independent field measurements and other non-satellite sources remain independent. The central private service must be configured and mounted before live use.
