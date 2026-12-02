// Original fictional campaign definitions. All values are game balance parameters.
export const FACTIONS=[
["Union","Terran Union","#80a9db","Industrial republic"],["Vanguard","Vanguard Directorate","#d37b65","Militarized frontier"],["Hive","Chitin Swarm","#b4c95c","Alien hive organisms"],["Astra","Astra Combine","#b7a1e8","Research collective"],["Nomad","North","#4dbe76","Sentient botanical collective · mobile root-beasts, thorn-spitters and ancient seed colonies"],["Helix","Helix Consortium","#80d9c8","Mining corporations"],["Crimson","Crimson Brood","#c54d68","Rival alien Hive · aggressive scarlet chitin swarms"],["Zenith","Zenith Dominion","#b5c6e5","High-tech empire"],["Free","Free Worlds","#95bb89","Frontier settlements"],["Null","Null Constructs","#a2a9b4","Sentient machine civilization · autonomous AI fleets and robotic armies"]
].map(([id,name,color,desc])=>({id,name,color,desc}));
export const CHASSIS=[
["Scout","Kestrel",0,0,70,12,1.7,"mech"],["Striker","Valkyrie",1800,8,105,9,2.1,"mech"],["Bulwark","Bastion",4200,20,180,6,2.7,"mech"],["Ranger","Longbow",3200,15,115,8,2.3,"mech"],["Titan","Leviathan",7800,40,270,4.8,3.4,"mech"],["Tank","Mammoth",2400,12,150,8,1.65,"tank"],["Hover","Wraith",3900,25,110,13,1.5,"tank"],["Prototype","Your experimental chassis",6500,35,235,10,2.9,"mech"],["Raptor","Raptor · light raider",950,0,85,13,1.85,"mech"],["Mantis","Mantis · interceptor",2600,10,100,12,2.05,"mech"],["Aegis","Aegis · shield carrier",3800,15,195,6.3,2.65,"mech"],["Spectre","Spectre · recon support",4600,24,145,10,2.25,"mech"],["Goliath","Goliath · siege assault",9600,45,340,4.2,3.85,"mech"],["Jackal","Jackal · scout hunter",1450,3,90,14,1.9,"mech"],["Warden","Warden · patrol defender",3100,12,155,8.4,2.4,"mech"],["Viper","Viper · missile hunter",3900,18,125,11,2.25,"mech"],["Kodiak","Kodiak · heavy brawler",5500,25,225,6.8,2.9,"mech"],["Anvil","Anvil · assault artillery",7200,32,250,5.8,3.2,"mech"],["Phantom","Phantom · rapid response",5100,27,140,13,2.15,"mech"],["Falcon","Falcon · agile skirmisher",2100,6,95,15,1.95,"mech"],["Lynx","Lynx · precision hunter",3450,14,135,10.8,2.2,"mech"],["Cerberus","Cerberus · close support",4600,22,190,8.2,2.65,"mech"],["Obsidian","Obsidian · beam specialist",6000,28,210,7.5,2.8,"mech"],["Atlas","Atlas · heavy assault",8700,39,300,5.2,3.5,"mech"],["Behemoth","Behemoth · superheavy fortress",12500,55,420,3.6,4.2,"mech"]
].map(([id,name,cost,rep,hp,speed,size,kind])=>({id,name,cost,rep,hp,speed,size,kind}));
export const WEAPONS=[
["Pulse","Pulse cannon",0,13,.20,90,5],["Minigun","Rotary minigun",900,5,.085,105,.65],["Autocannon","Autocannon",550,29,.52,120,13],["Laser","Beam lance",800,42,.8,145,19],["LightLaser","Light pulse laser",450,15,.25,90,7],["HeavyLaser","Heavy thermal laser",1500,95,1.2,165,37],["Missile","Missile rack",1100,70,1.35,130,24],["Rail","Rail driver",1800,100,1.8,190,31],["Mining","Mining beam",300,8,.22,36,4],["Sword","Titan blade",450,65,.85,7,3],["Flame","Inferno flamethrower",650,12,.12,23,2.1],["Scatter","Scatter cannon",450,24,.48,45,6],["Repeater","Burst repeater",650,16,.23,115,3],["Gauss","Gauss accelerator",1600,84,1.15,165,18],["Plasma","Plasma disruptor",1900,54,.64,120,14],["Siege","Siege cannon",2400,145,2.3,175,28],["Ion","Ion lance",2600,64,.7,175,17],["Tempest","Tempest rotary cannon",2800,11,.09,125,1.3],["Nova","Nova plasma projector",3400,115,1.1,145,29],["Singularity","Singularity driver",4200,210,2.8,205,42],["Sunbeam","Helios beam array",3900,100,.95,200,28]
].map(([id,name,cost,dmg,rate,range,heat])=>({id,name,cost,dmg,rate,range:Math.round(range*(["Sword","Flame","Mining"].includes(id)?1:["Scatter"].includes(id)?1.5:2.5)),heat}));
export const MODULES=[["armor","Armor plating",600,18],["reactor","Heat exchanger",750,20],["dispersion","Heat dispersion",550,12],["reinforcement","Chassis reinforcement",700,16],["thermalBuffer","Thermal insulation",450,10],["thrusters","Mobility servos",850,15],["jumpJets","Jump jet assembly",650,12],["eject","Escape capsule",500,10],["overload","Emergency reactor overload",1000,30]];
export const SHIP=[["reactor","FTL reactor",800,20],["fuel","Fuel tanks",500,12],["bombard","Orbital weapons",1000,25],["hangar","Repair bay",900,22],["lab","Research lab",1200,30],["refinery","Ore refinery",650,18]];
export const BASES=[["turret","Defense turret",250,10],["refinery","Mining extractor",350,15],["repair","Field repair station",300,12],["hab","Forward command post",400,20],["farm","Hydroponic farm",450,18],["factory","Parts factory",850,35],["ammoFactory","Ammunition factory",650,25],["relay","Electronic warfare relay",600,25],["dock","Trade terminal",650,24],["brig","Detention facility",400,18]];
export const TYPES=[["hunt","Extermination", "Destroy Hive nests and tunnel entrances and eliminate remaining insects."],["raid","Stronghold raid","Destroy hostile command structures."],["mine","Cave expedition","Extract ore from alien cave deposits, then evacuate."],["defend","Hold the line","Survive enemy waves and defend your outpost."],["salvage","Salvage recovery","Recover wreck components and evacuate."],["patrol","Border patrol","Visit dispersed reconnaissance checkpoints, then return to extraction."],["intercept","Hostile interception","Eliminate a mobile enemy strike force, then evacuate."],["siegebreak","Siege breaker","Destroy dispersed fortified enemy installations, then evacuate."],["caveAssault","Deep Hive assault","Clear surface nests, breach the cave entrance, and purge the inner brood chambers. Return to extraction after eliminating the brood."],["eggPurge","Brood purge","Explore deep cave chambers, destroy eggs before they hatch, eliminate hatchlings and nests, then extract."],["boss","The Brood Sovereign","Hunt a colossal Hive boss, survive its escalating attacks and evacuate."]];
export const BIOMES=["Dust flats","Glacial valley","Fungal wilderness","Basalt badlands","Verdant moon","Crystalline caves","Tropical jungle","Savanna","Temperate forest","Marshlands","Ocean world"];
export function seeded(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
export function galaxy(){let r=seeded(7712),names=["Acheron","Vesper","Kepler","Orion","Nyx","Sable","Eos","Helios","Draco","Talos","Nereid","Aquila"],arr=[];for(let i=0;i<140;i++){let arm=i%4,t=.4+Math.floor(i/4)*.245,rad=45+Math.floor(i/4)*7.5+10*r(),a=t+arm*Math.PI/2;arr.push({id:i,name:names[i%12]+" "+(1+Math.floor(i/12)),x:400+Math.cos(a)*rad,y:320+Math.sin(a)*rad*.78,faction:FACTIONS[Math.floor(r()*10)].id,biome:BIOMES[Math.floor(r()*6)],rich:1+Math.floor(r()*4),danger:1+Math.floor(r()*5)})}// Assign coherent territories by nearest faction capital, rather than random ownership.
const capitals=FACTIONS.map((f,i)=>({id:f.id,x:400+Math.cos(i*Math.PI*2/10)*220,y:320+Math.sin(i*Math.PI*2/10)*175}));
for(const s of arr){s.faction=capitals.reduce((a,b)=>Math.hypot(a.x-s.x,a.y-s.y)<Math.hypot(b.x-s.x,b.y-s.y)?a:b).id;}
for(const s of arr){let q=seeded(s.id*9973+317)();if(s.biome==="Verdant moon"||s.biome==="Fungal wilderness"){if(q<.36)s.biome="Tropical jungle";else if(q<.62)s.biome="Temperate forest";else if(q<.70)s.biome="Marshlands";else if(q<.86)s.biome="Ocean world"}else if(s.biome==="Dust flats"&&q<.48)s.biome="Savanna"}arr[0]={...arr[0],name:"Port Meridian",faction:"Union",danger:1};return arr}
export const SYSTEMS=galaxy();
// Stable per-planet gravity, independent of campaign time and ownership. Keep deviations gentle.
export function planetGravity(system){if(!system||system.tradeHub)return 1;return Math.round((.85+seeded((system.id+1)*7919+42017)()*.30)*100)/100}
export function gravityLabel(system){let g=planetGravity(system);return g.toFixed(2)+' g · '+(g<.96?'Light':g>1.04?'Heavy':'Earth-like')}
for(let sys of SYSTEMS)sys.gravity=planetGravity(sys);
export const TRADE_HUB={id:SYSTEMS.length,name:'Unified Trade Center',x:400,y:320,faction:'Free',biome:'Neutral trade station',rich:0,danger:0,tradeHub:true};SYSTEMS.push(TRADE_HUB);
export function atTradeHub(s){return !!SYSTEMS[s.system]?.tradeHub}
export function atOwnedTerritory(s){let sys=SYSTEMS[s.system];return !!(sys&&!sys.tradeHub&&s.allegiance&&owner(s,sys)===s.allegiance)}
export function atEquipmentMarket(s){return atTradeHub(s)||atOwnedTerritory(s)}
export const FACTION_TECH={
 Union:{chassis:['Striker','Tank'],weapons:['Autocannon','Repeater'],bio:['carapace',4]},
 Vanguard:{chassis:['Bulwark','Kodiak','Goliath'],weapons:['Rail','Siege'],bio:['vitality',4]},
 Hive:{chassis:['Cerberus'],weapons:['Flame','Plasma'],bio:['venom',4]},
 Astra:{chassis:['Spectre','Phantom'],weapons:['Nova','LightLaser'],bio:['digestion',4]},
 Nomad:{chassis:['Raptor','Jackal','Falcon'],weapons:['Scatter','Sword'],bio:['muscle',4]},
 Helix:{chassis:['Anvil','Warden'],weapons:['Gauss','Mining'],bio:['carapace',5]},
 Crimson:{chassis:['Viper','Mantis'],weapons:['Minigun','Missile','Tempest'],bio:['venom',5]},
 Zenith:{chassis:['Aegis','Obsidian','Atlas'],weapons:['HeavyLaser','Ion','Sunbeam'],bio:['digestion',5]},
 Free:{chassis:['Ranger','Lynx'],weapons:['Laser'],bio:['muscle',5]},
 Null:{chassis:['Hover','Titan','Behemoth'],weapons:['Singularity'],bio:['vitality',5]}
};
export function factionConquered(s,id){let original=SYSTEMS.filter(x=>!x.tradeHub&&x.faction===id);return !!(s.allegiance&&id!==s.allegiance&&original.length&&original.every(x=>owner(s,x)===s.allegiance))}
export function factionTechAccess(s,id){return !id||id===s.allegiance||!!s.factionLicenses?.[id]||(s.rep?.[id]||0)>=60||factionConquered(s,id)}
export function syncFactionTech(s){s.factionLicenses??={};for(let f of FACTIONS){if(s.factionLicenses[f.id]||f.id===s.allegiance)continue;let method=factionConquered(s,f.id)?'conquest':(s.rep?.[f.id]||0)>=60?'reputation':null;if(method){s.factionLicenses[f.id]=method;s.log?.unshift('Technology acquired: '+f.name+' · '+method)}}}
export function techFaction(kind,id){return Object.keys(FACTION_TECH).find(f=>FACTION_TECH[f][kind]?.includes(id))||null}
export function chassisUnlocked(s,id){return id==='Prototype'?!!s.prototype:factionTechAccess(s,techFaction('chassis',id))}
export function bioFaction(id,level){return Object.keys(FACTION_TECH).find(f=>FACTION_TECH[f].bio[0]===id&&FACTION_TECH[f].bio[1]===level)||null}
export function travelDays(a,b,reactor=0){return a.id===b.id?0:Math.max(8,Math.ceil(Math.hypot(a.x-b.x,a.y-b.y)/(4.5*(1+Math.max(0,reactor)*.12))))}

export function fuelCost(a,b,reactor=0){return a.id===b.id?0:Math.max(1,Math.ceil(Math.hypot(a.x-b.x,a.y-b.y)/36/(1+reactor*.20)))}
export function contractSet(system,day){if(system.tradeHub)return [];let r=seeded(system.id*1337+day*731+5);return TYPES.map(([type,title,desc],i)=>{let f=FACTIONS.find(x=>x.id===system.faction),enemy=FACTIONS.filter(x=>x.id!==f.id)[Math.floor(r()*9)];if(type==="hunt"||type==="mine"||type==="caveAssault"||type==="eggPurge"||type==="boss")enemy=FACTIONS[2];else if(["patrol","intercept","siegebreak"].includes(type)&&isHiveFaction(enemy.id))enemy=FACTIONS.find(x=>x.id!==f.id&&!isHiveFaction(x.id));let tier=Math.min(5,Math.max(1,system.danger+Math.floor(r()*3)-1));return {id:system.id+"-"+day+"-"+i,type,title,desc,client:f.id,enemy:enemy.id,tier,reward:Math.round((850+tier*400+(type==="boss"?2200:type==="eggPurge"?950:type==="caveAssault"?650:type==="mine"?200:0))/50)*50,ore:8+tier*5,target:type==="patrol"?4:type==="intercept"?8+tier*3:type==="raid"?4+tier:type==="siegebreak"?6+tier:type==="mine"?7+tier:type==="defend"?100+tier*30:type==="salvage"?6+tier:8+tier*3}})}
export const CALLSIGNS=Object.freeze(["Iron","Void","Ash","Black","Ghost","Storm","Crimson","Silver","Frost","Ember","Night","Dusk","Dawn","Grim","Steel","Thunder","Solar","Lunar","Cinder","Obsidian","Copper","Jade","Ivory","Onyx","Amber","Cobalt","Violet","Azure","Rust","Titan","Rogue","Silent","Wild","Arctic","Dust","Raven","Phantom","Hollow","Neon","Shadow"].flatMap(a=>["Wolf","Hawk","Viper","Lance","Warden","Reaper","Spear","Hammer","Shield","Blade","Talon","Fang","Jackal","Fox","Rook","Crow","Hound","Arrow","Echo","Beacon","Sentinel","Anchor","Falcon","Wraith","Dagger"].map(b=>a+' '+b)));
export function randomCallsign(rng=Math.random,used=[]){let blocked=new Set(Array.from(used,x=>typeof x==='string'?x.toLowerCase():String(x?.name||'').toLowerCase())),start=Math.min(CALLSIGNS.length-1,Math.max(0,Math.floor(rng()*CALLSIGNS.length)));for(let i=0;i<CALLSIGNS.length;i++){let name=CALLSIGNS[(start+i)%CALLSIGNS.length];if(!blocked.has(name.toLowerCase()))return name}return CALLSIGNS[start]}
export function lanceCallsign(s,exclude=null){return randomCallsign(Math.random,(s.squad||[]).filter(m=>m!==exclude))}
export const mech=(id="Scout",name="Kestrel",left="Pulse",right="Pulse")=>({id,name,left,right,armor:0,reactor:0,thrusters:0,jumpJets:0,eject:1,overload:0,condition:1});
export function fresh(){return {version:1,credits:2600,ore:35,fuel:22,day:1,system:0,rep:Object.fromEntries(FACTIONS.map(f=>[f.id,0])),ship:Object.fromEntries(SHIP.map(m=>[m[0],0])),squad:(()=>{let squad=[];for(let i=0;i<3;i++)squad.push(mech("Scout",randomCallsign(Math.random,squad)));return squad})(),research:0,prototype:false,bases:{},completed:0,log:["Welcome aboard the carrier Wayfarer."],active:null}}
export const chassis=id=>CHASSIS.find(x=>x.id===id)||CHASSIS[0],weapon=(id,config=null,side=null)=>{let base=WEAPONS.find(x=>x.id===id)||WEAPONS[0],up=config?.weaponUpgrades?.[side]?.[base.id]||{},level=k=>Math.max(0,Math.min(5,Number(up[k])||0));return {...base,energy:['Laser','Mining','Ion','Sunbeam','LightLaser','HeavyLaser'].includes(base.id),rate:base.rate/(1+.12*level('rate')),dmg:base.dmg*(1+.10*level('damage'))*ammoProfile(config,side,base.id).damage,penetration:ammoProfile(config,side,base.id).penetration,ammoType:ammoProfile(config,side,base.id).id,range:base.range*(1+.08*level('range')),heat:base.heat*(1-.08*level('cooling'))}};
export const MECH_EDITOR_RESEARCH={lab:2,cost:2400,ore:35};
export const mechEditorUnlocked=s=>!isHiveFaction(s.allegiance)&&!!s.mechEditorResearch;
export const LANCE_RESEARCH=[{capacity:6,lab:1,cost:1500,ore:20},{capacity:8,lab:1,cost:2600,ore:35},{capacity:12,lab:2,cost:4200,ore:55},{capacity:16,lab:3,cost:6800,ore:85}];
export function lanceCapacity(s){return isHiveFaction(s.allegiance)?50:(LANCE_RESEARCH[Math.max(0,Math.min(LANCE_RESEARCH.length,Math.floor(s.lanceResearch||0)))-1]?.capacity||4)}
export function borderIntel(s,system=SYSTEMS[s.system]){
 if(!system||system.tradeHub)return {zone:'Neutral',neighbors:[],threats:[]};
 const client=owner(s,system),byFaction=new Map();
 for(const x of SYSTEMS){if(x.tradeHub||x.id===system.id||owner(s,x)===client)continue;let id=owner(s,x),distance=Math.hypot(x.x-system.x,x.y-system.y),old=byFaction.get(id);if(!old||distance<old.distance)byFaction.set(id,{id,distance,system:x.id,relation:galaxyRelation(s,client,id)})}
 const neighbors=[...byFaction.values()].sort((a,b)=>a.distance-b.distance).filter(x=>x.distance<=115),threats=neighbors.filter(x=>x.relation<=-15||isHiveFaction(x.id));
 return {zone:neighbors.some(x=>x.distance<=50&&x.relation<=-40)?'War front':neighbors.some(x=>x.distance<=50)?'Border sector':neighbors.some(x=>x.distance<=75)?'Outer territory':'Core territory',neighbors,threats};
}
export const reputation=s=>Math.max(0,...Object.values(s.rep));
export const capacity=s=>24+s.ship.fuel*12;
export function pay(s,credits,ore=0){let hive=isHiveFaction(s.allegiance),key=hive?'food':'credits',cost=hive?foodCost(credits):credits;if((s[key]||0)<cost||s.ore<ore)return false;s[key]-=cost;s.ore-=ore;return true}
export function owner(s,system){return system.tradeHub?'Free':s.territory?.[system.id]||system.faction}
export function conquestBonus(system){return {credits:system.tradeHub?0:30+system.rich*20,ore:system.rich}}
export function territoryIncome(s){return SYSTEMS.filter(x=>!x.tradeHub&&s.territory?.[x.id]===s.allegiance&&s.allegiance).reduce((a,x)=>{let b=conquestBonus(x);return {credits:a.credits+b.credits,ore:a.ore+b.ore}}, {credits:0,ore:0})}
export function collectTerritory(s){let b=territoryIncome(s);if(isHiveFaction(s.allegiance))s.food=(s.food||0)+foodCost(b.credits);else s.credits+=b.credits;s.ore+=b.ore;return b}
export function settle(s,c,won,ore,losses){if(won&&c.conquest&&s.allegiance&&c.systemId===s.system&&owner(s,SYSTEMS[s.system])!==s.allegiance){s.territory??={};let previousOwner=owner(s,SYSTEMS[s.system]);s.territory[s.system]=s.allegiance;galaxyShift(initGalaxy(s),s.allegiance,previousOwner,-25);galaxyEvent(s,'conquest',galaxyName(s.allegiance)+' captures '+SYSTEMS[s.system].name+' from '+galaxyName(previousOwner),s.system,s.allegiance,previousOwner);s.log.unshift('System conquered: '+SYSTEMS[s.system].name);}if(won&&c.type!=='free'){if(isHiveFaction(s.allegiance))s.food=(s.food||0)+foodCost(c.reward);else s.credits+=c.reward;s.ore+=c.ore;s.rep[c.client]=Math.min(100,s.rep[c.client]+4+c.tier*2);if(c.enemy!==c.client)s.rep[c.enemy]=Math.max(-100,s.rep[c.enemy]-2-c.tier);s.completed++;if(s.allegiance&&c.client!==s.allegiance)galaxyShift(initGalaxy(s),s.allegiance,c.client,2+c.tier);if(s.allegiance&&c.enemy!==s.allegiance)galaxyShift(initGalaxy(s),s.allegiance,c.enemy,-2-c.tier)}else if(!won&&!isHiveFaction(s.allegiance))s.credits+=Math.floor(c.reward*.15);s.ore+=Math.max(0,Math.floor(ore));consumeContract(s,c);advanceDays(s,missionDays(c));s.active=null;archiveEvent(s,'contract',(won?'Victory: ':'Defeat: ')+c.title,{system:s.system,a:c.client,b:c.enemy,losses});let leader=commanderFor(s,c.enemy);if(leader){if(won)leader.losses++;else leader.wins++}syncFactionTech(s);autoRepairFleet(s);s.log.unshift((won?"Contract complete: ":"Contract failed: ")+c.title+" · "+losses+" chassis lost");s.log=s.log.slice(0,30)}

// Fictional loadout balance: ammunition mass in game units per charge.
export const AMMO={Pulse:[240,1200,0.35],Minigun:[600,2400,0.16],Autocannon:[120,600,0.9],Missile:[24,120,4],Rail:[40,180,2.5],Flame:[350,1400,0.22],Scatter:[100,450,1.1],Repeater:[200,1000,.45],Gauss:[55,240,2.1],Plasma:[90,360,1.4],Siege:[25,100,5],Tempest:[500,2000,.27],Nova:[45,180,3],Singularity:[18,75,7]};
export function ammoCount(config,side){let spec=AMMO[config[side]];if(!spec)return null;let n=config.ammoLoad?.[side];return Number.isFinite(n)?Math.max(0,Math.min(spec[1],Math.floor(n))):Math.min(spec[1],spec[0]*2)}
export function ammoMass(config,remaining){return ['left','right'].reduce((sum,side)=>sum+(AMMO[config[side]]?(remaining?.[side]??ammoCount(config,side))*AMMO[config[side]][2]:0),0)}
export function loadSpeed(config,remaining){return 1/(1+ammoMass(config,remaining)/(chassis(config.id).hp*10))}

// Research projects: weapon, prerequisite, laboratory level, reputation, credits, alloy, stages.
export const TECH=[['Gauss',null,1,5,450,10,1],['Plasma',null,1,5,450,10,1],['Siege','Gauss',2,15,750,16,2],['Ion','Plasma',2,15,700,15,2],['Tempest','Gauss',2,15,700,16,2],['Nova','Plasma',2,20,850,20,2],['Singularity','Siege',3,35,1200,28,3],['Sunbeam','Ion',3,35,1100,25,3]].map(([id,requires,lab,rep,cost,ore,stages])=>({id,requires,lab,rep,cost,ore,stages}));
export function weaponUnlocked(state,id){let t=TECH.find(x=>x.id===id);return t?(state.weaponResearch?.[id]||0)>=t.stages:factionTechAccess(state,techFaction('weapons',id))}
export function canResearch(state,t){return !weaponUnlocked(state,t.id)&&(state.ship.lab||0)>=t.lab&&factionTechAccess(state,techFaction('weapons',t.id))&&(!t.requires||weaponUnlocked(state,t.requires))}

export function resaleValue(m){let c=chassis(m.id),condition=Math.max(0,Math.min(1,m.condition??1)),integrity=Object.values(m.integrity||{}),plates=Object.values(m.plateIntegrity||{}),avg=a=>a.length?a.reduce((x,y)=>x+Math.max(0,Math.min(1,y)),0)/a.length:condition;let quality=.55*condition+.30*avg(integrity)+.15*avg(plates),base=c.cost+200,investment=MODULES.reduce((sum,[id,n,price])=>sum+price*(m[id]||0),0);return Math.floor(base*(.12+.63*quality)+(investment+Object.entries(m.frames||{}).reduce((sum,[key,id])=>sum+(FRAME_PROFILES[id]?framePrice(id,key).credits:0),0))*.25*quality)}

export const DIFFICULTIES=[{id:'recruit',name:'Recruit',mapScale:1,enemyScale:.9,rewardScale:.85,tierShift:-1},{id:'normal',name:'Standard',mapScale:1.25,enemyScale:1.18,rewardScale:1,tierShift:0},{id:'hard',name:'Veteran',mapScale:1.55,enemyScale:1.45,rewardScale:1.5,tierShift:1},{id:'extreme',name:'Nightmare',mapScale:1.85,enemyScale:1.8,rewardScale:2.1,tierShift:2}];
export function tuneContract(c,id){let d=DIFFICULTIES.find(x=>x.id===id)||DIFFICULTIES[1];let result={...c,difficulty:d.name,mapScale:d.mapScale,enemyScale:d.enemyScale,tier:Math.max(1,Math.min(5,c.tier+d.tierShift)),reward:Math.round(c.reward*d.rewardScale),ore:Math.round(c.ore*d.rewardScale),target:c.type==='intercept'?Math.max(4,Math.ceil((c.target+d.tierShift*3)*(isHiveFaction(c.enemy)?1:.70))):c.type==='defend'?Math.max(90,c.target+d.tierShift*25):c.target};if(isHiveFaction(c.client)&&id==='recruit'){result.tier=1;result.enemyScale=.48;result.mapScale=.75;result.target=['hunt','intercept'].includes(c.type)?4:['raid','siegebreak'].includes(c.type)?2:c.type==='defend'?45:['mine','salvage'].includes(c.type)?3:result.target;result.hiveRecruit=true}return result}

// Shared component specifications for hangar and combat. Sensor/head armor is deliberately the strongest.
export const COMPONENTS={sensor:{name:'Head / sensors',hp:.55,armor:2.8},core:{name:'Torso',hp:1,armor:1},left:{name:'Left arm',hp:.42,armor:1},right:{name:'Right arm',hp:.42,armor:1},legs:{name:'Legs / tracks',hp:.65,armor:1},reactor:{name:'Reactor',hp:.48,armor:1},leftAmmo:{name:'Left ammunition',hp:.27,armor:1},rightAmmo:{name:'Right ammunition',hp:.27,armor:1},jets:{name:'Jump jets',hp:.32,armor:1}};
export const ARMOR_LEVELS=[{name:'Light',factor:.65},{name:'Standard',factor:1},{name:'Reinforced',factor:1.35},{name:'Heavy',factor:1.7},{name:'Fortress',factor:2.1}];
export const armorLevel=(m,key)=>Math.max(0,Math.min(4,Math.floor(m.armorLoadout?.[key]??1)));
export const armorFactor=(m,key)=>ARMOR_LEVELS[armorLevel(m,key)].factor;
export function armorMass(m){return Object.keys(COMPONENTS).reduce((n,k)=>n+(armorFactor(m,k)-1)*COMPONENTS[k].hp,0)}
export function armorUpgradeQuote(m,key,level){let delta=Math.max(0,ARMOR_LEVELS[level].factor-armorFactor(m,key));return {credits:Math.ceil(delta*350*COMPONENTS[key].hp),ore:Math.ceil(delta*12*COMPONENTS[key].hp)}}
export function componentStats(config,key,baseHP=chassis(config.id).hp*(1+.15*(config.reinforcement||0))){let part=COMPONENTS[key];if(!part)return null;let hp=baseHP*part.hp*frameProfile(config,key)[0]*(chassis(config.id).kind==='mech'?1.6:1),plate=hp*(.32+(config.armor||0)*.30)*part.armor*frameArmor(config,key)*armorFactor(config,key);return {hp,plate,resistance:1-1/(1+(config.armor||0)*.36)}}


export const FRAME_SLOTS={sensor:'Head',core:'Torso',left:'Left arm',right:'Right arm',legs:'Leg assembly',reactor:'Reactor housing'};
export const FRAME_PROFILES={Scout:[.85,1.14,0x738e9c],Striker:[1,1,0xa69a72],Bulwark:[1.28,.84,0x697d68],Ranger:[1.03,.96,0x8299b4],Titan:[1.40,.75,0xa08458],Prototype:[1.22,1.04,0xba9de8],Raptor:[.87,1.20,0xa45e43],Mantis:[.94,1.13,0x93a177],Aegis:[1.35,.80,0x678a80],Spectre:[1.04,1.09,0x6d718d],Goliath:[1.48,.70,0x99885f],Tank:[1.25,.87,0x65716a],Hover:[.90,1.20,0x648f9e],Jackal:[.83,1.22,0x9a895f],Warden:[1.12,.94,0x647e72],Viper:[.94,1.12,0x887b9d],Kodiak:[1.33,.82,0x926f54],Anvil:[1.42,.76,0x65788d],Phantom:[.91,1.19,0x879ca7],Falcon:[.79,1.28,0x9ab3bd],Lynx:[.96,1.12,0x777f99],Cerberus:[1.22,.91,0x8a765d],Obsidian:[1.25,.89,0x4d5e75],Atlas:[1.47,.74,0x758779],Behemoth:[1.64,.60,0x93836a]};
export function frameId(m,key){let id=m?.frames?.[key];return FRAME_PROFILES[id]?id:m.id}
export function frameProfile(m,key){let custom=m?.frames?.[key];return FRAME_PROFILES[custom]||[1,1,FRAME_PROFILES[m.id]?.[2]||0x738e9c]}
export function frameMobility(m){let leg=frameProfile(m,'legs'),core=frameProfile(m,'core'),l=frameProfile(m,'left'),r=frameProfile(m,'right');return leg[1]*(1-.10*(core[0]-1)-.04*(l[0]+r[0]-2))*Math.max(.68,Math.min(1.12,1-armorMass(m)*.055))}
export function frameCooling(m){return 1+(frameProfile(m,'reactor')[0]-1)*.55}
export function framePrice(id,key){let c=chassis(id);return {credits:Math.max(150,Math.round(c.cost*.19+120)),ore:key==='core'||key==='legs'?6:3}}

export const AMMO_PRICES={Pulse:1,Minigun:1,Autocannon:3,Missile:12,Rail:8,Flame:1,Scatter:3,Repeater:2,Gauss:8,Plasma:5,Siege:15,Tempest:2,Nova:10,Singularity:20};
export function ammoStock(m,side){return Math.max(0,Math.min(AMMO[m[side]]?.[1]||0,Math.floor(Number(m.ammoStock?.[side])||0)))}
export function ammoReady(m,side){return AMMO[m[side]]?Math.min(ammoStock(m,side),ammoCount(m,side)):null}
export function resupplyCost(m,s=null){return Math.round(100*['left','right'].reduce((sum,side)=>sum+ammoPrice(m,side,s)*Math.max(0,(ammoCount(m,side)||0)-ammoStock(m,side)),0))/100}
// Allocate paid rounds by fleet readiness, not by squad array order.
export function resupplyPlan(s,mechs=s.squad){
 const accessible=exchangeAccess(s),quotes=new Map(),groups=[],sys=SYSTEMS[s.system];
 const warehouse=sys&&!sys.tradeHub&&s.allegiance&&!isHiveFaction(s.allegiance)&&owner(s,sys)===s.allegiance&&s.bases?.[sys.id]?.ammoFactory>0?s.exchange?.ammoPlants?.[sys.id]?.warehouse:null;
 let budget=Math.max(0,Math.floor((Number(s.credits)||0)*100+1e-6)),spent=0,rounds=0,factoryRounds=0;
 for(const m of mechs.filter(operational)){
  const slots=[];
  for(const side of ['left','right']){
   const cap=AMMO[m[side]]?.[1]||0;if(!cap)continue;
   const key=ammoMarketKey(m,side),stock=ammoStock(m,side);
   if(!quotes.has(key)){const q=accessible?exchangeQuote(s,key):null;quotes.set(key,{unit:q?Math.max(1,Math.round(q.buy*100)):Infinity,stock:q?Math.max(0,Math.floor(q.stock)):0,count:0,factory:Math.max(0,Math.floor(Number(warehouse?.[key])||0))})}
   slots.push({m,side,key,cap,stock,add:0,fromFactory:0});
  }
  if(slots.length)groups.push({slots,capacity:slots.reduce((n,x)=>n+x.cap,0),loaded:slots.reduce((n,x)=>n+x.stock,0),turn:groups.length});
 }
 let turn=groups.length;
 // Exhaust compatible owned stock first, then spend credits on the remaining shortfall.
 for(const source of ['factory','market'])while(true){
  let best=null,slot=null;
  for(const g of groups){
   const candidates=g.slots.filter(x=>{const q=quotes.get(x.key);return x.stock+x.add<x.cap&&(source==='factory'?q.factory>0:q.stock>0&&q.unit<=budget)});
   if(!candidates.length)continue;
   if(!best||g.loaded*best.capacity<best.loaded*g.capacity||(g.loaded*best.capacity===best.loaded*g.capacity&&g.turn<best.turn)){
    best=g;slot=candidates.reduce((a,b)=>(b.stock+b.add)*a.cap<(a.stock+a.add)*b.cap?b:a);
   }
  }
  if(!best)break;
  const q=quotes.get(slot.key);if(source==='factory'){q.factory--;slot.fromFactory++;factoryRounds++}else{q.stock--;q.count++;budget-=q.unit;spent+=q.unit}slot.add++;best.loaded++;best.turn=turn++;rounds++;
 }
 const slots=groups.flatMap(g=>g.slots),missing=slots.reduce((n,x)=>n+x.cap-x.stock-x.add,0);
 return {accessible,slots,orders:[...quotes].filter(([,q])=>q.count).map(([key,q])=>({key,count:q.count})),cost:spent/100,rounds,factoryRounds,purchased:rounds-factoryRounds,missing};
}
export function resupply(s,mechs=s.squad){
 const plan=resupplyPlan(s,mechs);if(!plan.accessible)return {ok:false,cost:0,rounds:0,reason:'Ammunition market unavailable'};
 if(!plan.rounds&&plan.missing)return {ok:false,cost:0,rounds:0,reason:'No compatible factory stock or affordable market ammunition'};
 let cost=0,rounds=0,factoryRounds=0,purchased=0;
 const warehouse=s.exchange?.ammoPlants?.[s.system]?.warehouse;
 for(const x of plan.slots){if(!x.fromFactory)continue;const n=Math.min(x.fromFactory,Math.max(0,Math.floor(Number(warehouse?.[x.key])||0)),x.cap-ammoStock(x.m,x.side));if(!n)continue;warehouse[x.key]-=n;(x.m.ammoStock??={})[x.side]=ammoStock(x.m,x.side)+n;rounds+=n;factoryRounds+=n}
 for(const {key,count} of plan.orders){
  const result=exchangeBuy(s,key,count);if(!result.ok)continue;
  cost+=result.cost;rounds+=count;purchased+=count;
  for(const x of plan.slots.filter(x=>x.key===key&&x.add>x.fromFactory)){(x.m.ammoStock??={})[x.side]=ammoStock(x.m,x.side)+x.add-x.fromFactory}
 }
 for(const x of plan.slots){(x.m.ammoLoad??={})[x.side]=x.cap}
 const missing=plan.slots.reduce((n,x)=>n+x.cap-ammoStock(x.m,x.side),0);
 return {ok:rounds>0||!missing,cost:money(cost),rounds,factoryRounds,purchased,missing,reason:rounds||!missing?'':'No ammunition available'};
}

export function missionEnvironment(system,c,day){day=c.issuedDay??day;c=normalizeEnemy(c);if(c.hiveWar&&['hunt','caveAssault','eggPurge','boss','mine'].includes(c.type))return {zone:'Underground',weather:'Sheltered',biome:'Crystalline caves'};if(c.enemy===NORTH_ID)return {zone:'Overgrown forest',weather:'Overcast',biome:system.biome==='Marshlands'?'Marshlands':'Tropical jungle'};if(isHiveFaction(c.enemy)&&(['mine','caveAssault','eggPurge','boss'].includes(c.type)||system.biome==='Crystalline caves'))return {zone:'Underground',weather:'Sheltered',biome:'Crystalline caves'};let r=seeded(system.id*913+day*317+(c.id||c.type).split('').reduce((a,v)=>a+v.charCodeAt(0),0)),human=!isHiveFaction(c.enemy),cold=system.biome==='Glacial valley',green=['Verdant moon','Fungal wilderness','Tropical jungle','Temperate forest','Marshlands','Ocean world'].includes(system.biome),mountain=system.biome==='Basalt badlands'||cold;r();r();let roll=r(),zone=system.biome==='Ocean world'?'Submerged facility':system.biome==='Tropical jungle'?'Jungle basin':system.biome==='Temperate forest'?'Woodland frontier':system.biome==='Marshlands'?'Wetland basin':system.biome==='Savanna'?'Savanna grassland':human?(roll<.43?'Urban district':roll<.72?'Rural settlement':'Mountain pass'):(mountain||roll<.28?'Mountain pass':green?'Rural wilderness':'Open frontier');let w=r(),weather=cold?(w<.25?'Blizzard':w<.72?'Snowfall':'Clear frost'):green?(w<.25?'Thunderstorm':w<.60?'Rain / mud':w<.8?'Overcast':'Clear'):system.biome==='Dust flats'||system.biome==='Basalt badlands'?(w<.35?'Sandstorm':w<.48?'Overcast':'Clear'):(w<.20?'Rain / mud':w<.40?'Overcast':'Clear');return {zone,weather:zone==='Submerged facility'?'Submerged':weather,biome:system.biome==='Crystalline caves'?'Basalt badlands':system.biome}}

export const ENEMY_LOADOUTS={
Scout:['Pulse','Pulse'],Jackal:['Repeater','LightLaser'],Raptor:['Scatter','Pulse'],Striker:['Autocannon','LightLaser'],Warden:['Autocannon','Pulse'],Mantis:['Minigun','Scatter'],Ranger:['Missile','Laser'],Viper:['Missile','Repeater'],Tank:['Autocannon','Pulse'],Hover:['Repeater','LightLaser'],Bulwark:['Autocannon','Missile'],Aegis:['HeavyLaser','Autocannon'],Spectre:['Rail','LightLaser'],Phantom:['Laser','Minigun'],Kodiak:['Minigun','Autocannon'],Titan:['HeavyLaser','Rail'],Anvil:['Siege','Missile'],Goliath:['Siege','Rail'],Falcon:['LightLaser','Repeater'],Lynx:['Gauss','LightLaser'],Cerberus:['Autocannon','Minigun'],Obsidian:['Laser','HeavyLaser'],Atlas:['Rail','Missile'],Behemoth:['Siege','HeavyLaser']};
export function hostileChassis(tier,roll){let ids=['Scout','Jackal','Raptor','Striker','Falcon','Warden','Mantis','Ranger','Viper','Lynx','Tank','Hover','Bulwark','Aegis','Spectre','Phantom','Cerberus','Kodiak','Obsidian','Titan','Anvil','Atlas','Goliath','Behemoth'];let count=[0,7,12,18,22,24][Math.max(1,Math.min(5,Math.floor(tier)||1))];return ids[Math.min(count-1,Math.max(0,Math.floor(Math.pow(Math.max(0,Math.min(.999999,roll)),1.7)*count)))]}

export const MONTH_LENGTH=30;
export function campaignMonth(s){return Math.floor((Math.max(1,s.day||1)-1)/MONTH_LENGTH)+1}
export function monthRemaining(s){return MONTH_LENGTH-((Math.max(1,s.day||1)-1)%MONTH_LENGTH)}
export function campaignDate(s){return 'Month '+campaignMonth(s)+' · Day '+(MONTH_LENGTH-monthRemaining(s)+1)+'/'+MONTH_LENGTH}
export function regionalOpponent(s,system=SYSTEMS[s.system],preferLocal=false){
 let local=owner(s,system),a=s.allegiance,allowed=id=>id!==a&&!s.sandbox?.treaties?.[treatyKey(a,id)]?.alliance&&!s.sandbox?.treaties?.[treatyKey(a,id)]?.ceasefire;
 if((preferLocal||isOrganicFaction(local)||isHiveFaction(a)||galaxyRelation(s,a,local)<=-15)&&allowed(local))return local;
 let neighbors=borderIntel(s,system).neighbors.filter(x=>allowed(x.id)),human=neighbors.filter(x=>!isOrganicFaction(x.id)),organic=neighbors.filter(x=>isOrganicFaction(x.id)&&x.distance<=50);
 return (human.find(x=>x.relation<=-15)||human[0]||organic[0])?.id||FACTIONS.find(f=>allowed(f.id)&&!isOrganicFaction(f.id))?.id||FACTIONS.find(f=>allowed(f.id))?.id||null
}
export function monthlyContracts(s,system=SYSTEMS[s.system]){
 if(system.tradeHub)return [];
 let month=campaignMonth(s),issuedDay=(month-1)*MONTH_LENGTH+1,r=seeded(system.id*15485863+month*32452843),local=owner(s,system),a=s.allegiance,intel=borderIntel(s,system),used=s.contractLedger?.[system.id],completed=used?.month===month?used.used:[],pool=contractSet(system,issuedDay),eligible=id=>id!==a&&!s.sandbox?.treaties?.[treatyKey(a,id)]?.alliance&&!s.sandbox?.treaties?.[treatyKey(a,id)]?.ceasefire,board=[];
 const add=(type,enemy,title,desc,extra={})=>{let base=pool.find(x=>x.type===type);if(!base||!enemy||(!extra.hiveWar&&!eligible(enemy)))return;let client=isHiveFaction(a)?a:(local===enemy||isOrganicFaction(local)?a||FACTIONS.find(f=>!isOrganicFaction(f.id)&&f.id!==enemy).id:local),e={...base,...extra,client,enemy,title,desc,issuedDay,boardMonth:month,systemId:system.id,borderZone:intel.zone,territoryFaction:local,spent:completed.includes(extra.id||base.id)};if(intel.zone==='War front'&&['raid','defend','intercept','siegebreak'].includes(type)){e.reward=Math.round(e.reward*1.15);e.tier=Math.min(5,e.tier+1)}board.push(e)};
 let enemy=regionalOpponent(s,system),hiveLocal=isHiveFaction(local)&&(isHiveFaction(a)||eligible(local)),northLocal=local===NORTH_ID&&eligible(NORTH_ID);
 if(hiveLocal){let rival=isHiveFaction(a)?rivalBrood(system.id,month):null,target=local===a?(a==='Hive'?'Crimson':'Hive'):local,extra=rival?{hiveWar:true,rival:rival.id}:{};add('hunt',target,rival?'Rival brood · '+rival.name:'Hive extermination','Destroy local nests and eliminate the remaining brood.',extra);add('caveAssault',target,'Deep Hive assault','Clear the surface nests, breach the cave and purge the inner brood.',extra);add('eggPurge',target,'Brood chamber purge','Destroy eggs before they hatch and clear the nest network.',extra);add('boss',target,'Hunt the Brood Sovereign','Eliminate the colossal queen in her guarded chamber.',extra);add('mine',target,'Infested mineral expedition','Extract ore from a Hive-controlled cavern.',extra);add('defend',target,'Hold against the swarm','Survive waves of local organisms and defend the outpost.',extra);add('salvage',target,'Recover lost expedition','Retrieve abandoned equipment from the infested zone.',extra)}
 else if(northLocal){add('siegebreak',NORTH_ID,'Uproot the seed colonies','Destroy living thorn towers and fortified root colonies.');add('raid',NORTH_ID,'Attack the Root Crown','Destroy botanical command growths.');add('intercept',NORTH_ID,'Root-beast interception','Eliminate mobile North organisms before they establish new roots.');add('defend',NORTH_ID,'Contain the overgrowth','Hold the outpost against thorn-spitters and root stalkers.');add('patrol',NORTH_ID,'Survey the living forest','Visit reconnaissance sites in the occupied forest.');add('salvage',NORTH_ID,'Recover overgrown wreckage','Recover wrecks in North-controlled territory.');add('mine',NORTH_ID,'Extract minerals from the root zone','Collect minerals while avoiding hostile plants.')}
 else {let military=enemy&&!isOrganicFaction(enemy)?enemy:FACTIONS.find(f=>!isOrganicFaction(f.id)&&eligible(f.id))?.id||enemy;if(isHiveFaction(a)&&eligible(local)&&!isOrganicFaction(local))military=local;
 if(military){let machine=military==='Null',name=machine?'machine':isOrganicFaction(military)?'organic':'human';add('patrol',military,machine?'Machine frontier reconnaissance':'Territorial reconnaissance','Visit reconnaissance checkpoints and return to extraction.');add('intercept',military,machine?'Intercept autonomous strike force':'Intercept hostile armored column','Eliminate the local '+name+' strike force.');add('defend',military,'Defend the local outpost','Repel '+name+' attackers and protect the command post.');add('salvage',military,'Battlefield salvage recovery','Recover wrecks from a contested settlement.');add('mine',military,'Surface mineral extraction','Collect surface deposits under hostile patrol pressure.');add('raid',military,machine?'Machine foundry raid':'Military stronghold raid','Destroy hostile command installations.');add('siegebreak',military,'Break the fortified line','Destroy defensive installations and evacuate.')}
 let border=intel.neighbors.filter(x=>x.distance<=50&&isOrganicFaction(x.id)&&eligible(x.id)).sort((a,b)=>a.distance-b.distance)[0];if(border&&!isHiveFaction(a)){let before=board.length;if(isHiveFaction(border.id))add('hunt',border.id,'Border infestation','Destroy nests near the Hive frontier.');else add('hunt',NORTH_ID,'North border incursion','Eliminate encroaching botanical organisms.',{id:system.id+'-'+issuedDay+'-north-incursion'});if(board.length>before){let invasion=board.pop();board.splice(Math.min(4,board.length),0,invasion)}}
 }
 if(!board.length)return [];
 let count=Math.min(board.length,hiveLocal||northLocal?7:intel.zone==='Core territory'?5:7);
 return board.slice(0,count).map(e=>isHiveFaction(a)?hiveContract(e,a):normalizeEnemy(e))
}
export function conquestAvailable(s,system=SYSTEMS[s.system]){if(system.tradeHub||s.sandbox?.treaties?.[treatyKey(s.allegiance,owner(s,system))]?.alliance||s.sandbox?.treaties?.[treatyKey(s.allegiance,owner(s,system))]?.ceasefire)return false;let used=s.contractLedger?.[system.id];return !(used?.month===campaignMonth(s)&&used.used.includes('conquest'))}
export function consumeContract(s,c){if(c.type==='free')return;let id=c.systemId??s.system,month=c.boardMonth??campaignMonth(s);s.contractLedger??={};let entry=s.contractLedger[id];if(!entry||entry.month!==month)entry=s.contractLedger[id]={month,used:[]};let key=c.conquest?'conquest':c.id;if(!entry.used.includes(key))entry.used.push(key)}
export function missionDays(c){return c.type==='free'?1:c.type==='boss'?4:['caveAssault','eggPurge','siegebreak','mine'].includes(c.type)?3:2}
export function operational(m){return m.condition>0&&!m.repairUntil}
export function upkeep(s){let carrier=240+Object.keys(SHIP.reduce((a,v)=>(a[v[0]]=1,a),{})).reduce((n,k)=>n+35*(Number(s.ship[k])||0),0),fleet=s.squad.filter(m=>m.condition>0||m.repairUntil).reduce((n,m)=>n+65+Math.round(chassis(m.id).cost*.035),0),outposts=Object.values(s.bases||{}).reduce((n,b)=>n+BASES.reduce((v,[k])=>v+20*(b[k]||0),0),0);return {carrier,fleet,outposts,total:carrier+fleet+outposts}}
export function repairQuote(s,m){let damage=Math.max(0,1-m.condition),modules=Object.values(m.integrity||{}).filter(v=>v<.999).length,plates=Object.values(m.plateIntegrity||{}).filter(v=>v<.999).length,needs=damage>.001||modules||plates,discount=Math.max(.45,1-(s.ship.hangar||0)*.15);return {credits:needs?Math.ceil((damage*(400+chassis(m.id).cost*.06)+modules*45+plates*30)*discount):0,days:needs?Math.max(1,Math.ceil((1+damage*5+modules*.35+plates*.2)*discount)):0}}
export function queueRepair(s,m){let q=repairQuote(s,m);if(m.repairUntil||!q.days||!pay(s,q.credits,isHiveFaction(s.allegiance)?Math.ceil(q.days/2):0))return false;m.repairStart=s.day;m.repairUntil=s.day+q.days;return true}

const GALACTIC_FACTIONS=FACTIONS.map(f=>f.id);
const galaxyClamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const galaxyName=id=>FACTIONS.find(f=>f.id===id)?.name||id;
const galaxyDistance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export function initGalaxy(s){
 if(s.galaxy?.version===1){if(!s.galaxy.hiveWarPolicy){for(let a of GALACTIC_FACTIONS)for(let b of GALACTIC_FACTIONS)if(a!==b&&(isHiveFaction(a)||isHiveFaction(b))){s.galaxy.relations[a][b]=-100;if(s.sandbox?.treaties)delete s.sandbox.treaties[treatyKey(a,b)]}s.galaxy.hiveWarPolicy=true}return s.galaxy}
 const g={version:1,relations:{},economy:{},fleets:[],events:[],nextFleet:1};
 for(const a of GALACTIC_FACTIONS){
  g.relations[a]={};g.economy[a]={resources:120,tech:1,licenses:{},wins:0,losses:0};
  for(const b of GALACTIC_FACTIONS)g.relations[a][b]=a===b?100:0;
 }
 const r=seeded(88123);
 for(let i=0;i<GALACTIC_FACTIONS.length;i++)for(let j=i+1;j<GALACTIC_FACTIONS.length;j++){
  let a=GALACTIC_FACTIONS[i],b=GALACTIC_FACTIONS[j],v=Math.round((r()-.5)*90);
  if(isHiveFaction(a)||isHiveFaction(b))v=-100;else if(a==='Nomad'||b==='Nomad')v-=25;
  g.relations[a][b]=g.relations[b][a]=galaxyClamp(v,-100,100);
 }
 g.hiveWarPolicy=true;s.galaxy=g;
 for(const a of GALACTIC_FACTIONS){
  const stars=SYSTEMS.filter(x=>!x.tradeHub&&owner(s,x)===a);
  if(!stars.length)continue;
  for(let i=0;i<Math.min(3,Math.max(1,Math.ceil(stars.length/8)));i++){
   const p=stars[Math.floor(r()*stars.length)];
   g.fleets.push({id:g.nextFleet++,faction:a,system:p.id,target:null,from:null,depart:null,arrive:null,strength:45+Math.round(r()*30),order:'Patrol',ready:s.day+i});
  }
 }
 return g;
}
export function galaxyRelation(s,a,b){if(a===b)return 100;if(isHiveFaction(a)||isHiveFaction(b))return -100;let v=initGalaxy(s).relations[a]?.[b]??0,p=s.sandbox?.treaties?.[treatyKey(a,b)];return p?.alliance?Math.max(60,v):p?.ceasefire?Math.max(-10,v):v}
export function galaxyDiplomacy(v){return v>=60?'Alliance':v>=25?'Friendly':v<=-40?'War':v<=-15?'Hostile':'Neutral'}
function galaxyShift(g,a,b,n){if(a===b||isHiveFaction(a)||isHiveFaction(b)||!g.relations[a]||!g.relations[b])return;g.relations[a][b]=g.relations[b][a]=galaxyClamp(g.relations[a][b]+n,-100,100)}
function galaxyEvent(s,type,message,system=null,a=null,b=null){let g=initGalaxy(s),e={day:s.day,type,message,system,a,b};g.events.unshift(e);g.events=g.events.slice(0,80);if(['battle','conquest','war','peace','alliance','technology'].includes(type))archiveEvent(s,type,message,{system,a,b});return e}
export function galaxyFleetPosition(s,f){let a=SYSTEMS[f.from??f.system],b=SYSTEMS[f.target??f.system];if(!a||!b)return null;let t=f.target==null?0:galaxyClamp((s.day-f.depart)/Math.max(1,f.arrive-f.depart),0,1);return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t}}
export function galaxyStep(s){
 const g=initGalaxy(s),r=seeded((s.day||1)*73856093+19349663),today=s.day,stars=SYSTEMS.filter(x=>!x.tradeHub),events=[];
 const record=(type,msg,sys=null,a=null,b=null)=>{galaxyEvent(s,type,msg,sys,a,b);if(type==='conquest'||type==='war'||type==='alliance'||type==='technology')events.push('Galactic news · '+msg)};
 const controlled=id=>stars.filter(x=>owner(s,x)===id);
 const protectedSystem=id=>s.active&&id===s.system;
 // Factions collect industrial output and fund a small independent fleet budget.
 for(const a of GALACTIC_FACTIONS){
  let e=g.economy[a],owned=controlled(a);if(!owned.length)continue;
  e.resources=Math.min(600,e.resources+owned.reduce((n,x)=>n+1+x.rich*.35,0));
  if(today%(a==='Null'?9:12)===0&&e.resources>=90&&e.tech<5){e.resources-=90;e.tech++;record('technology',galaxyName(a)+' advances fleet technology to Mk '+e.tech,null,a)}
  let count=g.fleets.filter(f=>f.faction===a).length,cap=Math.min(4,Math.max(1,Math.ceil(owned.length/6)));
  if(today%5===0&&count<cap&&e.resources>=65){let p=owned[Math.floor(r()*owned.length)];e.resources-=65;g.fleets.push({id:g.nextFleet++,faction:a,system:p.id,target:null,from:null,depart:null,arrive:null,strength:55,order:'Muster',ready:today+1});record('fleet',galaxyName(a)+' commissions a fleet at '+p.name,p.id,a)}
 }
 // Resolve moving fleets on arrival; wars change ownership, not merely map colour.
 let captures=0;
 for(const f of [...g.fleets].sort((a,b)=>a.id-b.id)){
  if(f.target==null||f.arrive>today)continue;
  let dst=SYSTEMS[f.target],src=SYSTEMS[f.from??f.system],enemy=owner(s,dst),a=f.faction,e=g.economy[a];
  f.target=null;f.from=null;f.depart=null;f.arrive=null;f.ready=today+1;
  if(enemy===a){f.system=dst.id;f.order='Resupply';f.strength=Math.min(100,f.strength+8);continue}
  let rel=galaxyRelation(s,a,enemy);
  if(rel>-40||protectedSystem(dst.id)||captures>=2||!controlled(a).length){
   if(rel>-15){f.system=dst.id;f.order='Trade visit';galaxyShift(g,a,enemy,3);e.resources=Math.min(600,e.resources+7);let market=civilianMarket(s,dst);market.food=Math.min(240,market.food+4);market.goods=Math.min(200,market.goods+3);market.prosperity=Math.min(100,market.prosperity+2);record('trade',galaxyName(a)+' trades with '+galaxyName(enemy)+' at '+dst.name,dst.id,a,enemy)}
   else {f.system=src.id;f.order='Retreat'}
   continue;
  }
  let defenders=g.fleets.filter(x=>x.faction===enemy&&x.system===dst.id&&x.target==null),defense=34+dst.danger*7+g.economy[enemy].tech*7+defenders.reduce((n,x)=>n+x.strength*.42,0);
  let leader=commanderFor(s,a),attack=f.strength*(.85+e.tech*.12+(a==='Null'?.08:0)+leader.offense)*(0.8+r()*.45)+Object.keys(e.licenses).length*2;
  galaxyShift(g,a,enemy,-6);
  if(attack>defense){
   s.territory??={};s.territory[dst.id]=a;captures++;f.system=dst.id;f.order='Occupation';f.strength=Math.max(20,f.strength-18-Math.floor(r()*13));e.wins++;g.economy[enemy].losses++;leader.wins++;commanderFor(s,enemy).losses++;
   for(const x of defenders){x.strength-=24;x.ready=today+2;x.order='Retreat'}
   record('conquest',galaxyName(a)+' captures '+dst.name+' from '+galaxyName(enemy),dst.id,a,enemy);
  }else{
   f.system=src.id;f.order='Retreat';f.strength-=20+Math.floor(r()*20);e.losses++;g.economy[enemy].wins++;leader.losses++;commanderFor(s,enemy).wins++;
   for(const x of defenders)x.strength-=8;
   record('battle',galaxyName(enemy)+' repels '+galaxyName(a)+' at '+dst.name,dst.id,a,enemy);
  }
 }
 g.fleets=g.fleets.filter(f=>f.strength>8&&controlled(f.faction).length);
 // Diplomatic drift, trade agreements and occasional border disputes.
 if(today%3===0){
  for(let i=0;i<3;i++){
   let a=GALACTIC_FACTIONS[Math.floor(r()*GALACTIC_FACTIONS.length)],b=GALACTIC_FACTIONS[Math.floor(r()*GALACTIC_FACTIONS.length)];
   if(a===b||isHiveFaction(a)||isHiveFaction(b)||!controlled(a).length||!controlled(b).length)continue;
   if(s.sandbox?.treaties?.[treatyKey(a,b)]?.alliance||s.sandbox?.treaties?.[treatyKey(a,b)]?.ceasefire)continue;let old=galaxyRelation(s,a,b),delta=old<=-40?(r()<.25?15:2):r()<.55?6:-12;
   galaxyShift(g,a,b,delta);let v=galaxyRelation(s,a,b);
   if(old>-40&&v<=-40)record('war',galaxyName(a)+' and '+galaxyName(b)+' enter open war',null,a,b);
   else if(old<=-40&&v>-40)record('peace',galaxyName(a)+' and '+galaxyName(b)+' agree a ceasefire',null,a,b);
   else if(old<60&&v>=60)record('alliance',galaxyName(a)+' and '+galaxyName(b)+' establish an alliance',null,a,b);
  }
 }
 // Captains plan local routes, prioritising hostile borders, trade, then patrols.
 for(const f of g.fleets){
  if(f.target!=null||f.ready>today||s.sandbox?.space?.engagement?.fleet===f.id)continue;
  let a=f.faction,e=g.economy[a],src=SYSTEMS[f.system],own=controlled(a);
  if(!own.length)continue;
  if(owner(s,src)===a&&f.strength<85&&e.resources>=8){e.resources-=8;f.strength=Math.min(100,f.strength+15)}
  let nearby=stars.filter(x=>x.id!==src.id&&galaxyDistance(src,x)<=125&&!protectedSystem(x.id));
  let war=nearby.filter(x=>galaxyRelation(s,a,owner(s,x))<=-40),trade=nearby.filter(x=>owner(s,x)!==a&&galaxyRelation(s,a,owner(s,x))>=-14),home=nearby.filter(x=>owner(s,x)===a);
  let pool=f.strength<(commanderFor(s,a).style==='Fortifier'?60:38)?home:war.length&&r()<(commanderFor(s,a).style==='Raider'?.85:.58)?war:trade.length&&r()<.42?trade:home;
  if(!pool.length)pool=own.filter(x=>x.id!==src.id);
  if(!pool.length){f.ready=today+2;continue}
  let dst=pool[Math.floor(r()*pool.length)],enemy=owner(s,dst);f.from=src.id;f.target=dst.id;f.depart=today;f.arrive=today+Math.max(2,Math.ceil(galaxyDistance(src,dst)/28));f.order=enemy===a?'Patrol':galaxyRelation(s,a,enemy)<=-40?'Invasion':'Trade';
 }
 // AI learns from allies or conquest, with licenses boosting its combat strength.
 for(const a of GALACTIC_FACTIONS)for(const b of GALACTIC_FACTIONS){
  if(a===b||g.economy[a].licenses[b]||!controlled(a).length)continue;
  let original=stars.filter(x=>x.faction===b),method=galaxyRelation(s,a,b)>=60?'diplomacy':original.length&&original.every(x=>owner(s,x)===a)?'conquest':null;
  if(method){g.economy[a].licenses[b]=method;record('technology',galaxyName(a)+' acquires '+galaxyName(b)+' technology by '+method,null,a,b)}
 }
 syncFactionTech(s);return events;
}

