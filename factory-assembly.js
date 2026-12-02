import {CHASSIS,WEAPONS,FRAME_SLOTS,FRAME_PROFILES,SYSTEMS,chassis,weapon,chassisUnlocked,weaponUnlocked,frameMobility,frameCooling,factoryQuote,queueFabrication,claimFabrication,initExchange,owner,lanceCapacity,exchangeQuote,exchangeCatalogue,exchangeSuppliers,exchangeItem,cargoOwned,materialOrderQuote,orderMaterials,claimMaterials} from './mercenary-data.js?v=ammo-industry-1';
const money=n=>'₡'+Number(n).toLocaleString(undefined,{maximumFractionDigits:2});
const elem=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
const add=(p,tag,cls,text)=>{const e=elem(tag,cls,text);p.append(e);return e};
const btn=(p,text,fn,disabled=false)=>{const b=add(p,'button','',text);b.type='button';b.onclick=fn;b.disabled=disabled;return b};
const drafts=new WeakMap();
const slotNames={...FRAME_SLOTS,weaponLeft:'Left weapon',weaponRight:'Right weapon'};
export function mountFactory(host,s,{go,commit}){
 let draft=drafts.get(s)||{id:CHASSIS.find(c=>chassisUnlocked(s,c.id))?.id||'Scout',frames:{},left:'Pulse',right:'Pulse',slot:'core',material:'commodity:alloy',source:null,qty:20};
 drafts.set(s,draft);const ex=initExchange(s),sys=SYSTEMS[s.system],fac=!sys.tradeHub&&owner(s,sys)===s.allegiance?(s.bases?.[sys.id]?.factory||0):0,active=ex.jobs.filter(j=>j.system===sys.id&&j.status==='building').length;
 const top=add(host,'div','fa-top');add(top,'span','fa-kicker','ENGINEERING / ASSEMBLY BAY');add(top,'strong','',' '+sys.name+'  ·  '+active+'/'+fac+' production lines');btn(top,'Manage factories',()=>go('Outposts'));btn(top,'Market',()=>go('Shop'));
 const layout=add(host,'section','fa-layout'),left=add(layout,'aside','fa-panel'),stage=add(layout,'div','fa-stage'),right=add(layout,'aside','fa-panel');
 add(left,'h3','','CHASSIS BLUEPRINT');const select=add(left,'select','');select.setAttribute('aria-label','Chassis blueprint');
 for(const c of CHASSIS){const o=new Option(c.name+(chassisUnlocked(s,c.id)?'':' · LOCKED'),c.id);select.append(o)}select.value=draft.id;
 const title=add(left,'h2','',''),baseStats=add(left,'div','fa-stats');add(left,'h3','','ASSEMBLY SLOTS');const slots=add(left,'div','fa-slots');
 const stageHead=add(stage,'div','fa-stage-head');const designation=add(stageHead,'strong','','');add(stageHead,'small','','LIVE DESIGN PREVIEW');
 const viewport=add(stage,'div','fa-viewport');viewport.setAttribute('aria-label','Mech assembly model');const fallback=add(viewport,'div','fa-fallback','Loading 3D model…');
 const viewBar=add(stage,'div','fa-viewbar');add(viewBar,'small','','DRAG TO ROTATE · SCROLL TO ZOOM');let resetView=()=>{};btn(viewBar,'Reset view',()=>resetView());
 const chooser=add(stage,'section','fa-chooser');const chooserTitle=add(chooser,'h3','','');const choices=add(chooser,'select','');choices.setAttribute('aria-label','Selected component blueprint');const detail=add(chooser,'p','fa-muted');
 add(right,'h3','','PRODUCTION ESTIMATE');const bill=add(right,'div','fa-bill');const build=btn(right,'START FABRICATION',()=>commit(queueFabrication(s,draft.id,draft),'Factory order accepted'));build.className='fa-build primary';const reason=add(right,'p','fa-muted');
 const supply=add(right,'section','fa-supply');add(supply,'h3','','MATERIAL STOCK');const stock=add(supply,'strong','');const buyShort=btn(supply,'Order missing alloy',()=>{draft.material='commodity:alloy';draft.qty=Math.max(1,factoryQuote(s,draft.id,draft).ore-s.ore);mat.value=draft.material;qty.value=draft.qty;refreshSuppliers();proc.scrollIntoView({block:'nearest',behavior:'smooth'})});
 const proc=add(host,'section','fa-procurement');add(proc,'h3','','SUPPLY CONTRACTS');add(proc,'p','fa-muted','Buy from accessible planetary suppliers at their actual market prices. Freight takes campaign days and must be collected at this destination.');
 const orderRow=add(proc,'div','fa-order-grid');const field=(p,label)=>{const e=add(p,'label','fa-field');add(e,'span','',label);return e};
 const mat=add(field(orderRow,'Material'),'select','');for(const i of exchangeCatalogue().filter(i=>i.kind==='salvage'||i.kind==='commodity'&&['alloy','goods'].includes(i.id)))mat.append(new Option(i.name,i.key));mat.value=draft.material;
 const supplier=add(field(orderRow,'Supplier'),'select',''),qty=add(field(orderRow,'Quantity'),'input','');qty.type='number';qty.min='1';qty.max='500';qty.step='1';qty.value=draft.qty;
 const order=btn(orderRow,'DISPATCH ORDER',()=>{draft.qty=Number(qty.value);draft.source=Number(supplier.value);commit(orderMaterials(s,mat.value,draft.source,draft.qty),'Material freight dispatched')});order.className='primary';
 const quote=add(proc,'div','fa-quote');const supplierInfo=add(proc,'div','fa-supplier-info');
 const queues=add(host,'section','fa-queues');add(queues,'h3','','PRODUCTION & FREIGHT QUEUE');
 const configName=k=>k==='weaponLeft'?weapon(draft.left).name:k==='weaponRight'?weapon(draft.right).name:chassis(draft.frames[k]||draft.id).name;
 let draw=()=>{};
 function refresh(){
  const c=chassis(draft.id),q=factoryQuote(s,draft.id,draft);title.textContent=c.name;designation.textContent=c.name.toUpperCase()+' / '+c.kind.toUpperCase();
  baseStats.replaceChildren();for(const [label,value] of [['BASE HULL',c.hp],['MOBILITY',(c.speed*frameMobility({id:c.id,frames:draft.frames})).toFixed(1)],['COOLING',Math.round(frameCooling({id:c.id,frames:draft.frames})*100)+'%']]){const n=add(baseStats,'div','');add(n,'small','',label);add(n,'strong','',value)}
  slots.replaceChildren();for(const [k,label] of Object.entries(slotNames)){const b=btn(slots,'',()=>{draft.slot=k;refresh()});b.setAttribute('aria-pressed',String(k===draft.slot));add(b,'small','',label.toUpperCase());add(b,'strong','',configName(k))}
  const isWeapon=draft.slot.startsWith('weapon'),side=draft.slot==='weaponLeft'?'left':'right';chooserTitle.textContent='CONFIGURE '+slotNames[draft.slot].toUpperCase();choices.replaceChildren();
  if(isWeapon){for(const w of WEAPONS){const o=new Option(w.name+(weaponUnlocked(s,w.id)?'':' · LOCKED'),w.id);o.disabled=!weaponUnlocked(s,w.id);choices.append(o)}choices.value=draft[side];const w=weapon(draft[side]);detail.textContent=w.dmg+' damage · '+w.range+' range · '+w.heat+' heat per shot'}
  else{for(const f of CHASSIS.filter(f=>f.kind===c.kind)){const o=new Option(f.name+(f.id===c.id?' · STANDARD':chassisUnlocked(s,f.id)?'':' · LOCKED'),f.id);o.disabled=f.id!==c.id&&!chassisUnlocked(s,f.id);choices.append(o)}choices.value=draft.frames[draft.slot]||draft.id;const f=choices.value;detail.textContent=f===c.id?'Standard component included in base fabrication.':'Licensed alternate component. Its cost, alloy and performance are included in this order.'}
  choices.onchange=()=>{if(isWeapon)draft[side]=choices.value;else if(choices.value===draft.id)delete draft.frames[draft.slot];else draft.frames[draft.slot]=choices.value;refresh()};
  bill.replaceChildren();for(const [k,v] of [['Credits',money(q.credits)],['Alloy',q.ore+' units'],['Lead time',q.days+' days'],['Blueprint',q.blueprint?'Licensed':'Locked'],['Local lines',active+'/'+fac]]){const row=add(bill,'div','');add(row,'span','',k);add(row,'strong','',v)}
  reason.textContent=!q.blueprint?'Acquire the required blueprint first.':!fac?'Build a factory in your own territory.':active>=fac?'All fabrication lines are occupied.':s.credits<q.credits?'Insufficient credits.':s.ore<q.ore?'Missing '+(q.ore-s.ore)+' alloy.':'All requirements met. Delivery on campaign day '+(s.day+q.days)+'.';
  build.disabled=!q.valid||!q.blueprint||!fac||active>=fac||s.credits<q.credits||s.ore<q.ore;
  stock.textContent=s.ore+' / '+q.ore+' alloy available';buyShort.disabled=!fac||s.ore>=q.ore;draw();
 }
 select.onchange=()=>{draft.id=select.value;draft.frames={};refresh()};
 function refreshQuote(){
  const n=Number(qty.value),source=supplier.value===''?-1:Number(supplier.value),q=materialOrderQuote(s,mat.value,source,n);quote.replaceChildren();
  if(q.total!=null){for(const [k,v] of [['Material',money(q.goods)],['Freight',money(q.freight)],['Total',money(q.total)],['Arrival','Day '+q.ready+' · '+q.days+' days']]){const r=add(quote,'div','');add(r,'small','',k);add(r,'strong','',v)}}
  supplierInfo.textContent=q.reason||('Destination: '+sys.name+' · '+q.stock+' units in supplier stock · '+cargoOwned(s,exchangeItem(mat.value))+' currently owned.');order.disabled=!q.ok;
  draft.material=mat.value;draft.qty=n;draft.source=source;
 }
 function refreshSuppliers(){const old=draft.source;supplier.replaceChildren();const options=exchangeSuppliers(s,mat.value,141).filter(v=>v.accessible);for(const a of options)supplier.append(new Option(a.name+' · '+money(a.buy)+' / unit · '+a.stock+' stock',String(a.id)));if(options.some(v=>v.id===old))supplier.value=String(old);if(!options.length){const o=new Option('No accessible suppliers','');supplier.append(o)}refreshQuote()}
 mat.onchange=()=>{draft.source=null;refreshSuppliers()};supplier.onchange=refreshQuote;qty.oninput=refreshQuote;
 for(const j of ex.jobs){const row=add(queues,'div','fa-queue-row');const t=add(row,'div','');add(t,'strong','',chassis(j.chassis).name+' · '+SYSTEMS[j.system].name);add(t,'small','',j.status==='ready'?'READY FOR COLLECTION':'FABRICATING · Day '+j.ready+' · '+Math.max(0,j.ready-s.day)+' days');if(j.status==='ready'){btn(row,'Claim chassis',()=>commit(claimFabrication(s,j.id),'Chassis delivered'),j.system!==s.system||s.squad.length>=lanceCapacity(s));btn(row,'Sell · '+money(exchangeQuote(s,'chassis:'+j.chassis).sell),()=>commit(claimFabrication(s,j.id,true),'Factory output sold'),j.system!==s.system)}}
 for(const o of ex.materialOrders){const row=add(queues,'div','fa-queue-row');const t=add(row,'div','');add(t,'strong','',o.quantity+' '+(exchangeItem(o.key)?.name||o.key));add(t,'small','',SYSTEMS[o.source].name+' → '+SYSTEMS[o.system].name+' · '+(o.status==='ready'?'ARRIVED':'IN TRANSIT · Day '+o.ready));if(o.status==='ready')btn(row,'Collect materials',()=>commit(claimMaterials(s,o.id),'Freight collected'),o.system!==s.system||owner(s,SYSTEMS[o.system])!==s.allegiance)}
 if(!ex.jobs.length&&!ex.materialOrders.length)add(queues,'p','fa-muted','No active factory or freight orders.');
 refresh();refreshSuppliers();
 // Optional WebGL preview. Simulation remains usable if graphics are unavailable.
 import('three').then(async THREE=>{
  const {OrbitControls}=await import('https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js');
  if(!viewport.isConnected)return;
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(38,1,.1,100),renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.setClearColor(0x000000,0);fallback.remove();viewport.append(renderer.domElement);
  const orbit=new OrbitControls(camera,renderer.domElement);orbit.enableDamping=true;orbit.enablePan=false;orbit.minDistance=3;orbit.maxDistance=12;resetView=()=>{camera.position.set(5.1,3.7,6.3);orbit.target.set(0,1.45,0);orbit.update()};resetView();
  scene.add(new THREE.HemisphereLight(0xc7dfff,0x283237,2.2));const key=new THREE.DirectionalLight(0xffefdb,3.1);key.position.set(4,7,5);scene.add(key);const rim=new THREE.DirectionalLight(0x50c9df,2);rim.position.set(-5,3,-4);scene.add(rim);
  const grid=new THREE.GridHelper(10,30,0x54848c,0x23383e);scene.add(grid);const model=new THREE.Group();scene.add(model);
  const box=new THREE.BoxGeometry(1,1,1),cyl=new THREE.CylinderGeometry(1,1,1,16);
  const clear=()=>{for(const m of model.children)m.material.dispose();model.clear()};
  draw=()=>{
   clear();const c=chassis(draft.id),tank=c.kind==='tank',active=draft.slot;
   const part=(slot,geo,p,scale,color,rot=0)=>{const mat=new THREE.MeshStandardMaterial({color,metalness:.55,roughness:.43,emissive:active===slot?0x2b8592:0x000000,emissiveIntensity:active===slot?.35:0});const m=new THREE.Mesh(geo,mat);m.position.set(...p);m.scale.set(...scale);m.rotation.x=rot;model.add(m);return m};
   const b=(slot,p,sc,col)=>part(slot,box,p,sc,col),j=(slot,p,sc,col,rot=0)=>part(slot,cyl,p,sc,col,rot);
   const color=k=>FRAME_PROFILES[draft.frames[k]||c.id]?.[2]||0x738e9c,scale=k=>Math.sqrt(FRAME_PROFILES[draft.frames[k]||c.id]?.[0]||1),dark=0x26323b,metal=0x697b85,glow=0x65d5e4;
   const core=scale('core'),head=scale('sensor'),legs=scale('legs');const y=tank?.77:1.88;
   b('core',[0,y,0],[1.24*core,.72*core,.86*core],color('core'));b('core',[0,y-.44,0],[.82,.24,.65],dark);b('core',[0,y+.13,.47],[.67*core,.3,.12],metal);
   b('sensor',[0,y+.55,0],[.59*head,.34*head,.57*head],color('sensor'));b('sensor',[0,y+.57,.3],[.43*head,.1,.05],glow);
   b('reactor',[0,y,-.51],[.72,.63*scale('reactor'),.35],color('reactor'));for(const x of [-.23,0,.23])b('reactor',[x,y,-.72],[.08,.45,.06],glow);
   for(const [sign,side,weaponSlot] of [[-1,'left','weaponLeft'],[1,'right','weaponRight']]){
    const x=sign*(tank?.83:1.03),as=scale(side);b(side,[x,y+.05,0],[.57*as,.48*as,.69],color(side));j(side,[x,y-.26,0],[.19,.4,.19],dark);b(side,[x,y-.51,.03],[.38*as,.54,.49],color(side));
    const w=weapon(draft[side]),size=Math.min(1.55,.85+w.cost/4500);b(weaponSlot,[x,y-.37,.46],[.32*size,.36*size,.65*size],dark);
    if(w.id==='Missile'){for(const dx of [-.10,.10])for(const dy of [-.08,.08])j(weaponSlot,[x+dx,y-.37+dy,.9],[.05,.24,.05],metal,Math.PI/2)}
    else if(w.id==='Sword'){b(weaponSlot,[x,y-.37,.95],[.12,.11,1.12],metal)}
    else{const count=['Minigun','Tempest'].includes(w.id)?3:1;for(let i=0;i<count;i++)j(weaponSlot,[x+(i-(count-1)/2)*.12,y-.37,.94],[.065*size,.91*size,.065*size],metal,Math.PI/2);b(weaponSlot,[x,y-.37,1.36],[.23*size,.21,.18],w.energy?glow:dark)}
    if(tank){b('legs',[sign*.72,.28,0],[.54,.54,1.78],color('legs'));for(let i=0;i<5;i++)j('legs',[sign*.98,.28,-.7+i*.35],[.23,.12,.23],dark,Math.PI/2)}
    else{b('legs',[sign*.36,.99,0],[.42*legs,.62,.45],color('legs'));j('legs',[sign*.36,.69,.03],[.23,.18,.23],dark,Math.PI/2);b('legs',[sign*.36,.36,.05],[.43*legs,.56,.55],color('legs'));b('legs',[sign*.36,.12,.26],[.51*legs,.2,.77],dark)}
   }
  };
  draw();let raf;const resize=()=>{if(!viewport.isConnected)return;const w=viewport.clientWidth,h=viewport.clientHeight;if(w&&h){renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix()}};
  const ro=new ResizeObserver(resize);ro.observe(viewport);resize();
  const tick=()=>{if(!viewport.isConnected){ro.disconnect();orbit.dispose();clear();grid.geometry.dispose();grid.material.dispose();box.dispose();cyl.dispose();renderer.dispose();return}orbit.update();renderer.render(scene,camera);raf=requestAnimationFrame(tick)};tick();
 }).catch(()=>{if(fallback.isConnected)fallback.textContent='3D graphics unavailable. Component selection and fabrication remain available.'});
}
