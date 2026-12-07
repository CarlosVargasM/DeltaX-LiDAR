import test from 'node:test';
import assert from 'node:assert/strict';
import {analyze} from '../analysis.mjs';
const p=(x,y,z)=>({x:String(x),y:String(y),z:String(z)});
test('same anchor creates matching cells despite different survey bounds',()=>{
 const a=analyze([p(11,11,5),p(19,19,7)],10,[0,0]);
 const b=analyze([p(12,12,8),p(18,18,9)],10,[0,0]);
 assert.deepEqual(a.rows[0].slice(0,3),b.rows[0].slice(0,3));
 assert.deepEqual(a.gridOrigin,[0,0]);assert.equal(a.rows[0][6],6);
 assert.throws(()=>analyze([p(11,11,5)],undefined,[0,0]),/fijo/);
 assert.throws(()=>analyze([],10,[0,0]),/No hay/);
});