export function advanceDays(s,days=1){let events=[];for(let i=0;i<Math.max(0,Math.floor(days));i++){let previous=campaignMonth(s),before={balance:isHiveFaction(s.allegiance)?(s.food||0):(s.credits||0),alloy:s.ore||0},eventStart=events.length;s.day=(s.day||1)+1;let completions=[],pendingJobs=(s.exchange?.jobs||[]).filter(j=>j.status==='building'&&j.ready<=s.day),pendingFreight=(s.exchange?.materialOrders||[]).filter(o=>o.status==='shipping'&&o.ready<=s.day);events.push(...galaxyStep(s),...sandboxDay(s),...exchangeDay(s));for(let j of pendingJobs)if(j.status==='ready')completions.push({kind:'production',name:chassis(j.chassis).name,detail:'Factory ready · '+SYSTEMS[j.system].name});for(let o of pendingFreight)if(o.status==='ready')completions.push({kind:'freight',name:o.quantity+' '+(exchangeItem(o.key)?.name||o.key),detail:'Freight arrived · '+SYSTEMS[o.system].name});for(let m of s.squad)if(m.repairUntil&&m.repairUntil<=s.day){let serviceEnd=m.repairUntil,serviceStart=m.repairStart??null;delete m.repairUntil;delete m.repairStart;m.condition=1;delete m.integrity;delete m.plateIntegrity;completions.push({kind:'service',name:m.name,detail:isHiveFaction(s.allegiance)?'Regenerated':'Repairs complete',start:serviceStart,end:serviceEnd});events.push(m.name+' repairs complete')}if(campaignMonth(s)!==previous){let income=collectTerritory(s),bill=upkeep(s),hive=isHiveFaction(s.allegiance),key=hive?'food':'credits',cost=hive?broodUpkeep(s):bill.total,tribute=hive?foodCost(income.credits):income.credits,due=cost+(s.maintenanceDebt||0),paid=Math.min(s[key]||0,due);s[key]-=paid;s.maintenanceDebt=due-paid;s.lastMonthlyStatement={month:previous,income:tribute,alloy:income.ore,upkeep:cost,paid,debt:s.maintenanceDebt};events.push('Month '+campaignMonth(s)+' · contracts refreshed · upkeep '+(hive?cost+' food':'₡'+cost)+' · tribute '+(hive?tribute+' food':'₡'+tribute)+(s.maintenanceDebt?' · unpaid '+s.maintenanceDebt:''))}recordCampaignDay(s,before,events.slice(eventStart),campaignMonth(s)!==previous,completions)}s.log.unshift(...events.reverse());s.log=s.log.slice(0,30);return events}
export function payMaintenanceDebt(s){let key=isHiveFaction(s.allegiance)?'food':'credits',paid=Math.min(s[key]||0,s.maintenanceDebt||0);s[key]-=paid;s.maintenanceDebt=(s.maintenanceDebt||0)-paid;return paid}

