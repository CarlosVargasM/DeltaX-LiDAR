import test from 'node:test';import assert from 'node:assert/strict';import {terrainCells,distribution,centralProfile} from '../topography.mjs';
const grid=(f)=>[-100,0,100].flatMap(y=>[-100,0,100].map(x=>({x,y,z:f(x,y)})));
test('plane rising east: slope 45 degrees, downhill west, four hectares',()=>{const c=terrainCells(grid(x=>x+200));assert.equal(c.length,4);for(const p of c){assert.equal(p.slopeDeg,45);assert.equal(p.slopePct,100);assert.equal(p.aspectDeg,270)}assert.equal(distribution(c,[30,60]).bins[1].ha,4)});
test('flat and missing not assigned an aspect or class',()=>{const c=terrainCells(grid((x,y)=>x===-100&&y===-100?null:5));assert.equal(c[0].slopeDeg,null);assert.equal(c[1].aspectDeg,null);assert.equal(distribution(c).missingHa,1);assert.equal(distribution(c).validHa,3);assert.throws(()=>distribution(c,[20,10]))});
test('profiles are ordered and preserve missing',()=>{assert.deepEqual(centralProfile(grid((x,y)=>y===0?null:y),'north').map(p=>p.z),[-100,null,100])});
