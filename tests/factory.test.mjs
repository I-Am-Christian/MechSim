import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,initExchange,factoryQuote,queueFabrication,claimFabrication,materialOrderQuote,orderMaterials,claimMaterials,localMarketStock,exchangeDay,factoryDailyIncome,factoryIncomeAt,sandboxDay,SYSTEMS,ammoPlant,ammoIndustryDay,ammoFactoryRecipe,resupplyPlan,resupply,ammoStock,ammoMarketKey,exchangeQuote,mech,AMMO} from '../mercenary-data.js';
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

test('regular factory daily rate matches the credits paid and excludes foreign territory',()=>{
 const s=campaign();s.bases[0].factory=3;
 assert.equal(factoryIncomeAt(s,SYSTEMS[0]),84);
 assert.equal(factoryDailyIncome(s).fixed,84);
 const before=s.credits;sandboxDay(s);assert.equal(s.credits-before,84);
 s.territory={0:'Foreign'};assert.equal(factoryDailyIncome(s).fixed,0);
});
test('ammo factory records actual production expenses and daily credit net',()=>{
 const s=campaign();s.bases[0].ammoFactory=1;
 const p=ammoPlant(s,0),q=ammoFactoryRecipe(s,p.key,0);
 p.enabled=true;p.autoSell=false;
 assert.ok(q.owned&&q.licensed);
 ammoIndustryDay(s);
 const d=factoryDailyIncome(s);
 assert.equal(d.ammoRecorded,1);assert.equal(d.ammoRevenue,0);
 assert.equal(d.ammoCost,q.credits);assert.equal(d.ammoNet,-q.credits);assert.equal(d.ammoAlloy,q.ore);
 s.day++;p.enabled=false;ammoIndustryDay(s);
 assert.equal(factoryDailyIncome(s).ammoNet,0);
});

test('limited-budget resupply spreads ammo across operational mechs without overspending',()=>{
 const s=campaign();s.squad=[mech('Scout','A','Pulse',''),mech('Scout','B','Pulse',''),mech('Scout','C','Pulse','')];
 for(const m of s.squad)m.ammoStock={left:0,right:0};
 const key=ammoMarketKey(s.squad[0],'left'),q=exchangeQuote(s,key);
 const cents=Math.round(q.buy*100);const count=Math.min(12,q.stock);
 assert.ok(count>=3);s.credits=count*cents/100;
 const plan=resupplyPlan(s);assert.equal(plan.rounds,count);
 const r=resupply(s);assert.ok(r.ok);assert.equal(r.rounds,count);assert.ok(s.credits>=0);
 const fills=s.squad.map(m=>ammoStock(m,'left'));assert.ok(fills.every(n=>n>0));assert.ok(Math.max(...fills)-Math.min(...fills)<=1);
 assert.ok(fills.every(n=>n<=AMMO.Pulse[1]));
});