export const AMMO_TYPES=[{id:'standard',name:'Standard',damage:1,penetration:1,cost:1},{id:'hollow',name:'Hollow-point / expanding',damage:1.30,penetration:.48,cost:1.50},{id:'ap',name:'Armor-piercing',damage:.90,penetration:1.85,cost:1.85}];
export function selectableAmmo(id){return ['Pulse','Minigun','Autocannon','Rail','Scatter','Repeater','Gauss','Tempest'].includes(id)}
export function ammoProfile(m,side,id=m?.[side]){return (selectableAmmo(id)&&AMMO_TYPES.find(t=>t.id===m?.ammoType?.[side]))||AMMO_TYPES[0]}
export const ammoMarketKey=(m,side)=>'ammo:'+m[side]+':'+ammoProfile(m,side).id;
export function ammoPrice(m,side,s=null){return s?(exchangeQuote(s,ammoMarketKey(m,side))?.buy||0):Math.round((AMMO_PRICES[m[side]]||0)*ammoProfile(m,side).cost*50)/100}
export function queenPenetration(w){return !!w&&(['Missile','Siege','Nova','Singularity','Rail','Gauss'].includes(w.id)||w.ammoType==='ap'&&['Autocannon','Tempest'].includes(w.id)&&w.penetration>=1.8)}

