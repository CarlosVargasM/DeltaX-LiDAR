// Finite differences over the existing regular DEM sample lattice.
// Areas are nominal sample-cell areas, not cadastral parcel areas.
export function terrainCells(points){
 const xs=[...new Set(points.map(p=>p.x))].sort((a,b)=>a-b),ys=[...new Set(points.map(p=>p.y))].sort((a,b)=>a-b);
 if(xs.some(x=>!Number.isFinite(x))||ys.some(y=>!Number.isFinite(y)))throw Error('Malla inválida');
 const key=(x,y)=>JSON.stringify([x,y]),lookup=new Map(points.map(p=>[key(p.x,p.y),p]));
 if(lookup.size!==points.length)throw Error('Muestras duplicadas');
 const cells=[];
 for(let j=0;j<ys.length-1;j++)for(let i=0;i<xs.length-1;i++){
  const x=xs[i],y=ys[j],dx=xs[i+1]-x,dy=ys[j+1]-y;
  const corners=[[x,y],[x+dx,y],[x+dx,y+dy],[x,y+dy]].map(([a,b])=>lookup.get(key(a,b)));
  const cell={x,y,dx,dy,ha:dx*dy/10000,corners,slopeDeg:null,slopePct:null,aspectDeg:null};
  if(corners.every(p=>p&&Number.isFinite(p.z))){
   const [sw,se,ne,nw]=corners.map(p=>p.z);
   const east=(se+ne-sw-nw)/(2*dx),north=(nw+ne-sw-se)/(2*dy);
   const grade=Math.hypot(east,north);
   cell.slopePct=grade*100;cell.slopeDeg=Math.atan(grade)*180/Math.PI;
   // Aspect: downslope azimuth clockwise from north; flat = no direction.
   cell.aspectDeg=grade===0?null:(Math.atan2(-east,-north)*180/Math.PI+360)%360;
  }
  cells.push(cell);
 }
 return cells;
}
export function distribution(cells,breaks=[]){
 if(!Array.isArray(breaks)||breaks.some((v,i)=>!Number.isFinite(v)||v<=0||v>=90||(i&&v<=breaks[i-1])))throw Error('Límites de pendiente deben ser crecientes, entre 0 y 90°');
 const edges=[0,...breaks,90],bins=edges.slice(0,-1).map((min,i)=>({min,max:edges[i+1],ha:0,cells:0}));
 let missingHa=0,totalHa=0;
 for(const c of cells){totalHa+=c.ha;if(!Number.isFinite(c.slopeDeg)){missingHa+=c.ha;continue}
  const b=bins.find((b,i)=>c.slopeDeg>=b.min&&(c.slopeDeg<b.max||(i===bins.length-1&&c.slopeDeg===b.max)));
  if(!b)throw Error('Pendiente inválida');b.ha+=c.ha;b.cells++;
 }
 return {bins,missingHa,totalHa,validHa:totalHa-missingHa};
}
export function centralProfile(points,axis){if(!['east','north'].includes(axis))throw Error('Eje inválido');const k=axis==='east'?'x':'y',fixed=axis==='east'?'y':'x';return points.filter(p=>p[fixed]===0).sort((a,b)=>a[k]-b[k]).map(p=>({distance:p[k],z:p.z}));}
