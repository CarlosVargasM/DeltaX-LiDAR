import {sampleGrid,elevation} from '../dem.mjs';import {terrainCells,distribution} from '../topography.mjs';import {writeFile} from 'node:fs/promises';
const result=[];
for(const [country,lat,lon] of [['SLV',13.77,-88.2],['PER',-6.77,-79.84],['DOM',18.81,-71.23],['PAN',8.6,-80]]){
 try{const r=await elevation(sampleGrid(lat,lon,100));const cells=terrainCells(r.points);const d=distribution(cells);if(!d.validHa)throw Error('No valid topographic cell');result.push({country,source:r.url,at:r.at,area:d,cells:cells.map(({corners,...p})=>p)})}catch(e){result.push({country,error:String(e)})}}
await writeFile('topography-live.json',JSON.stringify(result,null,2));console.log(JSON.stringify(result.map(r=>({country:r.country,area:r.area,error:r.error})),null,2));if(result.some(r=>r.error))process.exitCode=1;
