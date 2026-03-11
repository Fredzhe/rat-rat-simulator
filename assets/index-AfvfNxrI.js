var g=Object.defineProperty;var p=(i,t,e)=>t in i?g(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var h=(i,t,e)=>p(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const n of s)if(n.type==="childList")for(const o of n.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const n={};return s.integrity&&(n.integrity=s.integrity),s.referrerPolicy&&(n.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?n.credentials="include":s.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function a(s){if(s.ep)return;s.ep=!0;const n=e(s);fetch(s.href,n)}})();const c={GPU:{id:"GPU",name:"显卡",emoji:"🖥️",value:5e4,weight:3,rarity:"rare",desc:"发烧级显卡，价值不菲"},CPU:{id:"CPU",name:"CPU",emoji:"🔲",value:3e4,weight:1,rarity:"rare",desc:"高性能处理器"},GOLD:{id:"GOLD",name:"金条",emoji:"🏆",value:1e5,weight:5,rarity:"epic",desc:"沉甸甸的金子"},DOCUMENT:{id:"DOCUMENT",name:"机密文件",emoji:"📄",value:2e5,weight:0,rarity:"legendary",desc:"军事情报，价值连城"},CABLE:{id:"CABLE",name:"电缆",emoji:"🔌",value:5e3,weight:2,rarity:"common",desc:"工业级电缆"},TRANSFORMER:{id:"TRANSFORMER",name:"变压器",emoji:"⚡",value:8e3,weight:4,rarity:"common",desc:"变电站拆下来的"},AMMO:{id:"AMMO",name:"弹药箱",emoji:"🔫",value:3e3,weight:3,rarity:"common",desc:"军用标准弹药"},MEDKIT:{id:"MEDKIT",name:"医疗包",emoji:"🏥",value:2e3,weight:2,rarity:"common",desc:"战场急救用品",usable:!0,effect:{health:30}},ARMOR:{id:"ARMOR",name:"防弹衣",emoji:"🛡️",value:8e3,weight:5,rarity:"uncommon",desc:"四级防弹插板",equipable:!0,effect:{defense:10}},BAG:{id:"BAG",name:"手提包",emoji:"👜",value:2e3,weight:1,rarity:"common",desc:" civilian 背包"},WATCH:{id:"WATCH",name:"名表",emoji:"⌚",value:8e3,weight:0,rarity:"uncommon",desc:"瑞士机械表"},COSMETICS:{id:"COSMETICS",name:"化妆品",emoji:"💄",value:1500,weight:1,rarity:"common",desc:"大牌化妆品套装"},CEMENT:{id:"CEMENT",name:"水泥",emoji:"🧱",value:500,weight:10,rarity:"common",desc:"50kg装水泥"},STEEL:{id:"STEEL",name:"钢筋",emoji:"🔩",value:1e3,weight:8,rarity:"common",desc:"建筑用钢筋"}};Object.values(c).filter(i=>i.rarity==="common"),Object.values(c).filter(i=>i.rarity==="uncommon"),Object.values(c).filter(i=>i.rarity==="rare"),Object.values(c).filter(i=>i.rarity==="epic"),Object.values(c).filter(i=>i.rarity==="legendary");class v{constructor(){this.maxHealth=100,this.health=100,this.maxDanger=100,this.danger=0,this.money=0,this.backpack=[],this.maxBackpackSlots=10,this.maxBackpackWeight=50,this.equipped={armor:null,weapon:null},this.status="normal",this.skills={stealth:0,luck:0,strength:0,perception:0}}takeDamage(t){var a;let e=t;this.equipped.armor&&((a=this.equipped.armor.effect)!=null&&a.defense)&&(e=Math.max(1,t-this.equipped.armor.effect.defense)),this.health=Math.max(0,this.health-e),this.health<=30&&(this.status="injured"),Events.emit("healthChange",{health:this.health,damage:e})}heal(t){this.health=Math.min(this.maxHealth,this.health+t),this.health>30&&(this.status="normal"),Events.emit("healthChange",{health:this.health})}addToBackpack(t){return this.backpack.length>=this.maxBackpackSlots?(Events.emit("log",{text:"🎒 背包满了！",type:"warning"}),!1):this.getBackpackWeight()+t.weight>this.maxBackpackWeight?(Events.emit("log",{text:"⚖️ 负重超重！",type:"warning"}),!1):(this.backpack.push(t),Events.emit("backpackChange",{backpack:this.backpack}),!0)}removeFromBackpack(t){const e=this.backpack.findIndex(a=>a.id===t);return e>-1?(this.backpack.splice(e,1),Events.emit("backpackChange",{backpack:this.backpack}),!0):!1}clearBackpack(){this.backpack=[],Events.emit("backpackChange",{backpack:this.backpack})}getBackpackValue(){return this.backpack.reduce((t,e)=>t+(e.value||0),0)}getBackpackWeight(){return this.backpack.reduce((t,e)=>t+(e.weight||0),0)}getEmptySlots(){return this.maxBackpackSlots-this.backpack.length}resetTempStats(){this.health=this.maxHealth,this.danger=0,this.status="normal"}upgradeSkill(t){this.skills[t]!==void 0&&(this.skills[t]++,t==="strength"&&(this.maxBackpackWeight+=5),Events.emit("skillUpgraded",{skill:t,level:this.skills[t]}))}getState(){return{health:this.health,money:this.money,backpack:this.backpack,equipped:this.equipped,skills:this.skills,maxBackpackSlots:this.maxBackpackSlots,maxBackpackWeight:this.maxBackpackWeight}}loadState(t){this.health=t.health??100,this.money=t.money??0,this.backpack=t.backpack??[],this.equipped=t.equipped??{armor:null,weapon:null},this.skills=t.skills??{stealth:0,luck:0,strength:0,perception:0},this.maxBackpackSlots=t.maxBackpackSlots??10,this.maxBackpackWeight=t.maxBackpackWeight??50}}const f=[{id:"office",name:"行政楼",emoji:"🏢",danger:3,description:"高价值区域，但全是老六蹲点...",lootTable:[{itemId:"GPU",weight:5},{itemId:"CPU",weight:8},{itemId:"DOCUMENT",weight:2},{itemId:"WATCH",weight:10},{itemId:"BAG",weight:15}],events:["ambush","suspicious_noise","empty"]},{id:"substation",name:"变电站",emoji:"⚡",danger:2,description:"有不少电子元件，但容易被人堵",lootTable:[{itemId:"CABLE",weight:20},{itemId:"TRANSFORMER",weight:15},{itemId:"GPU",weight:3},{itemId:"STEEL",weight:10}],events:["electrical_hazard","looter_encounter","empty"]},{id:"barracks",name:"军营",emoji:"🏕️",danger:2,description:"装备挺多，可能有同行来抢",lootTable:[{itemId:"AMMO",weight:25},{itemId:"MEDKIT",weight:15},{itemId:"ARMOR",weight:10},{itemId:"DOCUMENT",weight:3}],events:["soldier_remains","firefight_heard","empty"]},{id:"tourist",name:"游客中心",emoji:"🏛️",danger:1,description:"相对安全，但东西不多",lootTable:[{itemId:"BAG",weight:20},{itemId:"WATCH",weight:8},{itemId:"COSMETICS",weight:15},{itemId:"MEDKIT",weight:5}],events:["fellow_rat","scavenging_opportunity","empty"]},{id:"factory",name:"水泥厂",emoji:"🏭",danger:1,description:"穷是穷了点，但安全",lootTable:[{itemId:"CEMENT",weight:30},{itemId:"STEEL",weight:20},{itemId:"CABLE",weight:10},{itemId:"TRANSFORMER",weight:5}],events:["industrial_accident","empty","empty"]}],y={ambush:{id:"ambush",name:"遭遇埋伏",description:"转角遇到爱——是老六的枪口！",danger:4,effects:{health:-25,danger:20},lootChance:.3},electrical_hazard:{id:"electrical_hazard",name:"漏电危险",description:"不小心碰到裸露的电线，麻了！",danger:2,effects:{health:-15,danger:10}},soldier_remains:{id:"soldier_remains",name:"士兵遗体",description:"发现阵亡士兵，舔还是不舔...",danger:1,effects:{danger:15},lootBonus:["AMMO","ARMOR","MEDKIT"]},industrial_accident:{id:"industrial_accident",name:"工业事故",description:"头顶的钢架突然松动！",danger:2,effects:{health:-10,danger:5}},suspicious_noise:{id:"suspicious_noise",name:"可疑声音",description:"楼上传来脚步声，心脏狂跳...",danger:1,effects:{danger:10}},firefight_heard:{id:"firefight_heard",name:"远处交火",description:"听见激烈的枪声，在西南方向",danger:1,effects:{danger:5}},fellow_rat:{id:"fellow_rat",name:"偶遇同行",description:"遇到另一只鼠鼠，互相敬礼后各走各路",danger:0,effects:{danger:-5}},scavenging_opportunity:{id:"scavenging_opportunity",name:"搜刮良机",description:"发现一处被翻了一半的盒子，没人要",danger:0,effects:{},lootBonus:2},empty:{id:"empty",name:"风平浪静",description:"什么也没发生，继续摸金",danger:0,effects:{}}},u={high:["ambush","electrical_hazard","industrial_accident"],medium:["suspicious_noise","soldier_remains","firefight_heard"],low:["fellow_rat","scavenging_opportunity","empty","empty","empty"]},r={int(i,t){return Math.floor(Math.random()*(t-i+1))+i},float(i,t){return Math.random()*(t-i)+i},weighted(i){const t=i.reduce((a,s)=>a+(s.weight||1),0);let e=Math.random()*t;for(const a of i)if(e-=a.weight||1,e<=0)return a;return i[i.length-1]},pick(i,t=1){const e=[...i].sort(()=>.5-Math.random());return t===1?e[0]:e.slice(0,t)},chance(i){return Math.random()<i}};class k{constructor(){this.locations=[],this.currentLocation=null,this.visitedLocations=new Set,this.mapSize=5}generateMap(){this.locations=[],this.visitedLocations.clear();const t=[...f];for(let e=0;e<this.mapSize;e++){const a=r.pick(t),s=this.createLocationInstance(a);this.locations.push(s)}this.currentLocation=this.locations[0],this.visitedLocations.add(this.locations[0].id)}createLocationInstance(t){return{...t,instanceId:`${t.id}_${Date.now()}_${r.int(1e3,9999)}`,searched:!1,lootRemaining:this.generateLoot(t.lootTable),dangerLevel:t.danger}}generateLoot(t){const e=[],a=r.int(1,4);for(let s=0;s<a;s++){const n=r.weighted(t.map(o=>({...o,weight:o.weight})));n&&c[n.itemId]&&e.push({...c[n.itemId]})}return e}searchLocation(t){var s,n,o;if(!t||t.searched)return[];const e=[...t.lootRemaining];t.searched=!0,t.lootRemaining=[];const a=((o=(n=(s=window.game)==null?void 0:s.player)==null?void 0:n.skills)==null?void 0:o.luck)||0;if(r.chance(.2+a*.05)){const m=r.pick(Object.values(c));e.push({...m})}return e}getAvailableLocations(){return this.locations.filter(t=>{var e;return t.id!==((e=this.currentLocation)==null?void 0:e.id)})}getLocation(t){return this.locations.find(e=>e.id===t||e.instanceId===t)}getRandomEvent(t){let e;t>60?e=u.high:t>30?e=u.medium:e=u.low;const a=r.pick(e);return y[a]}getState(){return{locations:this.locations,currentLocation:this.currentLocation,visitedLocations:Array.from(this.visitedLocations)}}}class E{constructor(){this.player=new v,this.world=new k,this.turn=0,this.isRunning=!1,this.gameMode="raid",this.stats={totalRaids:0,successfulExtracts:0,totalEarnings:0,itemsExtracted:0,deaths:0}}startRaid(){this.gameMode="raid",this.isRunning=!0,this.turn=0,this.stats.totalRaids++,this.player.resetTempStats(),this.world.generateMap(),Events.emit("raidStart",{location:this.world.currentLocation}),Events.emit("log",{text:`🎮 第${this.stats.totalRaids}次搜刮开始！`,type:"info"})}travelTo(t){const e=this.world.getLocation(t);return e?(this.world.currentLocation=e,this.turn++,this.player.danger+=e.danger*10,Events.emit("locationChange",{location:e}),Events.emit("log",{text:`📍 到达 ${e.emoji} ${e.name}`,type:"info"}),!0):!1}search(){if(!this.isRunning)return null;const t=this.world.currentLocation,e=this.world.searchLocation(t);return this.player.danger+=15,this.turn++,r.chance(.3)&&this.triggerEvent(),Events.emit("searchComplete",{items:e}),e}triggerEvent(){const t=this.world.getRandomEvent(this.player.danger);t&&(t.effects&&(t.effects.health&&this.player.takeDamage(-t.effects.health),t.effects.danger&&(this.player.danger+=t.effects.danger)),Events.emit("eventTrigger",{event:t}),Events.emit("log",{text:`⚠️ ${t.name}: ${t.description}`,type:t.danger>2?"danger":t.danger>0?"warning":"info"}),this.player.health<=0&&this.death())}listen(){this.player.danger=Math.max(0,this.player.danger-15),this.turn++;const t=["静静地蹲在角落，观察四周...","听到了楼上的脚步声，等等看...","暂时安全，但不敢放松警惕..."];Events.emit("log",{text:`👂 ${r.pick(t)}`,type:"info"})}hide(){this.player.danger=Math.max(0,this.player.danger-25),this.player.status="hiding",this.turn+=2,Events.emit("log",{text:"🪑 找了个角落缩起来，祈祷别被发现...",type:"info"})}useItem(t){const e=this.player.backpack.find(a=>a.id===t);return!e||!e.usable?!1:(e.effect&&e.effect.health&&this.player.heal(e.effect.health),this.player.removeFromBackpack(t),Events.emit("itemUsed",{item:e}),Events.emit("log",{text:`💊 使用了 ${e.emoji} ${e.name}`,type:"success"}),!0)}goToExtract(){this.world.currentLocation={id:"extract",name:"撤离点",emoji:"🚁",danger:0},Events.emit("extractReady")}confirmExtract(){if(!this.isRunning)return;const t=this.player.getBackpackValue();this.player.money+=t,this.stats.totalEarnings+=t,this.stats.successfulExtracts++,this.stats.itemsExtracted+=this.player.backpack.length,Events.emit("extractSuccess",{earnings:t,items:this.player.backpack.length}),Events.emit("log",{text:`🚁 成功撤离！获得 ${t.toLocaleString()} ₽`,type:"success"}),this.player.clearBackpack(),this.endRaid()}death(){this.stats.deaths++,this.isRunning=!1;const t=this.player.getBackpackValue();Events.emit("death",{lostValue:t}),Events.emit("log",{text:`💀 鼠鼠倒下了...损失 ${t.toLocaleString()} ₽ 的物资`,type:"danger"}),this.player.clearBackpack(),this.player.resetTempStats()}endRaid(){this.isRunning=!1,this.gameMode="hideout",this.player.resetTempStats()}enterHideout(){this.gameMode="hideout",Events.emit("enterHideout")}getState(){return{player:this.player.getState(),stats:this.stats,turn:this.turn,isRunning:this.isRunning,gameMode:this.gameMode}}loadState(t){t.player&&this.player.loadState(t.player),t.stats&&(this.stats={...this.stats,...t.stats}),this.turn=t.turn||0,this.isRunning=t.isRunning||!1,this.gameMode=t.gameMode||"hideout"}}class b{constructor(t){this.game=t,this.root=document.getElementById("game-root"),this.screens={}}init(){this.createScreens(),this.bindEvents(),this.showScreen("hideout")}createScreens(){this.root.innerHTML=`
            ${this.createHideoutScreen()}
            ${this.createRaidScreen()}
            ${this.createExtractScreen()}
        `,this.screens.hideout=document.getElementById("screen-hideout"),this.screens.raid=document.getElementById("screen-raid"),this.screens.extract=document.getElementById("screen-extract")}createHideoutScreen(){return`
            <div id="screen-hideout" class="screen active">
                <h2>🏠 鼠鼠藏身处</h2>
                
                <div class="status-bar">
                    <div class="stat">
                        <div class="stat-value" id="hideout-money">0</div>
                        <div class="stat-label">💰 哈夫币</div>
                    </div>
                    <div class="stat">
                        <div class="stat-value" id="hideout-raids">0</div>
                        <div class="stat-label">📊 总场次</div>
                    </div>
                    <div class="stat">
                        <div class="stat-value" id="hideout-success">0</div>
                        <div class="stat-label">✅ 成功撤离</div>
                    </div>
                    <div class="stat">
                        <div class="stat-value" id="hideout-deaths">0</div>
                        <div class="stat-label">💀 阵亡</div>
                    </div>
                </div>
                
                <div class="card">
                    <div class="card-title">🎯 准备出发</div>
                    <p style="color: #888; margin-bottom: 15px;">背包已清空，准备开始新的搜刮任务。</p>
                    <button class="btn btn-success" onclick="game.startRaid()">
                        🎮 开始搜刮
                    </button>
                </div>
                
                ${this.createLogPanel()}
            </div>
        `}createRaidScreen(){return`
            <div id="screen-raid" class="screen">
                <div class="status-bar">
                    <div class="stat">
                        <div class="stat-value" id="raid-health">100</div>
                        <div class="stat-label">❤️ 状态</div>
                    </div>
                    <div class="stat">
                        <div class="stat-value" id="raid-danger">安全</div>
                        <div class="stat-label">⚠️ 危险度</div>
                    </div>
                    <div class="stat">
                        <div class="stat-value" id="raid-value">0</div>
                        <div class="stat-label">💎 背包价值</div>
                    </div>
                    <div class="stat">
                        <div class="stat-value" id="raid-slots">0/10</div>
                        <div class="stat-label">🎒 背包</div>
                    </div>
                </div>
                
                <div class="card">
                    <div class="card-title" id="location-title">📍 等待定位...</div>
                    <p id="location-desc" style="color: #888; margin-bottom: 15px;">...</p>
                    
                    <div id="loot-container" style="display: none;">
                        <div class="card" style="background: rgba(255,215,0,0.1); border: 1px dashed #ffd700;">
                            <div id="loot-list"></div>
                            <button class="btn btn-success" id="btn-take-all" style="width: 100%; margin-top: 10px;">
                                全部带走
                            </button>
                        </div>
                    </div>
                    
                    <div id="action-buttons">
                        <button class="btn btn-success" onclick="game.search()">🔍 搜索物资</button>
                        <button class="btn" onclick="game.listen()">👂 静步听声</button>
                        <button class="btn" onclick="game.hide()">🪑 躲角落</button>
                        <button class="btn btn-danger" onclick="game.goToExtract()">🏃 前往撤离</button>
                    </div>
                    
                    <div id="travel-buttons" style="display: none; margin-top: 15px;">
                        <p style="color: #888; margin-bottom: 10px;">选择下一个地点：</p>
                        <div id="location-list"></div>
                    </div>
                </div>
                
                <div class="card">
                    <div class="card-title">🎒 当前背包</div>
                    <div id="backpack-list"><div style="color: #666;">背包空空如也...</div></div>
                </div>
                
                ${this.createLogPanel()}
            </div>
        `}createExtractScreen(){return`
            <div id="screen-extract" class="screen">
                <div style="text-align: center; padding: 40px 20px;">
                    <div style="font-size: 80px; margin-bottom: 20px;">🚁</div>
                    <h2>确认撤离？</h2>
                    
                    <p style="color: #888; margin: 20px 0;">
                        当前背包: <span id="extract-items">0</span> 件物品<br>
                        预估价值: <span id="extract-value" style="color: #ffd700; font-size: 1.5em;">0</span> ₽
                    </p>
                    
                    <div style="display: flex; gap: 10px; justify-content: center;">
                        <button class="btn btn-success" onclick="game.confirmExtract()">
                            ✅ 确认撤离
                        </button>
                        <button class="btn" onclick="render.showScreen('raid')">
                            ❌ 再搜一波
                        </button>
                    </div>
                </div>
            </div>
        `}createLogPanel(){return`
            <div class="card">
                <div class="card-title">📜 行动日志</div>
                <div class="log-panel" id="log-panel">
                    <div class="log-entry log-info">🎮 欢迎来到三角洲鼠鼠模拟器</div>
                </div>
            </div>
        `}bindEvents(){Events.on("raidStart",()=>this.onRaidStart()),Events.on("locationChange",t=>this.onLocationChange(t)),Events.on("searchComplete",t=>this.onSearchComplete(t)),Events.on("extractReady",()=>this.onExtractReady()),Events.on("extractSuccess",t=>this.onExtractSuccess(t)),Events.on("death",t=>this.onDeath(t)),Events.on("log",t=>this.addLog(t)),Events.on("healthChange",()=>this.updateStats()),Events.on("backpackChange",()=>this.updateBackpack())}showScreen(t){Object.values(this.screens).forEach(e=>e.classList.remove("active")),this.screens[t]&&this.screens[t].classList.add("active")}onRaidStart(){this.showScreen("raid"),this.updateStats(),this.updateLocation()}onLocationChange(t){this.updateLocation(t.location),this.updateStats()}onSearchComplete(t){this.showLoot(t.items),this.updateStats()}onExtractReady(){const t=this.game.player.getBackpackValue();document.getElementById("extract-items").textContent=this.game.player.backpack.length,document.getElementById("extract-value").textContent=t.toLocaleString(),this.showScreen("extract")}onExtractSuccess(t){this.showScreen("hideout"),this.updateHideoutStats()}onDeath(t){setTimeout(()=>{alert(`💀 你牺牲了！
损失物资价值: ${t.lostValue.toLocaleString()} ₽`),this.showScreen("hideout"),this.updateHideoutStats()},500)}updateStats(){const t=this.game.player;if(document.getElementById("hideout-money").textContent=t.money.toLocaleString(),document.getElementById("hideout-raids").textContent=this.game.stats.totalRaids,document.getElementById("hideout-success").textContent=this.game.stats.successfulExtracts,document.getElementById("hideout-deaths").textContent=this.game.stats.deaths,document.getElementById("raid-health")&&(document.getElementById("raid-health").textContent=t.health+"%",document.getElementById("raid-health").style.color=t.health<30?"#ff4444":"#ffd700"),document.getElementById("raid-danger")){const e=t.danger;document.getElementById("raid-danger").textContent=e<20?"安全":e<50?"警惕":e<80?"危险":"快撤！"}document.getElementById("raid-value")&&(document.getElementById("raid-value").textContent=t.getBackpackValue().toLocaleString()),document.getElementById("raid-slots")&&(document.getElementById("raid-slots").textContent=`${t.backpack.length}/${t.maxBackpackSlots}`)}updateLocation(t=this.game.world.currentLocation){if(!t)return;const e=document.getElementById("location-title"),a=document.getElementById("location-desc");e&&(e.innerHTML=`${t.emoji} ${t.name}`),a&&(a.textContent=t.description)}showLoot(t){const e=document.getElementById("loot-container"),a=document.getElementById("loot-list");if(!e||!a)return;t.length===0?a.innerHTML='<div style="color: #888;">什么也没找到...</div>':a.innerHTML=t.map(n=>`
                <div style="display: flex; justify-content: space-between; padding: 8px; background: rgba(0,0,0,0.3); border-radius: 5px; margin-bottom: 5px;">
                    <span>${n.emoji} ${n.name} ${n.rarity!=="common"?'<span style="color: #ff6b6b;">['+n.rarity+"]</span>":""}</span>
                    <span style="color: #ffd700;">${n.value.toLocaleString()} ₽</span>
                </div>
            `).join(""),e.style.display="block";const s=document.getElementById("btn-take-all");s&&(s.onclick=()=>{t.forEach(n=>this.game.player.addToBackpack(n)),e.style.display="none",this.updateBackpack()})}updateBackpack(){const t=document.getElementById("backpack-list");if(!t)return;const e=this.game.player.backpack;e.length===0?t.innerHTML='<div style="color: #666;">背包空空如也...</div>':t.innerHTML=e.map(a=>`
                <div style="display: flex; justify-content: space-between; padding: 8px; background: rgba(0,0,0,0.2); border-radius: 5px; margin-bottom: 5px;">
                    <span>${a.emoji} ${a.name}</span>
                    <span style="color: #ffd700;">${a.value.toLocaleString()} ₽</span>
                </div>
            `).join("")}addLog(t){const e=document.getElementById("log-panel");if(!e)return;const a=document.createElement("div");for(a.className=`log-entry log-${t.type||"info"}`,a.textContent=t.text,e.appendChild(a),e.scrollTop=e.scrollHeight;e.children.length>50;)e.removeChild(e.firstChild)}updateHideoutStats(){this.updateStats()}}class d{static save(t){try{const e=localStorage.getItem(this.STORAGE_KEY);e&&localStorage.setItem(this.BACKUP_KEY,e);const a={version:"1.0.0",timestamp:Date.now(),data:t};return localStorage.setItem(this.STORAGE_KEY,JSON.stringify(a)),!0}catch(e){return console.error("存档失败:",e),!1}}static load(){try{const t=localStorage.getItem(this.STORAGE_KEY);if(!t)return null;const e=JSON.parse(t);return e.version!=="1.0.0"&&console.warn("存档版本不匹配"),e.data}catch(t){return console.error("读档失败:",t),null}}static hasSave(){return!!localStorage.getItem(this.STORAGE_KEY)}static delete(){localStorage.removeItem(this.STORAGE_KEY)}static restoreBackup(){const t=localStorage.getItem(this.BACKUP_KEY);return t?(localStorage.setItem(this.STORAGE_KEY,t),!0):!1}static export(){const t=localStorage.getItem(this.STORAGE_KEY);return t?btoa(t):null}static import(t){try{const e=atob(t),a=JSON.parse(e);if(!a.data||!a.version)throw new Error("无效的存档格式");return localStorage.setItem(this.STORAGE_KEY,e),!0}catch(e){return console.error("导入失败:",e),!1}}}h(d,"STORAGE_KEY","rat_roguelike_save"),h(d,"BACKUP_KEY","rat_roguelike_backup");class S{constructor(){this.events={}}on(t,e){this.events[t]||(this.events[t]=[]),this.events[t].push(e)}off(t,e){this.events[t]&&(this.events[t]=this.events[t].filter(a=>a!==e))}emit(t,e){this.events[t]&&this.events[t].forEach(a=>a(e))}}window.Events=new S;const l=new E,x=new b(l);document.addEventListener("DOMContentLoaded",()=>{if(x.init(),d.hasSave()){const i=d.load();l.loadState(i),Events.emit("log",{text:"📂 已加载存档",type:"info"})}setInterval(()=>{d.save(l.getState())},3e4),window.addEventListener("beforeunload",()=>{d.save(l.getState())})});window.game=l;
//# sourceMappingURL=index-AfvfNxrI.js.map