export function ammoSaleValue(m,side,quantity,s=null){return money((s?exchangeQuote(s,ammoMarketKey(m,side)).sell:ammoPrice(m,side)*.60)*Math.min(ammoStock(m,side),Math.max(0,Math.floor(Number(quantity)||0))))}
export function sellAmmo(s,m,side,quantity){let n=Math.min(ammoStock(m,side),Math.max(0,Math.floor(Number(quantity)||0)));if(!n||m.repairUntil)return {quantity:0,credits:0};let result=exchangeSell(s,ammoMarketKey(m,side),n);if(!result.ok)return {quantity:0,credits:0};m.ammoStock??={};m.ammoStock[side]=ammoStock(m,side)-n;return {quantity:n,credits:result.credits}}

// Employer-issued standard rounds are temporary mission supplies, never tradeable stock.
export function missionAmmo(m,side){if(!AMMO[m[side]])return null;return m.autoAmmo!==false&&ammoProfile(m,side).id==='standard'?ammoCount(m,side):ammoReady(m,side)}
export function remainingPaidAmmo(m,side,initial,remaining,alive=true){let stock=ammoStock(m,side),paid=Math.min(stock,Math.max(0,initial||0)),issued=Math.max(0,initial-paid),used=Math.max(0,initial-(remaining||0));return Math.max(0,stock-(alive?Math.min(paid,Math.max(0,used-issued)):paid))}

