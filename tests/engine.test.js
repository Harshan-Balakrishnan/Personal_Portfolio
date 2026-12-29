import test from 'node:test';
import assert from 'node:assert/strict';
import {fit,sample,jsSlope,loadEngine} from '../lab-engine.js';
test('exact linear fit',()=>assert.deepEqual(fit([[1,2],[2,4],[3,6]]),{slope:2,intercept:0,r2:1}));
test('outlier changes the estimated slope',()=>assert.ok(fit(sample(30,true)).slope<fit(sample(30,false)).slope));
test('invalid input',()=>{assert.throws(()=>fit([[1,2],[1,4]]),RangeError);assert.throws(()=>sample(-1,false),RangeError);assert.throws(()=>fit([[1,Infinity],[2,3]]),RangeError)});
test('constant response has undefined r2',()=>assert.equal(fit([[1,2],[2,2]]).r2,null));
test('fallback works without a WASM asset',async()=>{const engine=await loadEngine();assert.equal(engine.name,'JavaScript fallback');assert.equal(engine.slope,jsSlope)});
