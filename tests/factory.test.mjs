import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,initExchange,factoryQuote,queueFabrication,claimFabrication,materialOrderQuote,orderMaterials,claimMaterials,localMarketStock,exchangeDay} from '../mercenary-data.js';
function campaign(){const s=fresh();s.allegiance='Union';s.credits=100000;s.ore=1000;s.bases[0]={factory:1};return s;}
test('factory preserves valid licensed components and deducts quoted cost',()=>{
 const s=campaign(),design={frames:{core:'Striker'},left:'Autocannon',right:'Pulse'},q=factoryQuote(s,'Scout',design),before=s.credits,alloy=s.ore;
 assert.ok(q.blueprint&&q.valid);assert.equal(queueFabrication(s,'Scout',design),null);
 assert.equal(s.credits,before-q.credits);assert.equal(s.ore,alloy-q.ore);
 const j=initExchange(s).jobs[0];assert.deepEqual(j.design,q.design);
 assert.match(queueFabrication(s,'Scout',design),/occupied/i);
 j.status='ready';assert.equal(claimFabrication(s,j.id),null);assert.equal(s.squad.at(-1).left,'Autocannon');assert.equal(s.squad.at(-1).frames.core,'Striker');
});
test('locked and incompatible parts cannot be fabricated',()=>{
 const s=campaign();assert.equal(factoryQuote(s,'Scout',{frames:{core:'Tank'}}).valid,false);
 assert.ok(queueFabrication(s,'Scout',{frames:{core:'Titan'}}));
 assert.equal(initExchange(s).jobs.length,0);
});
test('alloy order reserves supplier stock, delivers after campaign time, collects exactly once',()=>{
 const s=campaign(),key='commodity:alloy',stock=localMarketStock(s,key),q=materialOrderQuote(s,key,0,5),before=s.credits,ore=s.ore;
 assert.ok(q.ok);assert.equal(orderMaterials(s,key,0,5),null);assert.equal(localMarketStock(s,key),stock-5);assert.equal(s.credits,before-q.total);assert.equal(s.ore,ore);
 const o=initExchange(s).materialOrders[0];assert.ok(claimMaterials(s,o.id));s.day=o.ready;exchangeDay(s);assert.equal(o.status,'ready');
 assert.equal(claimMaterials(s,o.id),null);assert.equal(s.ore,ore+5);assert.ok(claimMaterials(s,o.id));
});
test('freight cannot be placed without a friendly factory or sufficient stock',()=>{
 const s=campaign();assert.equal(materialOrderQuote(s,'commodity:alloy',0,501).ok,false);delete s.bases[0].factory;
 assert.ok(orderMaterials(s,'commodity:alloy',0,5));assert.equal(initExchange(s).materialOrders.length,0);
});