export const BROOD_SPECIES=[{id:'mite',name:'Brood mite',cost:0,rep:0,role:'Tiny fast scout',hp:17,speed:25.2},{id:'runner',name:'Scuttler',cost:180,rep:0,role:'Fast melee hunter',hp:47,speed:22.2},{id:'roach',name:'Chitin roach',cost:350,rep:0,role:'Armored generalist',hp:76,speed:14.6},{id:'warrior',name:'Blade warrior',cost:700,rep:8,role:'Heavy melee assault',hp:147,speed:12.6},{id:'bile',name:'Bile crusher',cost:950,rep:12,role:'Ranged acid support',hp:181,speed:8.6},{id:'flyer',name:'Winged shrieker',cost:1100,rep:15,role:'Flying acid attacker',hp:64,speed:21},{id:'titan',name:'Hive titan',cost:2400,rep:25,role:'Siege beast',hp:392,speed:6.6}];
export function broodUnit(species,name){let b=BROOD_SPECIES.find(x=>x.id===species)||BROOD_SPECIES[1];return {...mech('Scout',name||b.name,'',''),species:b.id,jumpJets:0,eject:0,autoAmmo:false}}
export function initHive(s){if(isHiveFaction(s.allegiance)&&!Number.isFinite(s.food)){s.food=Math.max(120,Math.floor((s.credits||0)/10));s.maintenanceDebt=0}if(!isHiveFaction(s.allegiance)||(s.hiveRosterReady&&s.squad.length&&s.squad.every(m=>BROOD_SPECIES.some(b=>b.id===m.species))))return s;s.humanReserve=s.squad;s.squad=[];for(let species of ['warrior','runner','bile'])s.squad.push(broodUnit(species,lanceCallsign(s)));s.mainMech=0;s.hiveRosterReady=true;return s}
export function hiveContract(c,allegiance=isHiveFaction(c.client)?c.client:'Hive'){let other=allegiance==='Hive'?'Crimson':'Hive',enemy=c.enemy===allegiance?other:c.enemy;if(isHiveFaction(enemy))return {...c,client:allegiance,enemy,hiveWar:true};return {...c,client:allegiance,enemy:enemy||'Union'}}

export function frameArmor(m,key){let id=frameId(m,key),heavy=['Bulwark','Aegis','Titan','Goliath','Kodiak','Atlas','Behemoth','Tank','Cerberus'],light=['Scout','Raptor','Jackal','Falcon','Phantom','Hover'],special={Obsidian:{core:1.35,reactor:1.55,left:1.12,right:1.12},Lynx:{sensor:1.35,legs:.88},Anvil:{core:1.28,left:1.45,right:1.45},Warden:{left:1.30,right:1.30,core:1.18},Viper:{left:1.25,right:1.25,legs:.88}};return special[id]?.[key]??(heavy.includes(id)?(key==='core'?1.42:key==='left'||key==='right'?1.32:key==='legs'?1.20:1.10):light.includes(id)?(key==='legs'?.85:key==='core'?.78:.90):1)}
export function storageCapacity(s){return 24+12*(s.ship.storage||0)}
export function storageSize(item){return item.kind==='frame'?(item.slot==='core'||item.slot==='legs'?4:2):3}
export function storageUsed(s){return (s.storage||[]).reduce((sum,i)=>sum+storageSize(i),0)}
export function storePart(s,item){if(storageUsed(s)+storageSize(item)>storageCapacity(s))return false;(s.storage??=[]).push({...item});return true}
export function storedValue(item,s=null){if(s)return money(exchangeQuote(s,partMarketKey(item)).sell*Math.max(.05,Math.min(1,item.condition??1)));return Math.floor((item.kind==='frame'?framePrice(item.id,item.slot).credits:weapon(item.id).cost)*.5*Math.max(.15,Math.min(1,item.condition??1)))}

export function exchangePart(s,m,kind,slot,id){if(m.repairUntil||!m.condition)return {ok:false,reason:'Unit unavailable'};let current=kind==='frame'?(m.frames?.[slot]||m.id):m[slot],actual=kind==='frame'&&!id?m.id:id;if(current===actual)return {ok:false,reason:'Already installed'};if(kind==='frame'&&(!FRAME_SLOTS[slot]||!FRAME_PROFILES[actual]||chassis(actual).kind!==chassis(m.id).kind)||kind==='weapon'&&(!['left','right'].includes(slot)||!WEAPONS.some(w=>w.id===actual)))return {ok:false,reason:'Incompatible component'};let stock=s.storage||[],index=stock.findIndex(v=>v.kind===kind&&v.id===actual&&(kind==='weapon'||v.slot===slot)),key=partMarketKey({kind,slot,id:actual});if(index<0&&!localPartAvailable(s,kind,slot,actual))return {ok:false,reason:'Not stocked at this location; use an owned spare or visit a supplier'};let old=current?{kind,slot,id:current,condition:m.integrity?.[slot]??m.condition??1}:null,used=storageUsed(s)-(index>=0?storageSize(stock[index]):0)+(old?storageSize(old):0);if(used>storageCapacity(s))return {ok:false,reason:'Storage full — sell spare parts or upgrade storage'};if(kind==='weapon'&&ammoStock(m,slot)>0)return {ok:false,reason:'Sell the old ammunition before swapping the weapon'};let cost={credits:0,ore:0};if(index<0){let order=exchangeBuy(s,key);if(!order.ok)return {ok:false,reason:order.reason};cost.credits=order.cost}s.storage??=[];let recovered=index>=0?s.storage.splice(index,1)[0]:null;if(old)s.storage.push(old);if(kind==='frame'){m.integrity??={};m.integrity[slot]=Math.max(.05,Math.min(1,recovered?.condition??1));m.frames??={};if(actual===m.id)delete m.frames[slot];else m.frames[slot]=actual}else{m[slot]=actual;for(let field of ['ammoStock','ammoLoad','ammoType'])if(m[field])delete m[field][slot]}return {ok:true,cost}}

export const NORTH_ID='Nomad'; // Retain original save identifier for North.
export const isHiveFaction=id=>id==='Hive'||id==='Crimson';
export const isOrganicFaction=id=>isHiveFaction(id)||id===NORTH_ID;
export function normalizeEnemy(c){return ['caveAssault','eggPurge','boss'].includes(c.type)&&!isHiveFaction(c.enemy)&&!isHiveFaction(c.client)?{...c,enemy:'Hive'}:c}
export function spawnLimits(c,cave){let tier=Math.max(1,Math.min(5,Math.floor(c.tier)||1)),hive=isHiveFaction(c.enemy);if(c.enemy===NORTH_ID)return {active:Math.min(18,7+tier*2),total:Math.max(c.target||0,20+tier*5)};if(c.hiveRecruit)return {active:hive?5:2,total:Math.max(c.target||0,hive?14:4)};return {active:c.hiveWar?50:cave?Math.min(18,10+tier*2):hive?Math.min(24,12+tier*2):Math.min(8,3+tier),total:Math.max(['intercept','hunt'].includes(c.type)?Number(c.target)||0:0,c.hiveWar?65+tier*10:hive?36+tier*8:8+tier*3,c.type==='defend'?(hive?Math.ceil((c.target||100)/12)*3:Math.ceil((c.target||100)/28)*2):0)}}

export function autoRepairFleet(s,vehicles=s.squad){let scheduled=[],unfunded=[];for(let m of vehicles){if(m.autoRepair!==true||m.condition<=0||m.repairUntil)continue;let q=repairQuote(s,m);if(!q.days)continue;if(queueRepair(s,m)){scheduled.push(m.name);s.log.unshift(m.name+' · automatic repair scheduled · '+(isHiveFaction(s.allegiance)?foodCost(q.credits)+' food':'₡'+q.credits)+' · '+q.days+' days')}else unfunded.push(m.name)}if(unfunded.length)s.log.unshift('Automatic repair awaiting funds: '+unfunded.join(', '));s.log=s.log.slice(0,30);return {scheduled,unfunded}}
export function affordableStock(s,m,side){let spec=AMMO[m[side]],q=exchangeQuote(s,ammoMarketKey(m,side));if(!spec||!q)return 0;return Math.min(spec[1],ammoStock(m,side)+Math.min(q.stock,Math.floor(Math.max(0,Math.round(s.credits*100))/Math.round(q.buy*100))))}
export function tradeAmmoTo(s,m,side,target){let old=ammoStock(m,side);if(!exchangeAccess(s)||!operational(m)||!AMMO[m[side]])return {ok:false,stock:old,delta:0,credits:0};let next=Math.min(affordableStock(s,m,side),Math.max(0,Math.floor(Number(target)||0))),delta=next-old,credits=0;if(delta>0){let r=exchangeBuy(s,ammoMarketKey(m,side),delta);if(!r.ok)return {ok:false,stock:old,delta:0,credits:0};credits=-r.cost;(m.ammoStock??={})[side]=next}else if(delta<0){let r=sellAmmo(s,m,side,-delta);credits=r.credits;delta=-r.quantity}(m.ammoLoad??={})[side]=ammoStock(m,side);return {ok:true,stock:ammoStock(m,side),delta,credits}}

export function humanReinforcementPlan(c){if(c.enemy===NORTH_ID)return {initial:5,interval:20,batch:2,dropChance:0};if(c.hiveRecruit)return {initial:1,interval:48,batch:1,dropChance:0};let tier=Math.max(1,Math.min(5,Math.floor(c.tier)||1));return {initial:Math.min(5,2+Math.ceil(tier/2)),interval:30-tier*2,batch:tier>=4?2:1,dropChance:.55}}

export const RIVAL_BROODS=[{id:'ember',name:'Ember Brood',color:0xae503b},{id:'violet',name:'Violet Brood',color:0x7855a2},{id:'ash',name:'Ash Brood',color:0x8b9298}];
export function rivalBrood(system,month){return RIVAL_BROODS[(system+month)%RIVAL_BROODS.length]}
export function foodCost(credits){return Math.max(0,Math.ceil((Number(credits)||0)/10))}
export function broodUpkeep(s){return 12+s.squad.filter(m=>m.condition>0||m.repairUntil).reduce((n,m)=>n+Math.ceil((BROOD_SPECIES.find(b=>b.id===m.species)?.hp||40)/20),0)}
export function hatchQuote(b){return {food:Math.max(8,foodCost(b.cost)),ore:Math.max(1,Math.ceil(b.hp/45))}}
export function hatchCreature(s,b){let q=hatchQuote(b);if(!isHiveFaction(s.allegiance)||s.squad.length>=50||reputation(s)<b.rep||s.food<q.food||s.ore<q.ore)return false;s.food-=q.food;s.ore-=q.ore;s.squad.push(broodUnit(b.id,lanceCallsign(s)));return true}
export function killFood(u,tier=1){return u.bug?Math.max(3,Math.round(u.c.size*4)):Math.round(14+u.c.size*4+tier*2)}

export const BROOD_LIMIT=50;
export const BIO_UPGRADES=[{id:'carapace',name:'Reinforced carapace',food:18,ore:4,desc:'+18% armor per level'},{id:'vitality',name:'Dense tissue',food:16,ore:3,desc:'+12% component health per level'},{id:'muscle',name:'Predatory muscles',food:14,ore:2,desc:'+8% movement speed per level'},{id:'venom',name:'Corrosive glands',food:20,ore:3,desc:'+15% bite and acid damage per level'},{id:'digestion',name:'Accelerated digestion',food:22,ore:4,desc:'+15% acid recovery per level (ranged creatures)'}];
export const BUG_REGIONS={sensor:'Head',core:'Carapace',left:'Left limbs',right:'Right limbs',legs:'Locomotion',reactor:'Vital organs'};
export const BUG_PROFILES={mite:[.34,2.10,.35,.20],roach:[1.15,1.22,1.55,.48],runner:[.72,1.85,.95,.28],warrior:[1.7,1.05,3,.55],bile:[1.95,.72,3.7,.42],flyer:[.95,1.75,1.3,.25],titan:[3.1,.55,8,.70]};
export function bugTraits(m){let a=BUG_PROFILES[m.species]||BUG_PROFILES.roach,b=m.bio||{};return {size:1.7*a[0],speed:12*a[1]*(1+.08*(b.muscle||0)),hp:70*a[2]*.70*(1+.12*(b.vitality||0)),armor:a[3]*1.20*(1+.18*(b.carapace||0)),damage:1+.15*(b.venom||0)}}
export function bugComponent(m,key,max=bugTraits(m).hp){let t=bugTraits(m),fraction={core:1,left:.42,right:.42,legs:.65,sensor:.30,reactor:.48}[key]||0,modifier={core:1.35,left:.85,right:.85,legs:.70,sensor:1.2,reactor:.55}[key]||0;return {hp:max*fraction,plate:max*fraction*t.armor*modifier}}
export function evolveBug(s,m,id){let u=BIO_UPGRADES.find(x=>x.id===id),lv=m.bio?.[id]||0;if(!u||!m.species||(id==='digestion'&&!['bile','flyer'].includes(m.species))||m.condition<=0||m.repairUntil||lv>=5||!factionTechAccess(s,bioFaction(id,lv+1))||s.food<u.food*(lv+1)||s.ore<u.ore*(lv+1))return false;s.food-=u.food*(lv+1);s.ore-=u.ore*(lv+1);(m.bio??={})[id]=lv+1;return true}

export function acidProfile(m){if(!['bile','flyer'].includes(m.species))return null;return {load:m.species==='bile'?34:27,recovery:(m.species==='bile'?7:8)*(1+.15*(m.bio?.digestion||0)),delay:1.6,unlock:35}}
export function acidRecover(u,dt,now){let p=acidProfile(u.config);if(!p)return false;u.digestion??=0;if(now>=(u.digestResume||0)){let organ=u.parts?.reactor,health=organ?.max?Math.max(0,organ.hp/organ.max):1;u.digestion=Math.max(0,u.digestion-dt*p.recovery*(.35+.65*health))}if(u.digestBlocked&&u.digestion<=p.unlock){u.digestBlocked=false;return true}return false}
export function acidSpend(u,now){let p=acidProfile(u.config);if(!p||u.digestBlocked||u.headless||u.parts?.sensor?.hp===0||u.parts?.reactor?.hp===0)return false;u.digestion=Math.min(100,(u.digestion||0)+p.load);u.digestResume=now+p.delay;if(u.digestion>=100)u.digestBlocked=true;return true}

