// Read the central EarthEngine public-parks projection; never acquire from NASA.
export const LIDAR_ARCHIVE="https://raw.githubusercontent.com/CarlosVargasM/DeltaX-EarthEngine/shared-satellite-archive/data/lidar-panama.json";
const IDS=["PA-PNM-01","PA-ANCON-01","PA-BIOMUSEO-01"];
const PRODUCTS=["GEDI_L2A_V2","GEDI_L2B_V2","GEDI_L4A_V3","ATL08_V7"];
export async function loadNativeLidar(fetcher=fetch){
 const r=await fetcher(LIDAR_ARCHIVE,{redirect:"error"});
 if(r.status===404)return null;
 if(!r.ok)throw Error("Archivo LiDAR EarthEngine HTTP "+r.status);
 const d=await r.json();
 if(d.source!=="DeltaX-EarthEngine"||d.original_source!=="NASA Earthdata"||d.kind!=="native_lidar_map_projection"||d.type!=="FeatureCollection"||!Array.isArray(d.features))throw Error("Origen LiDAR no autorizado");
 if(IDS.some(t=>!d.territories?.[t]||PRODUCTS.some(p=>!d.counts?.[t]?.[p])))throw Error("Cobertura de archivo no declarada");
 for(const f of d.features){
  const xy=f.geometry?.coordinates,a=f.properties;
  if(f.geometry?.type!=="Point"||!Array.isArray(xy)||xy.length!==2||!xy.every(Number.isFinite)||Math.abs(xy[0])>180||Math.abs(xy[1])>90||!IDS.includes(a?.territory)||!PRODUCTS.includes(a?.product))throw Error("Registro LiDAR inválido");
 }
 return d;
}
export function lidarLabel(f){
 const a=f.properties;
 return [a.product,a.territory,a.subindex>=0?"Geosegmento 20 m":"Centro nativo",a.granule_start??"Fecha no informada",a.granule,a.beam].join(" · ");
}
