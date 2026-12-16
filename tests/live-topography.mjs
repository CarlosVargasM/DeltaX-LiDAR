import {sampleGrid,elevation,DEM_ARCHIVE} from '../dem.mjs';
import {terrainCells,distribution} from '../topography.mjs';
import {writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const response=await fetch(DEM_ARCHIVE);assert.ok(response.ok);
const archive=await response.json();
const fetcher=async()=>({ok:true,json:async()=>archive});
const result=[];
for(const [id,lat,lon] of [['PA-PNM-01',8.98477571,-79.54280758454546],['PA-ANCON-01',8.956652420376175,-79.55005529184949],['PA-BIOMUSEO-01',8.931909903448274,-79.54458132413794]]){
 try{const r=await elevation(sampleGrid(lat,lon,90,3),fetcher);assert.ok(r.points.some(p=>p.nativeCell?.territory===id),'No native coverage');const cells=terrainCells(r.points);const d=distribution(cells);assert.ok(d.validHa>0,'No valid topographic cell');result.push({id,source:r.url,area:d})}catch(e){result.push({id,error:String(e)})}}
for(const [country,lat,lon] of [['SLV',13.77,-88.2],['PER',-6.77,-79.84],['DOM',18.81,-71.23],['PAN-outside',8.6,-80]]){
 const r=await elevation(sampleGrid(lat,lon,100),fetcher);assert.ok(r.points.every(p=>p.z===null),'Unexpected elevation outside archive coverage');result.push({country,status:'outside_archive_coverage_verified'})}
await writeFile('topography-live.json',JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));if(result.some(r=>r.error))process.exitCode=1;