export const treatyKey=(a,b)=>[a,b].sort().join('|');
const CMD_NAMES=['Voss','Arden','Kestrel','Sato','Mbeki','Novak','Rhee','Castor','Vega','Orlov'];
const CMD_STYLES=['Raider','Fortifier','Marksman','Maneuver','Attrition'];
export function initSandbox(s){
 let x=s.sandbox??={version:1};x.treaties??={};x.commanders??={};x.archive??=[];x.prisoners??=[];x.recruits??=[];x.intel??={};x.cooldowns??={};x.adaptation??={};x.civilians??={};x.space??={hull:100,shield:70,fighters:4,marines:8,engagement:null};x.ew??=0;x.amphibious??=false;
 for(let [i,f] of FACTIONS.entries()){if(!x.commanders[f.id]){let r=seeded(8807+i*793),style=CMD_STYLES[Math.floor(r()*CMD_STYLES.length)];x.commanders[f.id]={id:f.id+'-01',name:f.id==='Null'?'Directive '+(12+i):isHiveFaction(f.id)?(f.id==='Crimson'?'Scarlet Sovereign':'Brood mind '+(i+1)):f.id==='Nomad'?'The Root Crown':'General '+CMD_NAMES[i],style,offense:style==='Raider'?.13:style==='Attrition'?.08:.04,wins:0,losses:0}}}if(x.commanders[NORTH_ID])x.commanders[NORTH_ID].name='The Root Crown';if(x.commanders.Crimson)x.commanders.Crimson.name='Scarlet Sovereign';return x
}
export function commanderFor(s,id){return initSandbox(s).commanders[id]||null}
export function archiveEvent(s,type,message,details={}){let a=initSandbox(s).archive;a.unshift({day:s.day,type,message,...details});if(a.length>600)a.length=600}
export function civilianMarket(s,sys=SYSTEMS[s.system]){let x=initSandbox(s),id=sys.id;if(!x.civilians[id])x.civilians[id]={food:50+sys.rich*12,alloy:30+sys.rich*10,goods:40,prosperity:60};return x.civilians[id]}
// Recurring industrial credit income; separate from fabrication orders and ammunition sales.
export function factoryIncomeAt(s,sys){return s.allegiance&&!sys.tradeHub&&!isHiveFaction(s.allegiance)&&owner(s,sys)===s.allegiance?(s.bases?.[sys.id]?.factory||0)*28:0}
export function factoryDailyIncome(s){
 let fixed=0,lines=0,ammoRevenue=0,ammoCost=0,ammoRecorded=0,ammoPlants=0,ammoAlloy=0;
 for(const sys of SYSTEMS){
  if(!s.allegiance||sys.tradeHub||isHiveFaction(s.allegiance)||owner(s,sys)!==s.allegiance)continue;
  fixed+=factoryIncomeAt(s,sys);lines+=s.bases?.[sys.id]?.factory||0;
  if(!(s.bases?.[sys.id]?.ammoFactory>0))continue;
  ammoPlants++;
  const d=s.exchange?.ammoPlants?.[sys.id]?.lastDaily;
  if(d?.day!==s.day)continue;
  ammoRecorded++;ammoRevenue+=d.revenue;ammoCost+=d.cost;ammoAlloy+=d.alloy;
 }
 return {fixed,lines,ammoRevenue:money(ammoRevenue),ammoCost:money(ammoCost),ammoNet:money(ammoRevenue-ammoCost),ammoRecorded,ammoPlants,ammoAlloy};
}
export function sandboxDay(s){let x=initSandbox(s),events=[],g=initGalaxy(s);
 for(let sys of SYSTEMS){if(sys.tradeHub)continue;let m=civilianMarket(s,sys),f=owner(s,sys),war=g.fleets.some(v=>v.target===sys.id&&v.order==='Invasion');m.food=Math.max(0,Math.min(240,m.food+(war?-5:2)));m.alloy=Math.max(0,Math.min(240,m.alloy+(war?-3:sys.rich-1)));m.goods=Math.max(0,Math.min(200,m.goods+(war?-4:1)));m.prosperity=Math.max(5,Math.min(100,m.prosperity+(war?-3:1)));if(!war&&m.food>55&&m.alloy>40)g.economy[f].resources=Math.min(600,g.economy[f].resources+.12)}
 for(let [key,p] of Object.entries(x.treaties)){if(p.trade&&s.allegiance&&key.split('|').includes(s.allegiance)&&s.day%3===0&&!isHiveFaction(s.allegiance)){s.credits+=45;events.push('Trade agreement · ₡45 revenue')}}
 for(let [id,b] of Object.entries(s.bases||{})){let sys=SYSTEMS[id];if(!sys||owner(s,sys)!==s.allegiance)continue;let m=civilianMarket(s,sys);s.ore+=(b.refinery||0)*2;let income=factoryIncomeAt(s,sys)+(b.dock||0)*18+(b.farm||0)*12+(b.hab||0)*5;if(isHiveFaction(s.allegiance))s.food=(s.food||0)+(b.farm||0)*8;else s.credits+=income;m.food=Math.min(240,m.food+(b.farm||0)*4);m.goods=Math.min(200,m.goods+(b.factory||0)*3)}
 return events
}
export function marketQuote(s,kind){return exchangeQuote(s,'commodity:'+kind)}
export function civilianTradeAllowed(s){return !!(s.allegiance&&!isHiveFaction(s.allegiance)&&(atEquipmentMarket(s)||s.sandbox?.treaties?.[treatyKey(s.allegiance,owner(s,SYSTEMS[s.system]))]?.trade||s.sandbox?.treaties?.[treatyKey(s.allegiance,owner(s,SYSTEMS[s.system]))]?.alliance))}
export function civilianTrade(s,kind,buy,count=5){return tradeCargo(s,'commodity:'+kind,buy,count)}
export function negotiate(s,id,action,systemId=null){let x=initSandbox(s),a=s.allegiance;if(!a||id===a||!FACTIONS.some(f=>f.id===id))return 'Invalid counterpart';if(isHiveFaction(a)||isHiveFaction(id))return 'Hive civilizations are permanently at war; diplomacy unavailable';let g=initGalaxy(s),key=treatyKey(a,id),p=x.treaties[key]??={},rel=galaxyRelation(s,a,id),rep=s.rep[id]||0;if(action==='trade'){if(p.trade)return 'Agreement already signed';if(rel< -15||rep<10)return 'Requires non-hostile relations and 10 reputation';if(!pay(s,250,0))return 'Insufficient funds';p.trade=true;galaxyShift(g,a,id,8)}else if(action==='ceasefire'){if(p.ceasefire||p.alliance)return 'Already at peace';if(!pay(s,350,0))return 'Insufficient funds';p.ceasefire=true;galaxyShift(g,a,id,Math.max(0,-10-rel))}else if(action==='alliance'){if(p.alliance)return 'Already allied';if(rel<35||rep<45)return 'Requires relations +35 and personal reputation +45';if(!pay(s,800,10))return 'Insufficient funds';p.alliance=true;p.ceasefire=true;galaxyShift(g,a,id,Math.max(0,60-rel));s.factionLicenses??={};s.factionLicenses[id]='alliance'}else if(action==='demand'){let sys=SYSTEMS[systemId];if(!sys||sys.tradeHub||owner(s,sys)!==id)return 'Select a system owned by this faction';if(p.alliance)return 'End the alliance before demanding territory';if(x.cooldowns['demand:'+id]>s.day)return 'Demand cooldown active';let ours=g.economy[a],theirs=g.economy[id],power=g.fleets.filter(f=>f.faction===a).reduce((v,f)=>v+f.strength,0),other=g.fleets.filter(f=>f.faction===id).reduce((v,f)=>v+f.strength,0);x.cooldowns['demand:'+id]=s.day+14;if(rep<35||power<other*1.15||sys.danger>=4){galaxyShift(g,a,id,-15);archiveEvent(s,'diplomacy','Territorial demand refused by '+galaxyName(id),{system:sys.id,a,b:id});return 'Demand refused; relations worsened'}s.territory??={};s.territory[sys.id]=a;galaxyShift(g,a,id,-12)}else if(action==='break'){if(!p.alliance&&!p.ceasefire&&!p.trade)return 'No treaty';delete x.treaties[key];galaxyShift(g,a,id,-35);archiveEvent(s,'diplomacy','Treaty broken with '+galaxyName(id),{a,b:id});return null}else return 'Unknown action';archiveEvent(s,'diplomacy',action.toUpperCase()+' · '+galaxyName(a)+' / '+galaxyName(id),{a,b:id,system:systemId});return null}
export function espionage(s,id,steal=false){let x=initSandbox(s);if(!s.allegiance||id===s.allegiance||!FACTIONS.some(f=>f.id===id))return 'Invalid target';let key='spy:'+id;if((x.cooldowns[key]||0)>s.day)return 'Intelligence cell recovering';if(!pay(s,steal?700:250,steal?8:0))return 'Insufficient funds';let r=seeded(s.day*8971+FACTIONS.findIndex(f=>f.id===id)*57)(),chance=steal?.40+Math.min(.25,(x.intel[id]?.level||0)*.10):.82;x.cooldowns[key]=s.day+5;let success=r<chance;if(success){x.intel[id]={day:s.day,level:Math.min(3,(x.intel[id]?.level||0)+1),resources:initGalaxy(s).economy[id].resources,tech:initGalaxy(s).economy[id].tech,fleets:initGalaxy(s).fleets.filter(f=>f.faction===id).length};if(steal){s.factionLicenses??={};s.factionLicenses[id]='espionage'}}else{galaxyShift(initGalaxy(s),s.allegiance,id,-18);s.rep[id]=Math.max(-100,(s.rep[id]||0)-8)}let result=success?(steal?'Blueprints stolen':'Intelligence acquired'):'Agent detected';archiveEvent(s,'espionage',result+' · '+galaxyName(id),{a:s.allegiance,b:id});advanceDays(s,1);return result}
export function capturePilot(s,crew,faction,system=s.system){let x=initSandbox(s);if(!crew||crew.health<=0||['Hive','Crimson','Null',NORTH_ID].includes(faction)||['Hive','Crimson','Null'].includes(s.allegiance)||x.prisoners.length>=Math.min(40,8+Object.entries(s.bases||{}).filter(([id])=>SYSTEMS[id]&&owner(s,SYSTEMS[id])===s.allegiance).reduce((n,[,b])=>n+(b.brig||0)*4,0)))return false;x.prisoners.push({...crew,id:'pow-'+s.day+'-'+(x.nextPrisoner=(x.nextPrisoner||0)+1),faction,system,captured:s.day});archiveEvent(s,'prisoner',crew.name+' captured',{system,b:faction});return true}
export function resolvePrisoner(s,id,action){let x=initSandbox(s),i=x.prisoners.findIndex(p=>p.id===id),p=x.prisoners[i];if(!p)return 'Prisoner unavailable';if(action==='exchange'){s.credits+=250;galaxyShift(initGalaxy(s),s.allegiance,p.faction,8);s.rep[p.faction]=Math.min(100,(s.rep[p.faction]||0)+3)}else if(action==='recruit'){if(s.day-p.captured<3)return 'Requires 3 days for negotiation';if(!pay(s,350,0))return 'Insufficient funds';x.recruits.push({...p,health:100,role:'Pilot'})}else if(action==='release'){galaxyShift(initGalaxy(s),s.allegiance,p.faction,3)}else return 'Invalid action';x.prisoners.splice(i,1);archiveEvent(s,'prisoner',p.name+' · '+action,{b:p.faction});return null}
export function recordAdaptation(s,weaponId,damage){if(!weaponId||!Number.isFinite(damage)||damage<=0)return;let x=initSandbox(s);x.adaptation[weaponId]=Math.min(3000,(x.adaptation[weaponId]||0)+damage)}
export function adaptationResistance(s,id){return Math.min(.35,(s.sandbox?.adaptation?.[id]||0)/6000)}
export function startSpaceBattle(s,id){let x=initSandbox(s),v=x.space;if(isHiveFaction(s.allegiance)||!s.allegiance||v.engagement||atTradeHub(s)||v.hull<25||v.fighters<1)return 'Carrier unavailable';let f=initGalaxy(s).fleets.find(f=>f.id===id&&f.faction!==s.allegiance&&f.system===s.system&&f.target==null);if(!f||galaxyRelation(s,s.allegiance,f.faction)>-15)return 'No hostile fleet in this system';v.engagement={fleet:id,enemy:f.faction,hull:50+Math.round(f.strength*.65),shield:30+Math.round(f.strength*.25),fighters:Math.ceil(f.strength/20),turn:0,log:[],boarding:0};archiveEvent(s,'space','Carrier intercept · '+galaxyName(f.faction),{system:s.system,b:f.faction});return null}
export function spaceAction(s,action){let x=initSandbox(s),v=x.space,e=v.engagement;if(!e)return 'No active engagement';let r=seeded(s.day*329+e.turn*907+e.fleet*37),damage=0;if(action==='guns')damage=18+Math.floor(r()*10)+(s.ship.bombard||0)*6;else if(action==='fighters'){if(!v.fighters)return 'No fighters available';damage=v.fighters*6+Math.floor(r()*10);if(e.fighters&&r()<.36)v.fighters--;e.fighters=Math.max(0,e.fighters-1)}else if(action==='brace'){v.shield=Math.min(70,v.shield+24)}else if(action==='board'){if(e.shield>0||e.hull>50||v.marines<2)return 'Boarding requires enemy shields down, hull below 50 and 2 marines';v.marines-=2;e.boarding+=2+Math.floor(r()*3);damage=8;if(e.boarding>=7)e.hull=0}else if(action==='retreat'){v.engagement=null;advanceDays(s,1);archiveEvent(s,'space','Carrier disengaged',{system:s.system,b:e.enemy});return null}else return 'Invalid command';let absorb=Math.min(e.shield,damage);e.shield-=absorb;e.hull-=damage-absorb;e.turn++;e.log.unshift(action+' · '+damage+' damage');if(e.hull<=0){let g=initGalaxy(s),f=g.fleets.find(f=>f.id===e.fleet);if(f){f.strength-=45;f.ready=s.day+3;if(f.strength<=8)g.fleets=g.fleets.filter(z=>z!==f)}s.credits+=750;s.ore+=20;s.rep[e.enemy]=Math.max(-100,(s.rep[e.enemy]||0)-5);archiveEvent(s,'space','Enemy carrier '+(e.boarding>=7?'captured':'defeated'),{system:s.system,b:e.enemy});v.engagement=null;advanceDays(s,2);return null}let retaliation=9+e.fighters*3+Math.floor(r()*8);absorb=Math.min(v.shield,retaliation);v.shield-=absorb;v.hull=Math.max(0,v.hull-(retaliation-absorb));e.log.unshift('Enemy return fire · '+retaliation);if(v.hull<=0){v.hull=10;v.shield=0;v.engagement=null;archiveEvent(s,'space','Carrier emergency retreat',{system:s.system,b:e.enemy});advanceDays(s,3)}return null}

export const SALVAGE_GOODS=[['chitin','Chitin armor fragments',35],['limb','Alien limb sample',15],['titan','Titan carapace',180],['mech','Recovered mech components',120],['rareTech','Experimental targeting module',420],['bioCore','Rare brood core',280]];
export function exchangeCatalogue(){return [
 ...CHASSIS.map(v=>({key:'chassis:'+v.id,kind:'chassis',id:v.id,name:v.name,base:Math.max(650,v.cost),target:v.id==='Prototype'?1:v.cost>7000?9:18,batch:1})),
 ...WEAPONS.map(v=>({key:'weapon:'+v.id,kind:'weapon',id:v.id,name:v.name,base:Math.max(120,v.cost),target:36,batch:1})),
 ...CHASSIS.flatMap(v=>Object.keys(FRAME_SLOTS).map(slot=>({key:'frame:'+v.id+':'+slot,kind:'frame',id:v.id,slot,name:v.name+' · '+FRAME_SLOTS[slot],base:framePrice(v.id,slot).credits,target:24,batch:1}))),
 ...Object.keys(AMMO).flatMap(id=>(selectableAmmo(id)?AMMO_TYPES:[AMMO_TYPES[0]]).map(t=>({key:'ammo:'+id+':'+t.id,kind:'ammo',id,ammoType:t.id,name:weapon(id).name+' · '+t.name+' rounds',base:AMMO_PRICES[id]*t.cost*.5,target:Math.max(1200,AMMO[id][1]*12),batch:Math.min(100,AMMO[id][0])}))),
 ...SALVAGE_GOODS.map(([id,name,base])=>({key:'salvage:'+id,kind:'salvage',id,name,base,target:105,batch:1})),
 ...[['food','Food',3,540],['alloy','Alloy',12,540],['goods','Manufactured goods',8,540],['fuel','FTL fuel',30,360]].map(([id,name,base,target])=>({key:'commodity:'+id,kind:'commodity',id,name,base,target,batch:5}))
]}
let exchangeItems;
export function exchangeItem(key){exchangeItems??=Object.fromEntries(exchangeCatalogue().map(v=>[v.key,v]));return exchangeItems[key]}
const money=n=>Math.round(n*100)/100;
export function initExchange(s){let e=s.exchange??={version:1,items:{},jobs:[],nextJob:1};e.items??={};e.jobs??=[];e.nextJob??=1;e.local??={};e.materialOrders??=[];e.nextMaterialOrder??=1;e.ammoPlants??={};return e}
export function prepareExchange(s){let e=initExchange(s);for(let item of exchangeCatalogue())exchangeRow(s,item);return e}
function priceEntry(item,row){let supply=Math.max(.30,Math.min(2.8,1.55-.55*row.stock/item.target+row.pressure)),buy=Math.max(.05,money(item.base*supply));return {buy,sell:Math.max(.01,money(buy*.72)),stock:row.stock}}
function quoteRecord(s,item,row){let q=priceEntry(item,row),point=[s.day,q.buy,q.sell,q.stock],last=row.history.at(-1);if(last?.[0]===s.day)row.history[row.history.length-1]=point;else row.history.push(point);if(row.history.length>60)row.history.splice(0,row.history.length-60);return q}
function exchangeRow(s,item){let e=initExchange(s),r=e.items[item.key];if(!r){let seed=seeded(item.key.split('').reduce((n,v)=>Math.imul(n,31)+v.charCodeAt(0),91));let stock=item.id==='Prototype'?0:Math.max(1,Math.floor(item.target*(.45+seed()*.85)));r=e.items[item.key]={stock,pressure:0,history:[],used:[],stockScale:3};quoteRecord(s,item,r)}else if(r.stockScale!==3){if(item.id!=='Prototype')r.stock*=3;r.stockScale=3;quoteRecord(s,item,r)}r.used??=[];return r}
function supplierFactor(s,item,system){if(system.tradeHub)return 1;let faction=owner(s,system),native=techFaction(item.kind==='weapon'||item.kind==='ammo'?'weapons':'chassis',item.id),r=seeded(system.id*7919+item.key.split('').reduce((n,v)=>Math.imul(n,31)+v.charCodeAt(0),91)),market=s.sandbox?.civilians?.[system.id],prosperity=market?.prosperity??60;let factor=1.16-system.rich*.045+(r()-.5)*.12;if(native===faction)factor-=.18;if(item.kind==='commodity'){if(item.id==='food'&&system.biome==='Verdant moon')factor-=.19;if(item.id==='alloy'&&faction==='Helix')factor-=.17;if(item.id==='goods'&&['Astra','Zenith'].includes(faction))factor-=.15;if(item.id==='fuel'&&['Dust flats','Basalt badlands'].includes(system.biome))factor-=.12}if(prosperity<45)factor+=(45-prosperity)*.004;if((s.bases?.[system.id]?.factory||0)>0&&['chassis','frame','weapon'].includes(item.kind))factor-=.10;return Math.max(.76,Math.min(1.45,factor))}
// Independent local stock; galactic index remains shared.
function localSupplyTarget(s,item,system){
 if(isHiveFaction(owner(s,system))||item.id==='Prototype')return 0;
 let faction=owner(s,system),native=techFaction(item.kind==='weapon'||item.kind==='ammo'?'weapons':'chassis',item.id),r=seeded(system.id*104729+item.key.split('').reduce((n,v)=>Math.imul(n,31)+v.charCodeAt(0),191)),roll=r();
 if(!system.tradeHub&&['chassis','weapon','frame','ammo'].includes(item.kind)){
 let treaty=native&&s.sandbox?.treaties?.[treatyKey(faction,native)];
 if(native&&native!==faction&&!((treaty?.trade||treaty?.alliance)&&roll<.40))return 0;
 if(!native&&item.id!=='Scout'&&item.id!=='Pulse'&&roll<.24)return 0;
 }return Math.max(1,Math.round(item.target*(system.tradeHub?.85:.35+system.rich*.035)*(.65+r()*.65)));
}
function localInventory(s,item,system=SYSTEMS[s.system],write=false){
 let e=initExchange(s),target=localSupplyTarget(s,item,system),key=system.id+':'+item.key,existing=e.local[key],row=existing?{...existing,used:[...(existing.used||[])]}:{stock:target,day:s.day,owner:owner(s,system),used:[],stockScale:3};
 if(row.stockScale!==3){if(item.id!=='Prototype')row.stock=(row.used?.length||0)+Math.max(0,row.stock-(row.used?.length||0))*3;row.stockScale=3}
 let cycles=Math.floor(Math.max(0,s.day-(row.day??s.day))/5);
 if(cycles){if(target>0)row.stock=Math.min(Math.max(row.stock,target),row.stock+cycles*Math.max(1,Math.ceil(target*.25)));row.day+=cycles*5}
 if(row.owner!==owner(s,system)){row.owner=owner(s,system);if(target>row.stock)row.stock=Math.min(target,row.stock+Math.max(1,Math.ceil(target*.35)))}
 if(system.tradeHub&&!existing&&item.kind==='chassis'){let old=exchangeRow(s,item).used;if(old.length){row.used=old.slice();row.stock+=old.length}}
 if(write){e.local[key]=row;if(system.tradeHub&&item.kind==='chassis')exchangeRow(s,item).used=[]}return row
}
export function localMarketStock(s,key,system=SYSTEMS[s.system]){let item=exchangeItem(key);return item?localInventory(s,item,system).stock:0}
export function localPartAvailable(s,kind,slot,id){return !!(exchangeAccess(s)&&localMarketStock(s,partMarketKey({kind,slot,id}))>0)}
export function storedPartCount(s,kind,slot,id){return (s.storage||[]).filter(p=>p.kind===kind&&p.id===id&&(kind==='weapon'||p.slot===slot)).length}
export function workshopPartAvailable(s,m,kind,slot,id){let current=kind==='weapon'?m[slot]:(m.frames?.[slot]||m.id),actual=kind==='frame'&&!id?m.id:id;return actual===current||storedPartCount(s,kind,slot,actual)>0||localPartAvailable(s,kind,slot,actual)}
function localExchangePrice(s,item,row,system=SYSTEMS[s.system]){let q=priceEntry(item,row),factor=supplierFactor(s,item,system);return {...q,stock:localInventory(s,item,system).stock,buy:money(q.buy*factor),sell:Math.min(q.sell,Math.max(.01,money(q.buy*factor*.72))),globalBuy:q.buy,globalSell:q.sell,factor}}
function marketAllowedAt(s,system){let faction=owner(s,system);return !!(s.allegiance&&!isHiveFaction(s.allegiance)&&!isHiveFaction(faction)&&(system.tradeHub||faction===s.allegiance||s.sandbox?.treaties?.[treatyKey(s.allegiance,faction)]?.trade||s.sandbox?.treaties?.[treatyKey(s.allegiance,faction)]?.alliance))}
export function exchangeSuppliers(s,key,limit=6){let item=exchangeItem(key);if(!item)return [];let row=exchangeRow(s,item),origin=SYSTEMS[s.system];return SYSTEMS.filter(system=>!isHiveFaction(owner(s,system))).map(system=>{let q=localExchangePrice(s,item,row,system);let buy=q.buy;if(item.kind==='chassis'){let used=localInventory(s,item,system).used[0],condition=used?Math.max(.15,Math.min(1,used.condition??1)):1,extras=used?Math.min(q.buy*.30,Math.max(0,resaleValue(used)-resaleValue(mech(item.id)))*.50):0;buy=money(q.buy*condition+extras)}let days=travelDays(origin,system,s.ship.reactor),fuel=fuelCost(origin,system,s.ship.reactor);return {id:system.id,name:system.name,faction:owner(s,system),buy,stock:q.stock,days,fuel,accessible:marketAllowedAt(s,system),reachable:fuel<=s.fuel,here:origin.id===system.id}}).filter(x=>x.stock>0).sort((a,b)=>Number(b.accessible)-Number(a.accessible)||a.buy-b.buy||a.days-b.days||a.id-b.id).slice(0,limit)}
// Deterministic simulated pre-campaign series, separate from recorded transaction history.
export function exchangeChartHistory(item,history){let real=(history||[]).filter(p=>Array.isArray(p)&&p.length>=4&&p.every(Number.isFinite));if(!real.length)return {points:[],synthetic:0};let count=Math.max(0,60-real.length),first=real[0],r=seeded(item.key.split('').reduce((n,v)=>Math.imul(n,31)+v.charCodeAt(0),743)),points=[],noise=0;for(let i=0;i<count;i++){let t=i/Math.max(1,count),rise=.66+.34*t;noise=noise*.72+(r()-.5)*.09;let price=Math.max(.01,money(first[1]*(rise+noise*Math.sin(Math.PI*t)))),stock=Math.max(0,Math.round(first[3]+item.target*(.35*(1-t)+noise)));points.push([first[0]-count+i,price,Math.max(.01,money(price*.72)),stock])}return {points:points.concat(real),synthetic:count}}
export function exchangeQuote(s,key){let item=exchangeItem(key);if(!item)return null;let r=exchangeRow(s,item);return {...localExchangePrice(s,item,r),history:r.history,used:localInventory(s,item).used.length}}
export function exchangeAccess(s){return civilianTradeAllowed(s)}
function exchangeFlow(s,item,row,n){row.stock=Math.max(0,row.stock+n);row.pressure=Math.max(-.28,Math.min(.9,row.pressure-n/item.target*.30));quoteRecord(s,item,row)}
export function exchangeBuy(s,key,n=1){let item=exchangeItem(key);if(!item||!Number.isInteger(n)||n<1||!exchangeAccess(s))return {ok:false,reason:'Market unavailable or invalid quantity'};let r=exchangeRow(s,item),q=localExchangePrice(s,item,r),cost=money(q.buy*n);if(q.stock<n||s.credits<cost)return {ok:false,reason:q.stock<n?'Not stocked at this location':'Insufficient credits',cost};let local=localInventory(s,item,SYSTEMS[s.system],true);local.stock-=n;s.credits=money(s.credits-cost);exchangeFlow(s,item,r,-n);return {ok:true,cost}}
export function exchangeSell(s,key,n=1,condition=1){let item=exchangeItem(key);if(!item||!Number.isInteger(n)||n<1||!exchangeAccess(s))return {ok:false,reason:'Market unavailable or invalid quantity'};let r=exchangeRow(s,item),q=localExchangePrice(s,item,r),credits=money(q.sell*n*Math.max(.05,Math.min(1,condition)));let local=localInventory(s,item,SYSTEMS[s.system],true);local.stock+=n;s.credits=money(s.credits+credits);exchangeFlow(s,item,r,n);return {ok:true,credits}}
export function partMarketKey(item){return item.kind==='frame'?'frame:'+item.id+':'+item.slot:'weapon:'+item.id}
export function buySpare(s,item){if(storageUsed(s)+storageSize(item)>storageCapacity(s))return 'Storage full';let result=exchangeBuy(s,partMarketKey(item));if(!result.ok)return result.reason;storePart(s,item);return null}
export function sellSpare(s,index){let item=s.storage?.[index];if(!item)return 'Part unavailable';let result=exchangeSell(s,partMarketKey(item),1,item.condition??1);if(!result.ok)return result.reason;s.storage.splice(index,1);return null}
export function chassisOffer(s,id){let key='chassis:'+id,item=exchangeItem(key),row=exchangeRow(s,item),q=localExchangePrice(s,item,row),used=localInventory(s,item).used[0],condition=used?Math.max(.15,Math.min(1,used.condition??1)):1,extras=used?Math.min(q.buy*.30,Math.max(0,resaleValue(used)-resaleValue(mech(id)))*.50):0;return {...q,buy:money(q.buy*condition+extras),condition,used:!!used}}
export function acquireChassis(s,id){let item=exchangeItem('chassis:'+id);if(!item||s.squad.length>=lanceCapacity(s)||isHiveFaction(s.allegiance))return 'Deployment capacity reached or chassis unavailable';if(!exchangeAccess(s))return 'Visit a friendly market';if(id==='Prototype'&&!s.prototype)return 'Prototype research required';let r=exchangeRow(s,item),q=chassisOffer(s,id);if(q.stock<1||s.credits<q.buy)return q.stock<1?'Out of stock here':'Insufficient credits';let local=localInventory(s,item,SYSTEMS[s.system],true);local.stock--;s.credits=money(s.credits-q.buy);let m=local.used.length?local.used.shift():mech(id,lanceCallsign(s));if(!m.name||s.squad.some(v=>v.name.toLowerCase()===m.name.toLowerCase())||m.name===chassis(id).name+' (used)')m.name=lanceCallsign(s);exchangeFlow(s,item,r,-1);s.squad.push(m);archiveEvent(s,'trade','Purchased '+m.name+' · ₡'+q.buy);return null}
export function chassisSaleQuote(s,m){let q=exchangeQuote(s,'chassis:'+m.id),quality=Math.max(.05,Math.min(1,m.condition??1)),extras=Math.min(q.sell*.3,Math.max(0,resaleValue(m)-resaleValue(mech(m.id)))*.35);return money(q.sell*quality+extras)}
export function sellChassis(s,index){let m=s.squad[index];if(!m||s.squad.length<=1||m.repairUntil||!exchangeAccess(s))return 'Chassis unavailable for sale';let item=exchangeItem('chassis:'+m.id),r=exchangeRow(s,item),credits=chassisSaleQuote(s,m);s.credits=money(s.credits+credits);let used=JSON.parse(JSON.stringify(m));delete used.repairUntil;delete used.crew;delete used.ammoStock;delete used.ammoLoad;delete used.ammoType;used.name=chassis(m.id).name+' (used)';let local=localInventory(s,item,SYSTEMS[s.system],true);local.stock++;local.used.push(used);if(local.used.length>24)local.used.shift();exchangeFlow(s,item,r,1);s.squad.splice(index,1);if((s.mainMech??0)===index)s.mainMech=0;else if(s.mainMech>index)s.mainMech--;archiveEvent(s,'trade','Sold '+m.name+' · ₡'+credits);return null}
export function cargoOwned(s,item){if(item.kind==='salvage')return s.salvage?.[item.id]||0;if(item.kind==='commodity')return item.id==='alloy'?s.ore:item.id==='fuel'?s.fuel: s.sandbox?.cargo?.[item.id]||0;return 0}
export function tradeCargo(s,key,buy,n=1){let item=exchangeItem(key);if(!item||!['salvage','commodity'].includes(item.kind)||!Number.isInteger(n)||n<1)return 'Invalid cargo order';let old=cargoOwned(s,item);if(buy&&item.id==='fuel'&&old+n>capacity(s))return 'Fuel tanks full';if(!buy&&old<n)return 'Insufficient cargo';let result=buy?exchangeBuy(s,key,n):exchangeSell(s,key,n);if(!result.ok)return result.reason;let value=old+(buy?n:-n);if(item.kind==='salvage'){s.salvage??={};s.salvage[item.id]=value}else if(item.id==='alloy')s.ore=value;else if(item.id==='fuel')s.fuel=value;else{let x=initSandbox(s);x.cargo??={};x.cargo[item.id]=value}return null}
// Factory orders retain their configuration and immutable cost until collection.
export function factoryQuote(s,id,design={}){
 const c=chassis(id),base=Math.max(650,c.cost),frames={},loadout={left:'Pulse',right:'Pulse'};
 let credits=Math.round(base*.48),ore=Math.max(8,Math.ceil(base/225)),days=Math.max(2,Math.min(12,Math.ceil(base/850))),blueprint=CHASSIS.some(v=>v.id===id)&&chassisUnlocked(s,id),valid=true,custom=0;
 for(const slot of Object.keys(FRAME_SLOTS)){
  const frame=design.frames?.[slot]||id;if(frame===id)continue;
  if(!FRAME_PROFILES[frame]||chassis(frame).kind!==c.kind){valid=false;continue}
  if(!chassisUnlocked(s,frame))blueprint=false;
  frames[slot]=frame;const q=framePrice(frame,slot);credits+=q.credits;ore+=q.ore;custom++;
 }
 for(const side of ['left','right']){
  const w=design[side]||'Pulse';if(!WEAPONS.some(v=>v.id===w)){valid=false;continue}
  if(!weaponUnlocked(s,w))blueprint=false;
  loadout[side]=w;if(w!=='Pulse'){credits+=weapon(w).cost;ore+=Math.max(1,Math.ceil(weapon(w).cost/450));custom++}
 }
 days+=Math.ceil(custom/3);
 return {credits,ore,days,blueprint,valid,design:{frames,...loadout}};
}
export function queueFabrication(s,id,design={}){
 let sys=SYSTEMS[s.system],e=initExchange(s),q=factoryQuote(s,id,design),fac=s.bases?.[sys.id]?.factory||0;
 if(isHiveFaction(s.allegiance)||sys.tradeHub||owner(s,sys)!==s.allegiance||!fac)return 'Build a factory in owned territory first';
 if(!q.valid||!q.blueprint)return 'Required or compatible blueprint not acquired';
 if(e.jobs.filter(j=>j.system===sys.id&&j.status==='building').length>=fac)return 'All local factory lines occupied';
 if(!pay(s,q.credits,q.ore))return 'Insufficient credits or alloy';
 e.jobs.push({id:e.nextJob++,chassis:id,design:q.design,system:sys.id,ready:s.day+q.days,status:'building'});
 archiveEvent(s,'construction','Fabrication started · '+chassis(id).name,{system:sys.id});return null
}
export function claimFabrication(s,id,sell=false){
 let e=initExchange(s),i=e.jobs.findIndex(j=>j.id===id&&j.status==='ready'),j=e.jobs[i];
 if(!j||j.system!==s.system||owner(s,SYSTEMS[j.system])!==s.allegiance)return 'Visit the completed factory in owned territory';
 if(!(s.bases?.[j.system]?.factory>0))return 'Factory destroyed';
 let m=mech(j.chassis,lanceCallsign(s),j.design?.left||'Pulse',j.design?.right||'Pulse');
 if(j.design?.frames)m.frames={...j.design.frames};
 if(sell){
  let q=exchangeSell(s,'chassis:'+j.chassis);if(!q.ok)return q.reason;
  if(Object.keys(m.frames||{}).length||m.left!=='Pulse'||m.right!=='Pulse'){
   let item=exchangeItem('chassis:'+j.chassis),local=localInventory(s,item,SYSTEMS[s.system],true);
   local.used.push(m);if(local.used.length>24)local.used.shift();
  }
 }else{if(s.squad.length>=lanceCapacity(s))return 'Lance capacity reached';s.squad.push(m)}
 e.jobs.splice(i,1);archiveEvent(s,'construction',(sell?'Factory output sold · ':'Factory output delivered · ')+chassis(j.chassis).name,{system:j.system});return null
}
// Freight is paid at dispatch, deducted from a real supplier's inventory, and
// delivered to the ordering factory's system. It never follows the carrier.
export function materialOrderQuote(s,key,source,n){
 const item=exchangeItem(key),from=SYSTEMS[source],to=SYSTEMS[s.system];
 if(!item||!(item.kind==='salvage'||item.kind==='commodity'&&['alloy','goods'].includes(item.id))||!from||!to||!Number.isInteger(n)||n<1||n>500)return {ok:false,reason:'Invalid material order'};
 if(isHiveFaction(s.allegiance)||to.tradeHub||owner(s,to)!==s.allegiance||!(s.bases?.[to.id]?.factory>0))return {ok:false,reason:'An owned local factory is required'};
 if(!marketAllowedAt(s,from))return {ok:false,reason:'Supplier does not permit trade'};
 const row=exchangeRow(s,item),q=localExchangePrice(s,item,row,from),days=Math.max(1,travelDays(from,to,0)),goods=money(q.buy*n),freight=from.id===to.id?0:Math.ceil(goods*.08+days*2),total=money(goods+freight);
 const reason=q.stock<n?'Insufficient supplier stock':s.credits<total?'Insufficient credits':null;
 return {ok:!reason,reason,stock:q.stock,unit:q.buy,goods,freight,total,days,ready:s.day+days}
}
export function orderMaterials(s,key,source,n){
 const q=materialOrderQuote(s,key,source,n);if(!q.ok)return q.reason;
 const e=initExchange(s),item=exchangeItem(key),row=exchangeRow(s,item),local=localInventory(s,item,SYSTEMS[source],true);
 local.stock-=n;s.credits=money(s.credits-q.total);exchangeFlow(s,item,row,-n);
 e.materialOrders.push({id:e.nextMaterialOrder++,key,source,system:s.system,quantity:n,total:q.total,ready:q.ready,status:'shipping'});
 archiveEvent(s,'trade','Freight dispatched · '+n+' '+item.name+' · '+SYSTEMS[source].name+' → '+SYSTEMS[s.system].name,{system:s.system});return null
}
export function claimMaterials(s,id){
 const e=initExchange(s),i=e.materialOrders.findIndex(o=>o.id===id&&o.status==='ready'),o=e.materialOrders[i];
 if(!o||o.system!==s.system||owner(s,SYSTEMS[o.system])!==s.allegiance)return 'Collect freight at its original friendly destination';
 const item=exchangeItem(o.key);if(!item)return 'Unknown material';
 if(item.id==='alloy')s.ore+=o.quantity;
 else if(item.kind==='salvage'){s.salvage??={};s.salvage[item.id]=(s.salvage[item.id]||0)+o.quantity}
 else{const x=initSandbox(s);x.cargo??={};x.cargo[item.id]=(x.cargo[item.id]||0)+o.quantity}
 e.materialOrders.splice(i,1);archiveEvent(s,'trade','Freight collected · '+o.quantity+' '+item.name,{system:s.system});return null
}
export function exchangeDay(s){let e=initExchange(s),g=initGalaxy(s),events=[],war=g.fleets.filter(f=>f.order==='Invasion').length,avg=Object.values(initSandbox(s).civilians).reduce((n,m)=>n+m.prosperity,0)/Math.max(1,Object.keys(initSandbox(s).civilians).length),industry=Math.max(.35,avg/90);for(let item of exchangeCatalogue()){let r=exchangeRow(s,item),seed=seeded(s.day*19391+item.key.split('').reduce((n,v)=>Math.imul(n,31)+v.charCodeAt(0),91)),production=item.kind==='chassis'? (item.id==='Prototype'?0:seed()<.30*industry?1:0):item.kind==='ammo'?Math.round(item.target*(.015+seed()*.025)*industry):seed()<.55*industry?Math.max(1,Math.round(item.target*.035)):0,demand=item.kind==='chassis'?(seed()<.16+war*.014?1:0):item.kind==='ammo'?Math.round(item.target*(.012+seed()*.025+war*.001)):seed()<.30+war*.02?Math.max(1,Math.round(item.target*.04)):0;
 if(r.stock>item.target*1.7)production=0;if(item.id==='Prototype'&&item.kind==='chassis')production=0;let before=r.stock;r.stock=Math.max(0,r.stock+production-demand);if(r.stock<before&&r.used.length)r.used.splice(0,Math.min(r.used.length,before-r.stock));r.pressure=Math.max(-.28,Math.min(.9,r.pressure*.84+(war*.003)+(seed()-.5)*.065));quoteRecord(s,item,r)}
 for(let j of e.jobs){if(owner(s,SYSTEMS[j.system])!==s.allegiance||!(s.bases?.[j.system]?.factory>0)){j.status='lost';archiveEvent(s,'construction','Factory order lost · '+chassis(j.chassis).name,{system:j.system});continue}if(j.status==='building'&&j.ready<=s.day){j.status='ready';events.push('Factory ready · '+chassis(j.chassis).name+' at '+SYSTEMS[j.system].name);archiveEvent(s,'construction','Factory completed · '+chassis(j.chassis).name,{system:j.system})}}
 e.jobs=e.jobs.filter(j=>j.status!=='lost');
 for(const o of e.materialOrders){if(o.status==='shipping'&&o.ready<=s.day){o.status='ready';const message='Freight arrived · '+o.quantity+' '+(exchangeItem(o.key)?.name||o.key)+' at '+SYSTEMS[o.system].name;events.push(message);archiveEvent(s,'trade',message,{system:o.system})}}
 events.push(...ammoIndustryDay(s));return events}

export function recordCampaignDay(s,before,events,settlement=false,completions=[]){
 let days=s.calendarHistory??={},g=initGalaxy(s),galactic=g.events.filter(e=>e.day===s.day).map(e=>e.message),combined=[...new Set([...events,...galactic])],balance=isHiveFaction(s.allegiance)?(s.food||0):(s.credits||0),alloy=s.ore||0;
 let day={day:s.day,balance,alloy,balanceChange:Math.round((balance-before.balance)*100)/100,alloyChange:alloy-before.alloy,debt:s.maintenanceDebt||0,settlement,completions,events:combined.slice(0,36),extra:Math.max(0,combined.length-36)};
 days[s.day]=day;for(let key of Object.keys(days))if(+key<s.day-179)delete days[key];return day
}
export function campaignDaySummary(s,day){let recorded=s.calendarHistory?.[day],historic=[...(s.sandbox?.archive||[]).filter(e=>e.day===day).map(e=>e.message),...(s.galaxy?.events||[]).filter(e=>e.day===day).map(e=>e.message)],events=[...new Set([...(recorded?.events||[]),...historic])];return {day,recorded:!!recorded,balance:recorded?.balance,alloy:recorded?.alloy,balanceChange:recorded?.balanceChange,alloyChange:recorded?.alloyChange,debt:recorded?.debt,settlement:!!recorded?.settlement,events:events.slice(0,40),extra:(recorded?.extra||0)+Math.max(0,events.length-40)}}

// Date-specific readiness, including old daily logs and still-uncollected output.
export function calendarCompletions(s,day){let record=s.calendarHistory?.[day],out=record?.completions?.map(x=>({...x,done:true}))||[];if(!record?.completions){for(let message of campaignDaySummary(s,day).events){let m=message.match(/^(.+) repairs complete$/);if(m)out.push({kind:'service',name:m[1],detail:isHiveFaction(s.allegiance)?'Regenerated':'Repairs complete',done:true});else if(message.startsWith('Factory ready · ')||message.startsWith('Freight arrived · ')){let freight=message.startsWith('Freight'),str=message.slice(message.indexOf(' · ')+3),i=str.lastIndexOf(' at ');out.push({kind:freight?'freight':'production',name:i<0?str:str.slice(0,i),detail:(freight?'Freight arrived':'Factory ready')+(i<0?'':' · '+str.slice(i+4)),done:true})}}}for(let m of s.squad||[])if(m.repairUntil===day&&day>s.day)out.push({kind:'service',name:m.name,detail:isHiveFaction(s.allegiance)?'Regeneration due':'Repair due',done:false});for(let j of s.exchange?.jobs||[])if(j.ready===day&&['building','ready'].includes(j.status)){let item={kind:'production',name:chassis(j.chassis).name,detail:'Factory '+(j.status==='ready'?'ready':'due')+' · '+SYSTEMS[j.system].name,done:j.status==='ready'};if(!item.done||!out.some(x=>x.kind===item.kind&&x.name===item.name&&x.detail===item.detail))out.push(item)}for(let o of s.exchange?.materialOrders||[])if(o.ready===day&&['shipping','ready'].includes(o.status)){let item={kind:'freight',name:o.quantity+' '+(exchangeItem(o.key)?.name||o.key),detail:'Freight '+(o.status==='ready'?'arrived':'due')+' · '+SYSTEMS[o.system].name,done:o.status==='ready'};if(!item.done||!out.some(x=>x.kind===item.kind&&x.name===item.name&&x.detail===item.detail))out.push(item)}return out}

export function calendarServices(s,day){let out=[];for(let m of s.squad||[]){let end=m.repairUntil,start=m.repairStart??s.day;if(end>day&&day>=start)out.push({name:m.name,start:m.repairStart??null,end,remaining:end-day,total:m.repairStart==null?null:end-start,done:false})}for(let r of Object.values(s.calendarHistory||{})){for(let x of r.completions||[]){if(x.kind!=='service'||x.start==null||day<x.start||day>=x.end)continue;out.push({name:x.name,start:x.start,end:x.end,remaining:x.end-day,total:x.end-x.start,done:true})}}return out}

export function ammoPlant(s,systemId=s.system){let x=initExchange(s);return x.ammoPlants[systemId]??={key:'ammo:Pulse:standard',enabled:false,autoSell:true,reserve:0,warehouse:{},produced:0,revenue:0,cost:0,last:'Awaiting configuration'}}
export const AMMO_RESEARCH=[{id:'hollow',name:'Expanding ammunition manufacturing',lab:1,cost:900,ore:15,speed:.6,unitCost:2},{id:'ap',name:'Armor-piercing ammunition manufacturing',lab:2,cost:1600,ore:25,speed:.4,unitCost:3}];
export function ammoResearchUnlocked(s,id){return id==='standard'||!!s.ammoResearch?.[id]}
export function ammoFactoryRecipe(s,key,systemId=s.system){
 const item=exchangeItem(key),sys=SYSTEMS[systemId],lines=s.bases?.[systemId]?.ammoFactory||0;
 if(!item||item.kind!=='ammo'||!sys)return null;
 const standard=exchangeItem('ammo:'+item.id+':standard'),base=standard.base,tech=AMMO_RESEARCH.find(t=>t.id===item.ammoType),speed=tech?.speed||1,multiplier=tech?.unitCost||1;
 const batch=Math.max(1,Math.floor(Math.min(240,Math.floor(210/Math.max(.05,base)))*speed));
 const credits=money(batch*base*.20*multiplier),ore=Math.max(1,Math.ceil(batch*base*multiplier/150));
 const licensed=weaponUnlocked(s,item.id)&&ammoResearchUnlocked(s,item.ammoType);
 return {item,batch,credits,ore,lines,licensed,speed,unitCostMultiplier:multiplier,owned:!sys.tradeHub&&!isHiveFaction(s.allegiance)&&owner(s,sys)===s.allegiance};
}
// Older saves retain their original recipe on every previously installed line until reconfigured.
export function ammoProductionLines(s,systemId=s.system){
 const p=ammoPlant(s,systemId),count=Math.max(0,s.bases?.[systemId]?.ammoFactory||0);
 return Array.from({length:count},(_,i)=>p.lines?.[i]||{key:p.lines?'ammo:Pulse:standard':p.key,enabled:p.lines?false:!!p.enabled});
}
export function configureAmmoLine(s,systemId,index,key,enabled){
 const q=ammoFactoryRecipe(s,key,systemId);
 if(!q?.owned||!Number.isInteger(index)||index<0||index>=q.lines)return 'Invalid or inaccessible factory line';
 const lines=ammoProductionLines(s,systemId);
 if(enabled&&!q.licensed)return 'Research the ammunition and weapon blueprint first';
 lines[index]={key,enabled:!!enabled};ammoPlant(s,systemId).lines=lines;return null;
}
export function configureAmmoSales(s,systemId,autoSell,reserve){
 const sys=SYSTEMS[systemId];if(!sys||sys.tradeHub||owner(s,sys)!==s.allegiance||!(s.bases?.[systemId]?.ammoFactory>0)||isHiveFaction(s.allegiance))return 'Build an ammunition factory in owned territory';
 const p=ammoPlant(s,systemId);p.autoSell=!!autoSell;p.reserve=Math.max(0,Math.min(100000,Math.floor(Number(reserve)||0)));return null;
}
export function configureAmmoPlant(s,systemId,key,enabled,autoSell,reserve=0){const q=ammoFactoryRecipe(s,key,systemId);if(!q?.owned||!q.lines)return 'Build an ammunition factory in owned territory';if(!q.licensed)return 'Ammunition research and weapon blueprint required';const p=ammoPlant(s,systemId);p.key=key;p.enabled=!!enabled;delete p.lines;return configureAmmoSales(s,systemId,autoSell,reserve)}
function sellFactoryRounds(s,systemId,key,n){let item=exchangeItem(key),sys=SYSTEMS[systemId],p=ammoPlant(s,systemId);if(!item||item.kind!=='ammo'||!sys||!marketAllowedAt(s,sys)||owner(s,sys)!==s.allegiance)return 0;let row=exchangeRow(s,item),q=localExchangePrice(s,item,row,sys),limit=Math.max(0,Math.ceil(Math.max(localSupplyTarget(s,item,sys),weaponUnlocked(s,item.id)?item.target*.15:0)*1.5)-q.stock);n=Math.min(Math.max(0,Math.floor(n)),p.warehouse[key]||0,limit);if(!n)return 0;let local=localInventory(s,item,sys,true),revenue=money(q.sell*n);local.stock+=n;p.warehouse[key]-=n;s.credits=money(s.credits+revenue);p.revenue=money(p.revenue+revenue);exchangeFlow(s,item,row,n);return n}
export function sellAmmoWarehouse(s,systemId,key,n=100000){let sold=sellFactoryRounds(s,systemId,key,n);return sold?null:'No demand or stock available at this factory'}
export function loadFactoryAmmo(s,systemId,key,index,side){let sys=SYSTEMS[systemId],m=s.squad[index],p=ammoPlant(s,systemId);if(systemId!==s.system||!sys||owner(s,sys)!==s.allegiance||!m||!operational(m)||!['left','right'].includes(side)||ammoMarketKey(m,side)!==key)return 'Visit the factory with a compatible operational mech';let n=Math.min(p.warehouse[key]||0,(AMMO[m[side]]?.[1]||0)-ammoStock(m,side));if(n<=0)return 'No available rounds or ammunition bay full';m.ammoStock??={};m.ammoStock[side]=ammoStock(m,side)+n;p.warehouse[key]-=n;return null}
export function ammoIndustryDay(s){
 const e=initExchange(s),events=[];
 for(const [id,p] of Object.entries(e.ammoPlants)){
  const sys=SYSTEMS[id];if(!sys||sys.tradeHub||isHiveFaction(s.allegiance)||owner(s,sys)!==s.allegiance||!(s.bases?.[id]?.ammoFactory>0)){p.last='Factory lost or inaccessible';continue}
  let built=0,alloy=0,costBefore=p.cost,revenueBefore=p.revenue,sold=0;
  const lines=ammoProductionLines(s,+id),counts={};
  for(const line of lines)if(line.enabled)counts[line.key]=(counts[line.key]||0)+1;
  // Rotate the starting line daily so a resource shortage does not always starve later lines.
  const offset=(s.day||1)%lines.length;
  const order=lines.slice(offset).concat(lines.slice(0,offset));
  for(const line of order){
   if(!line.enabled)continue;
   const q=ammoFactoryRecipe(s,line.key,+id);if(!q?.owned||!q.licensed)continue;
   if((p.warehouse[line.key]||0)+q.batch>q.batch*counts[line.key]*10||s.ore<q.ore||s.credits<q.credits)continue;
   s.ore-=q.ore;alloy+=q.ore;s.credits=money(s.credits-q.credits);p.cost=money(p.cost+q.credits);
   p.warehouse[line.key]=(p.warehouse[line.key]||0)+q.batch;p.produced+=q.batch;built+=q.batch;
  }
  p.last=built?'Produced '+built+' rounds':lines.some(l=>l.enabled)?'Paused: research, resources or warehouse capacity':'Production paused';
  if(p.autoSell)for(const [key,n] of Object.entries(p.warehouse))sold+=sellFactoryRounds(s,+id,key,Math.max(0,n-p.reserve));
  if(built||sold)events.push(sys.name+' ammunition factory · '+built+' produced · '+sold+' sold · ₡'+money(p.revenue-revenueBefore)+' revenue');
  if(sold)p.last+=' · Sold '+sold;
  p.lastDaily={day:s.day,revenue:money(p.revenue-revenueBefore),cost:money(p.cost-costBefore),alloy};
 }
 return events;
}
