(()=>{

"use strict";
const $=s=>document.querySelector(s), D=window.DinoCards, A=window.DinoArt, R=window.DinoRules;
const systemMotion=window.matchMedia("(prefers-reduced-motion: reduce)");
function reducedMotion(){return systemMotion.matches||s.calm===true}
const byPack=Object.fromEntries(DinoCatalog.packs.map(p=>[p.key,p])), grades=["N","R","SR","SSR","UR"], colors=["#79846e","#387eb1","#8a58a5","#a67b21","#b24f80"], storeKey="dinosaur-archive-v1";
byPack.starter={...byPack.base,key:"starter",zh:"初遇包",en:"First Encounter",count:3,weights:[1,1,1,0,0]};
const xpByTier=[1,2,4,8,16], cashSlot=()=>Math.floor(Date.now()/900000), newMarket=()=>({slot:cashSlot(),offers:R.shelf(),claimed:[],freeAt:0,gold:0});
const fresh=()=>({v:1,albumSort:"asc",lang:"zh",sound:true,level:1,xp:0,chests:0,starterGranted:true,prismGranted:true,packs:{"prism:3":1,"base:1":10,"starter:3":1},selected:"starter:3",cards:{},favorites:{},drawn:0,opened:0,gifts:0,claimed:0,awards:[],pity:R.freshPity(),pending:null,market:newMarket(),daily:null});
let sessionData=null,localFailed=false;
function read(){try{if(localFailed&&sessionData)return sessionData;const raw=localStorage.getItem(storeKey);if(!raw)return sessionData||fresh();const s=JSON.parse(raw);if(s.v!==1||!s.cards||!s.packs)return fresh();if(!s.starterGranted){s.packs['starter:3']=1;s.starterGranted=true;if(!s.pending&&s.selected==='base:1')s.selected='starter:3'}if(!s.prismGranted){s.packs['prism:3']=(s.packs['prism:3']||0)+1;s.prismGranted=true}if(s.albumSort!=="desc")s.albumSort="asc";return s}catch{return sessionData||fresh()}}
function write(){sessionData=s;try{localStorage.setItem(storeKey,JSON.stringify(s));localFailed=false}catch{localFailed=true;notify(t("本次进度仅保留在当前页面","Progress is kept in this tab only"))}}
let s=read(), view=s.pending?"result":"home", selected=null, from="home", favoriteOnly=false,filterTier=-1,page=0,anim=false,busy=false;
const zh=()=>s.lang!=="en",t=(z,e)=>zh()?z:e,esc=v=>String(v??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const icons={
 home:'<path d="M3 11l9-8 9 8M5 10v11h5v-6h4v6h5V10"/>',
 binder:'<path d="M3 4q5-2 9 1 4-3 9-1v15q-5-2-9 1-4-3-9-1zM12 6v14"/>',
 trophy:'<path d="M7 3h10v5q0 6-5 7-5-1-5-7zM7 5H3v3q0 4 5 4m9-7h4v3q0 4-5 4m-4 3v4m-4 2h8"/>',
 market:'<path d="M3 9l2-5h14l2 5v2q-2 3-5 0-2 3-4 0-2 3-4 0-3 3-5 0zm2 4v8h14v-8m-9 8v-6h4v6"/>',
 sound:'<path d="M3 9h4l5-4v14l-5-4H3zm13-1q4 4 0 8m3-11q7 7 0 14"/>',
 mute:'<path d="M3 9h4l5-4v14l-5-4H3zm13 0l5 6m0-6l-5 6"/>',
 gift:'<path d="M3 9h18v4H3zm2 4v8h14v-8m-7-4v12m0-12C2 10 5 1 9 5l3 4c8-11 11 1 0 0z"/>',
 chest:'<path d="M3 11l1-5q1-3 4-3h8q3 0 4 3l1 5v9H3zm0 1h18M7 4v7m10-7v7m-7 0h4v5h-4z"/>',
 heart:'<path d="M12 21C9 18 2 13 2 8c0-5 6-7 10-2 4-5 10-3 10 2 0 5-7 10-10 13z"/>',
 hand:'<path d="M8 12V6a2 2 0 014 0v6-2a2 2 0 013 0l3 1 2 2-1 6-3 2H9l-5-7c-1-3 1-4 4-2z"/>',
 spark:'<path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"/>'
};
const ico=k=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${icons[k]||""}</svg>`;
function button(action,label,classes="",value="",attrs=""){return `<button type="button" class="${classes}" data-a="${action}" data-v="${esc(value)}" ${attrs}>${label}</button>`}
const packId=key=>key.split(":")[0],packCount=key=>Number(key.split(":")[1])||1,packOf=key=>byPack[packId(key)]||byPack.base,packName=p=>p.key==="base"?t("基础包","Basic Pack"):t(p.zh,p.en);
const keyFor=c=>`${c.id}:${c.age}:${c.tier}`, cardFor=k=>{const [id,age,tier]=k.split(":").map(Number);return D.fromId(id,age,tier)}, nameOf=(c,k)=>s.cards[k]?.nickname||t(c.name,c.en);
let timer=0;
function notify(msg){const n=$("#toast");n.textContent=msg;n.classList.add("on");clearTimeout(timer);timer=setTimeout(()=>n.classList.remove("on"),2450)}
function modal(title,body){const d=$("#modal");d.querySelector("h2").textContent=title;$("#modalbody").innerHTML=body;if(!d.open)d.showModal()}
const close=()=>{if($("#modal").open)$("#modal").close()};
let context;
function sound(notes=[430],length=.13){if(!s.sound)return;try{context??=new (window.AudioContext||window.webkitAudioContext)();context.resume().catch(()=>{});notes.forEach((freq,i)=>{const osc=context.createOscillator(),gain=context.createGain(),at=context.currentTime+i*.075;osc.type="sine";osc.frequency.value=freq;gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(.065,at+.012);gain.gain.exponentialRampToValueAtTime(.0001,at+length);osc.connect(gain).connect(context.destination);osc.start(at);osc.stop(at+length+.01)})}catch{}}
function rotateMarket(){if(s.market.slot!==cashSlot()){Object.assign(s.market,{slot:cashSlot(),offers:R.shelf(),claimed:[]})}}
let chain=Promise.resolve();
function change(fn){const run=()=>{s=read();rotateMarket();const result=fn();write();return result};const go=()=>navigator.locks?.request?navigator.locks.request(storeKey,run):run();const ret=chain.then(go);chain=ret.catch(()=>{});return ret}
function addXP(n){s.xp+=n;const levels=Math.floor(s.xp/10);s.level+=levels;s.chests+=levels;s.xp%=10}
function metrics(){const keys=Object.keys(s.cards),m={drawn:s.drawn,unique:keys.length,packs:s.opened,gifts:s.gifts,market:s.claimed,level:s.level,favorites:Object.keys(s.favorites).length,rare:0,sr:0,ssr:0,ur:0,species:0};const species=new Set();for(const k of keys){const [id,,tier]=k.split(":");const slug=["","rare","sr","ssr","ur"][+tier];if(slug)m[slug]++;species.add(s.cards[k].species||cardFor(k).dino.en)}m.species=species.size;return m}
function award(){let m=metrics();for(const a of DinoCatalog.trophies){if(s.awards.includes(a.key)||m[a.metric]<a.target)continue;s.awards.push(a.key);addXP(a.reward);m.level=s.level}}
function grantPack(k,n=1){s.packs[k]=(s.packs[k]||0)+n}
function available(){return Object.keys(s.packs).filter(k=>s.packs[k]>0)}
function activeKey(){return s.packs[s.selected]>0?s.selected:available()[0]||"base:1"}
function seeded(text){let v=2166136261;for(const letter of text.normalize("NFKC").trim().toLowerCase())v=Math.imul(v^letter.charCodeAt(0),16777619);return ()=>{v=(Math.imul(v,1664525)+1013904223)>>>0;return v/4294967296}}
const starterSpecies=["Triceratops","Spinosaurus","Microraptor"];
function drawEdition(p,index,rng){
 if(p.key==="starter"){
   const species=starterSpecies[index];
   return {tier:index,id:D.pickId({filter:d=>d.en===species,rng})};
 }
 if(p.nameMode==="seed"){
   // Preserve a name's historical individual when it qualifies for the current edition.
   const candidate=D.pickId({rng}),roll=rng();
   const tier=weighted(p.weights,()=>roll);
   const species=D.fromId(candidate).dino;
   if(DinoEditions[species.en].tiers.includes(tier))return {id:candidate,tier};
   return {tier,id:D.pickId({filter:d=>DinoEditions[d.en].tiers.includes(tier),rng})};
 }
 const tier=R.rollTier(p,s,rng);
 const id=D.pickId({filter:d=>DinoEditions[d.en].tiers.includes(tier)&&(!p.filter||p.filter(d)),rng});
 return {id,tier};
}
function onePack(key,nickname){
 const p=packOf(key),rng=p.nameMode==="seed"?seeded(nickname):Math.random,tiers=[],batch=[];
 s.packs[key]--;s.opened++;
 for(let i=0;i<packCount(key);i++){
   const {id,tier}=drawEdition(p,i,rng);
   if(!id)throw Error("Empty edition pool for "+key+" / "+grades[tier]);
   const c=D.fromId(id,undefined,tier),k=keyFor(c);
   s.cards[k]??={species:c.dino.en,order:s.drawn+1};
   if(p.nameMode==="alias")s.cards[k].nickname=nickname;
   batch.push(k);tiers.push(tier);R.advanceUr(s,s.level,tier);s.drawn++;addXP(xpByTier[tier]);
 }
 R.afterPack(s,tiers);return batch;
}
function weighted(weights,rng){let x=rng()*weights.reduce((a,b)=>a+b,0);for(let i=0;i<weights.length;i++)if((x-=weights[i])<0)return i;return weights.length-1}
function go(v){if(busy)return;if(v==="market"&&s.level<2){modal(t("市场","Market"),`<p>${t("达到 2 级即可领取市场卡包。","Reach level 2 to collect market packs.")}</p>`);return}view=v;selected=null;from=v;anim=false;page=0;close();render();window.scrollTo(0,0)}
async function openPack(batch=false,nickname=null){if(busy)return;if(s.pending&&!batch){selected=null;view="result";render();return}const k=batch?"base:1":activeKey(),p=packOf(k);if(!(s.packs[k]>0)){go("market");return}if(batch&&s.level<20)return;
if(p.nameMode&&nickname===null){modal(packName(p),`<p>${esc(t(p.description,p.enDescription))}</p><form id="named"><input name="name" required maxlength="20" autocomplete="off" aria-label="${t("名字","Name")}"><button class="primary">${t("开包","Open pack")}</button></form>`);return}

const previousLevel=s.level, origin=$(".pouch");busy=true;close();DinoShow.prime(s.sound);$("#content").setAttribute("aria-busy","true");
try {
 const got=await change(()=>{
  if(s.pending)return true;
  const qty=batch&&s.level>=20?(s.packs[k]||0):1;
  if(!qty||!s.packs[k])return false;
  const keys=[];
  for(let j=0;j<qty;j++)keys.push(...onePack(k,nickname));
  s.pending={keys,index:0,packKey:k};award();return true;
 });
 if(!got){render();return}
 const keys=s.pending.keys;
 // Fetch the first two prints while the wrapper opens, before their card turns.
 for(const key of keys.slice(0,2))A.loadCard(cardFor(key)).catch(()=>{});
 await DinoShow.open(origin,keys.map(key=>Number(key.split(":")[2])),s.sound,!zh());
 selected=null;view="result";from="home";window.scrollTo(0,0);render();
 await DinoShow.reveal($(".deck-mount"),cardFor(keys[0]).tier,s.sound);
 if(s.level>previousLevel)notify(t("升至 "+s.level+" 级 · 宝箱已到账","Level "+s.level+" · Chest earned"));
}finally{busy=false;$("#content").removeAttribute("aria-busy")}
}
async function replayOpening(trigger){
 if(busy||selected||!s.pending||!trigger)return;
 const {keys,packKey}=s.pending;
 const face=packKey?packFace(packKey):packFace("base:1",keys.length,t("档案卡包","Archive Pack"));
 busy=true;
 $("#content").setAttribute("aria-busy","true");
 try{
   DinoShow.prime(s.sound);
   await DinoShow.open(trigger,keys.map(key=>Number(key.split(":")[2])),s.sound,!zh(),face);
   await DinoShow.reveal($(".deck-mount"),cardFor(resultKey()).tier,s.sound);
 }finally{busy=false;$("#content").removeAttribute("aria-busy");trigger.focus({preventScroll:true})}
}
async function advance(){
 if(busy)return;
 if(selected){go(from==="binder"?"binder":"home");return}
 if(!s.pending){go("home");return}
 busy=true;$("#content").setAttribute("aria-busy","true");DinoShow.prime(s.sound);
 try{
  const current=s.pending,at=current.index,key=current.keys[at],last=at===current.keys.length-1;
  if(current.keys[at+2])A.loadCard(cardFor(current.keys[at+2])).catch(()=>{});
  await DinoShow.release($(".turn-card"),s.sound,last);
  await change(()=>{if(s.pending?.index!==at||s.pending.keys[at]!==key)return;if(last)s.pending=null;else s.pending.index++});
  selected=null;view=s.pending?"result":"home";window.scrollTo(0,0);render();
  if(s.pending)await DinoShow.reveal($(".deck-mount"),cardFor(resultKey()).tier,s.sound);
 }finally{busy=false;$("#content").removeAttribute("aria-busy")}
}
async function backResult(){if(busy)return;if(!selected)await change(()=>{s.pending=null});go(selected&&from==="binder"?"binder":"home")}

let lastDetailKey=null;

const textName=p=>esc(packName(p)),field=(c,k)=>t(c.dino[k],c.dino[k+"En"]||c[k+"En"]||c.dino[k]), grade=(i)=>`<span class="grade" style="--tier:${colors[i]}">${grades[i]}</span>`;
function footer(){document.documentElement.dataset.fullOpening=String(s.fullOpening===true);document.documentElement.dataset.motion=reducedMotion()?"calm":"full";const n=["home","binder","trophy","market"],labels=zh()?["主页","图鉴","奖杯","市场"]:["Home","Album","Trophies","Market"];$("#nav").innerHTML=n.map((k,i)=>button("nav",ico(k)+labels[i]+(k==="market"&&s.level>=2&&marketFree()>0?`<i class="badge">${marketFree()}</i>`:""),view===k?"active":"",k,view===k?'aria-current="page"':"")).join("");$("#counter").textContent=t(`已收录 ${Object.keys(s.cards).length.toLocaleString()} 张恐龙卡`,`${Object.keys(s.cards).length.toLocaleString()} cards collected`);$("#gift").innerHTML=ico("gift")+t("礼物","Gifts");$("#dock").hidden=view==="result";$("#sound").innerHTML=ico(s.sound?"sound":"mute");$("#sound").setAttribute("aria-pressed",String(s.sound));$("#sound").setAttribute("aria-label",t(s.sound?"关闭音效":"开启音效",s.sound?"Mute sound":"Enable sound"));document.documentElement.lang=zh()?"zh-CN":"en";document.title=t("史前档案","Prehistoric Archive")}
const packMotion=()=>!reducedMotion()||s.fullOpening===true?" opening-track":"";
const foilBand=()=>`<i class="foil-band${packMotion()}" aria-hidden="true"></i>`;
function packFace(key,count=packCount(key),title=textName(packOf(key))){
 const p=packOf(key),hi=p.weights||[1,1,1,1,1];
 return `<span class="wrapper ${skin(p)}"></span><span class="seam top"></span><span class="seam bottom"></span><span class="packcap">PREHISTORIC<br><small>ARCHIVE</small></span><span class="packname">${elevated(p)?`<small class="premium-label">${p.key==="prism"?"SR+ · "+srRate(p):p.weights[1]===0?(p.weights[2]===0?"SSR+":"SR+")+" ✦":"R+ ✦"}</small>`:""}${title}<small class="packgrades">${grades.filter((g,i)=>hi[i]>0).join(" · ")} &nbsp; | &nbsp; ${count} ${t("张","CARD"+(count>1?"S":""))}</small></span><span class="foil">${foilBand()}</span>`;
}
function home(){const key=activeKey(),count=s.packs[key]||0,choices=available(),title=textName(packOf(key)),disabled=busy?"disabled":"";
return `<section id="home"><div class="intro"><h1>${t("<em>史前</em>档案","<em>Prehistoric</em> Archive")}</h1><p>${t("从中生代的恐龙里，抽到属于你的那一只。","Draw a dinosaur from the Mesozoic world.")}</p></div>
<div class="xp"><b>Lv. ${s.level}</b>${button("odds",t("概率","Odds"),"help odds-help","","aria-label='"+t("抽卡几率","Draw odds")+"'")}<span class="xpbar" aria-label="${s.xp}/10">${Array.from({length:10},(_,i)=>`<i class="${i<s.xp?"on":""}"></i>`).join("")}</span>${button("chest",ico("chest")+(s.chests?`<i class="badge">${s.chests}</i>`:""),"chest","","aria-label='"+t("等级宝箱","Level chest")+"'")}</div>
<div class="stage"><i class="float-shadow${packMotion()}" aria-hidden="true"></i><div class="packslot${packMotion()}"><button class="pouch" data-a="open" aria-label="${t("点击或向右拖动封口，打开","Click or drag to open ")}${title}" ${disabled}><i class="packet-back" aria-hidden="true"></i>${packFace(key)}</button><b class="qty">×${count}</b></div></div>
<p class="tip">${ico("hand")}${s.pending?t("点击继续翻牌","Tap to resume your pack"):count?t("轻触卡包，或向右撕开封口","Tap the pack or swipe its seal to the right"):t("卡包已开完，去市场补充","Packs are empty. Visit the market.")}</p>
${systemMotion.matches&&!s.fullOpening?button("enableFull",t("开启完整开包动效","Enable full pack animations"),"chip"):""}
${choices.length>1?`<div class="tray">${choices.map(k=>button("choose",`<i class="tray-cover ${skin(packOf(k))}">${premiumFoil(packOf(k))?foilBand():""}</i>`+textName(packOf(k))+` · ${packCount(k)}${t("张","c")} ×${s.packs[k]}`,"chip "+(k===key?"active":""),k)).join("")}</div>`:""}${s.level>=20&&s.packs["base:1"]>1?button("batch",t("基础包连抽","Open all basic packs"),"gold"):""}</section>`}
const axis=()=>zh()?["体质","智力","幸福","名气","相貌","运气"]:["Health","Intellect","Joy","Fame","Looks","Luck"];
function radar(c){const pt=(i,f)=>[132+Math.sin(i*Math.PI/3)*47*f,58-Math.cos(i*Math.PI/3)*40*f],points=(fn)=>Array.from({length:6},(_,i)=>pt(i,fn(i)).join(",")).join(" ");return `<svg class="radar" viewBox="0 0 264 117" role="group" aria-label="${t("六项属性","Six attributes")}">${[.35,.67,1].map(f=>`<polygon points="${points(()=>f)}" fill="none" stroke="#c3ccbb"/>`).join("")}${axis().map((_,i)=>`<line x1="132" y1="58" x2="${pt(i,1)[0]}" y2="${pt(i,1)[1]}" stroke="#ced5c6"/>`).join("")}<polygon points="${points(i=>c.attributes[i]/100)}" fill="${colors[c.tier]}60" stroke="${colors[c.tier]}" stroke-width="2"/>${axis().map((label,i)=>{const [x,y]=pt(i,1.36),anchor=[0,3].includes(i)?"middle":i<3?"start":"end";return `<g data-a="attr" data-v="${i}" tabindex="0" role="button"><text x="${x}" y="${Math.max(11,Math.min(114,y+3))}" text-anchor="${anchor}">${label} ${c.attributes[i]}</text></g>`}).join("")}</svg>`}
function resultKey(){return selected||s.pending?.keys[s.pending.index]}
function result(){const k=resultKey();if(!k||!s.cards[k]){view="home";return home()}const c=cardFor(k),lore=DinoLore.forCard(c,s.lang),unveil=c.tier===4&&lastDetailKey!==k,left=c.maxAge-c.age,english=zh()?c.en:(c.dino.stageEn||field(c,"era")),fav=!!s.favorites[k],isLast=!s.pending||s.pending.index===s.pending.keys.length-1;
return `<section class="result"><div class="resultbar">${button("back",t("‹ 返回","‹ Back"),"chip")}${!selected&&s.pending?button("replay",t("重看开包","Replay opening"),"chip")+(systemMotion.matches&&!s.fullOpening?button("fullReplay",t("开启完整动效","Enable full openings"),"chip"):""):""}<small>${!selected&&s.pending.keys.length>1?`${s.pending.index+1} / ${s.pending.keys.length}`:""}</small>${button("fav",ico("heart"),"round heart "+(fav?"on":""),k,`aria-label="${t("收藏卡片","Favorite card")}" aria-pressed="${fav}"`)}</div>
${specimenNav(k)}<div class="deck-mount">${Array.from({length:selected?0:Math.min(3,s.pending.keys.length-s.pending.index-1)},(_,i)=>`<div class="stack-under" data-tier="${+s.pending.keys[s.pending.index+i+1].split(':')[2]}" aria-hidden="true" style="--depth:${i+1}">${DinoShow.cardBack(+s.pending.keys[s.pending.index+i+1].split(':')[2])}</div>`).join("")}<div class="turn-card"><div aria-hidden="true" class="turn-back" data-tier="${c.tier}">${DinoShow.cardBack(c.tier)}</div><article class="sheet tier-${c.tier}" style="--tier:${colors[c.tier]}"><div class="artbox">${qualityMark(c.tier)}${unveil?'<i class="unveil" aria-hidden="true"></i>':""}<canvas class="thumb" data-live="${esc(k)}"></canvas><span class="scene-caption">${esc(A.caption(c,!zh()))}</span><span class="serial">№ ${String(c.id).padStart(11,"0")}</span></div>
<div class="sheet-body"><div class="sheet-title">${grade(c.tier)}<h2>${esc(nameOf(c,k))}</h2><strong>${c.score}</strong></div><p class="sub"><i>${esc(english)}</i> · ${esc(field(c,"region"))} · ${esc(field(c,"era"))} · ${esc(field(c,"diet"))}</p>
<p class="print-grades">${t("可抽品质","Available grades")} · ${DinoEditions[c.dino.en].tiers.map(i=>grades[i]).join(" / ")}${DinoEditions[c.dino.en].tiers.includes(c.tier)?"":t(" · 早期藏品"," · Legacy print")}</p>
<div class="agegrid">${[[t("抽到时","Age"),c.age],[t("还能活","Remaining"),left],[t("一生寿命","Lifespan"),c.maxAge]].map(([l,v])=>`<div><label>${l}</label><b>${v}${t(" 岁"," y")}</b></div>`).join("")}</div><div class="life"><i style="width:${100*c.age/c.maxAge}%"></i></div><div class="field-lore"><h3>${esc(lore.headline)}</h3><p>${esc(lore.body)}</p></div>${radar(c)}<div class="tags">${(zh()?c.tags:c.tagsEn||c.tags).map((v,i)=>button("tag",esc(v),"chip",i)).join("")}</div></div></article></div></div>
<div class="actions center">${button("detail",t("物种档案","Species profile"),"chip")}${button("share",t("分享卡片","Share card"),"chip")}</div>${button("next",selected?t("返回图鉴","Back to album"):isLast?t("收好，返回选包","Collect & choose a pack"):t("翻开下一张","Reveal next card"),"primary")}</section>`}
function groupSpecies(){
 const groups=new Map();
 for(const [key,entry] of Object.entries(s.cards)){
  const [id,age,tier]=key.split(":").map(Number);
  const species=entry.species||cardFor(key).dino.en;
  if(!groups.has(species))groups.set(species,{items:[],favorite:false});
  const group=groups.get(species);
  group.items.push({key,id,age,tier});
  group.favorite ||= !!s.favorites[key];
 }
 for(const group of groups.values()){
  group.items.sort((a,b)=>b.tier-a.tier||a.id-b.id||a.age-b.age);
  group.best=group.items[0];
 }
 return groups;
}
function specimenNav(key){
 if(!selected)return "";
 const group=groupSpecies().get(cardFor(key).dino.en),items=group?.items||[];
 if(items.length<2)return "";
 const at=items.findIndex(item=>item.key===key);
 return `<nav class="specimen-nav" aria-label="${t("同物种个体","Individuals of this species")}">${button("specimen","‹","chip",items[at-1]?.key||"",at?'aria-label="'+t("上一只","Previous individual")+'"':"disabled")}<span>${t("第 "+(at+1)+"/"+items.length+" 只",(at+1)+" of "+items.length)}</span>${button("specimen","›","chip",items[at+1]?.key||"",at<items.length-1?'aria-label="'+t("下一只","Next individual")+'"':"disabled")}</nav>`;
}
function qualityMark(tier){
 return tier<2?"":`<span class="quality-mark" aria-hidden="true"><i>${["","","✧","✦","◈"][tier]}</i>${grades[tier]}</span>`;
}
function speciesTile(group){
 const {key,tier}=group.best,c=cardFor(key);
 const flags=`<span class="owned">×${group.items.length}</span>`+(group.favorite?'<span class="species-fav" aria-hidden="true">♥</span>':"");
 return `<div class="tile tier-${tier}" style="--tier:${colors[tier]}">${button("card",`<span class="tile-art"><canvas class="thumb" data-still="${key}"></canvas>${qualityMark(tier)}${flags}</span><span class="tile-meta">${grade(tier)}<b>${esc(t(c.name,c.en))}</b><br><small>${esc(field(c,"era"))}</small></span>`,"",key)}</div>`;
}
function binder(){
 const direction=s.albumSort==="desc"?-1:1;
 const groups=[...groupSpecies().values()].filter(g=>(!favoriteOnly||g.favorite)&&(filterTier<0||g.best.tier===filterTier));
 groups.sort((a,b)=>direction*(a.best.tier-b.best.tier)||a.best.id-b.best.id);
 const pages=Math.max(1,Math.ceil(groups.length/12));page=Math.min(page,pages-1);
 const favoriteButtons=[false,true].map((v,i)=>button("filterFav",i?t("已收藏","Favorites"):t("全部","All"),"chip "+(favoriteOnly===v?"active":""),i));
 const tierButtons=[-1,0,1,2,3,4].map(v=>button("filterTier",grades[v]||t("全稀有度","Any grade"),"chip "+(v===filterTier?"active":""),v));
 const orderButton=button("albumSort",direction===1?t("品质 低 → 高","Grade ↑"):t("品质 高 → 低","Grade ↓"),"chip");
 const pager=pages>1?`<div class="pager">${button("page","‹","chip",-1,page?"":"disabled")} ${page+1} / ${pages} ${button("page","›","chip",1,page<pages-1?"":"disabled")}</div>`:"";
 return `<section class="section"><div class="section-head"><h2>${t("图鉴","Album")}</h2><span class="sub">${groups.length} ${t("种","species")}</span></div><div class="controls">${favoriteButtons.join("")}${orderButton}</div><div class="controls">${tierButtons.join("")}</div><div class="tiles">${groups.slice(page*12,page*12+12).map(speciesTile).join("")}</div>${groups.length?"":'<p class="empty">'+t("暂时没有符合条件的物种","No matching species yet.")+'</p>'}${pager}</section>`;
}
function trophies(){const m=metrics(),tracks=[...new Set(DinoCatalog.trophies.map(a=>a.track))];return `<section class="section"><div class="section-head"><h2>${t("奖杯","Trophies")}</h2><span class="sub">${s.awards.length} / ${DinoCatalog.trophies.length}</span></div>${tracks.map(track=>{const list=DinoCatalog.trophies.filter(a=>a.track===track),a=list.find(a=>!s.awards.includes(a.key))||list.at(-1),done=s.awards.includes(a.key);return button("trophydetail",`${ico("trophy")}<div><b>${esc(t(a.zh,a.en))}</b><p>${esc(t(a.description,a.enDescription))}</p><div class="bar"><i style="width:${Math.min(100,100*m[a.metric]/a.target)}%"></i></div></div><small>${done?"✓":Math.min(m[a.metric],a.target)+" / "+a.target}</small>`,"trophy",track,'style="width:100%;text-align:left"')}).join("")}</section>`}
const leftTime=ms=>{const sec=Math.max(0,Math.ceil(ms/1000));return [Math.floor(sec/60),sec%60].map(n=>String(n).padStart(2,"0")).join(":")};
function marketFree(){return 6-s.market.claimed.length+(Date.now()>=s.market.freeAt?1:0)+(s.level>=s.market.gold+10?1:0)}
function srRate(p){return Math.round(100*p.weights.slice(2).reduce((a,b)=>a+b,0)/p.weights.reduce((a,b)=>a+b,0))+"%"}
function elevated(p){return !!p.weights && p.key!=="starter" && !p.nameMode}
function premiumFoil(p){return ["blue","purple","gold"].includes(p.shelf)}
function skin(p){A.prepareCover(p.key);return "cover-"+p.key+(premiumFoil(p)?" pack-premium":"")}
const mini=k=>`<i class="mini ${skin(packOf(k))}" style="--tint:${packOf(k).color}">${premiumFoil(packOf(k))?foilBand():""}${packCount(k)}×</i>`;
function marketView(){const m=s.market,claim=t("免费领取","Claim"),next=m.gold+10;return `<section class="section"><h2>${t("市场","Market")}</h2>${[["goldFamous:1","gold",s.level>=next,t(`${next} 级可领取`,`Available at Lv. ${next}`)],["base:1","free",Date.now()>=m.freeAt,t("每 5 分钟可领取","Every 5 minutes")]].map(([k,action,ok,label])=>`<div class="giftbox">${mini(k)}<div><b>${textName(packOf(k))}${action==="free"?" ×5":""}</b><div class="sub" ${action==="free"?'id="freeTime"':""}>${action==="free"&&!ok?leftTime(m.freeAt-Date.now()):label}</div></div>${button("claim",ok?claim:t("待领取","Locked"),"claim",action,ok?"":"disabled")}</div>`).join("")}<p class="sub">${t("货架重置","Shelf refresh")} <b id="clock">${leftTime((m.slot+1)*900000-Date.now())}</b></p><div class="marketgrid">${m.offers.map((k,i)=>`<div class="offer">${mini(k)}<b>${textName(packOf(k))}</b><small>${k.startsWith("prism:")? "SR+ "+srRate(packOf(k))+" · ":""}${packCount(k)} ${t("张 / 包","cards / pack")}</small>${button("claim",m.claimed.includes(i)?t("已领取","Claimed"):claim,"claim",i+"@"+m.slot,m.claimed.includes(i)?"disabled":"")}</div>`).join("")}</div></section>`}
function render(){const html=view==="home"?home():view==="result"?result():view==="binder"?binder():view==="market"?marketView():trophies();$("#content").innerHTML=html;lastDetailKey=view==="result"?resultKey():null;footer();anim=false;document.querySelectorAll("[data-still]").forEach(c=>A.still(c,cardFor(c.dataset.still)));const live=$("[data-live]");if(live)A.draw(live,cardFor(live.dataset.live))}



async function claim(which){const now=Date.now(),got=await change(()=>{if(s.level<2)return null;const m=s.market;let key,n=1;if(which==="free"){if(now<m.freeAt)return null;m.freeAt=now+300000;key="base:1";n=5}else if(which==="gold"){if(s.level<m.gold+10)return null;m.gold+=10;key="goldFamous:1"}else{const [i,slot]=which.split("@").map(Number);if(m.slot!==slot||!Number.isInteger(i)||i<0||i>5||m.claimed.includes(i))return null;m.claimed.push(i);key=m.offers[i]}grantPack(key,n);s.claimed++;award();return textName(packOf(key))+" ×"+n});render();if(got){sound([523,659,784]);notify(t("已领取 ","Received ")+got)}}
const stamp=()=>new Date().toLocaleDateString("sv-SE"),dayCount=()=>s.daily?.date===stamp()?s.daily.count:0;
function hashToken(text){let x=2166136261;for(const c of text)x=Math.imul(x^c.charCodeAt(0),16777619);return (x>>>0).toString(36)}
function codeFor(k){const [id,age,tier]=k.split(":").map(Number),base=[id,age,tier].map(x=>x.toString(36)).join(".");return "DINO-"+base+"-"+hashToken("meso/"+base)}
function keyFrom(code){const m=/^DINO-([a-z0-9]+\.[a-z0-9]+\.[0-4])-([a-z0-9]+)$/i.exec(code.trim());if(!m)return null;const payload=m[1].toLowerCase();if(hashToken("meso/"+payload)!==m[2].toLowerCase())return null;const [id,age,tier]=payload.split(".").map(x=>parseInt(x,36));if(id<1||id>D.maxId)return null;const c=D.fromId(id,age,tier);return c.age===age?keyFor(c):null}
function share(){const k=resultKey();if(!k)return;const code=codeFor(k),c=cardFor(k);modal(t("分享卡片","Share card"),`<div id="pic"></div><input id="code" value="${esc(code)}" readonly aria-label="${t("礼物码","Gift code")}"><div class="actions">${button("copy",t("复制礼物码","Copy code"),"chip")}${button("savepic",t("保存卡片图片","Save card image"),"claim")}</div>`);const cv=DinoGiftImage.render(c,code,s.lang);cv.style.cssText="display:block;max-width:100%;max-height:40svh;margin:0 auto 12px;object-fit:contain";$("#pic").append(cv)}
function gifts(){if(s.level<3){modal(t("礼物","Gifts"),`<p>${t("达到 3 级即可领取好友分享的恐龙卡。","Reach level 3 to redeem dinosaur cards from friends.")}</p>`);return}modal(t("礼物","Gifts"),`<p>${t("输入礼物码，或导入好友分享的恐龙卡图片。","Enter a gift code or import a shared dinosaur card image.")}</p><form id="redeem"><textarea id="giftcode" required rows="2" maxlength="200" placeholder="${t("粘贴礼物码","Paste gift code")}"></textarea><div class="actions"><button class="claim">${t("领取","Redeem")}</button>${button("import",t("从相册导入","Import image"),"chip")}</div></form><input type="file" accept="image/png" id="giftfile" hidden><p class="sub">${t("今日已领取","Claimed today")} ${dayCount()} / 3</p><p id="giftmsg" role="status"></p>`)}
let giftCandidate=null;
function prepareGift(code){const k=keyFrom(code);let reason="";if(!k)reason=t("无法识别这张卡的礼物码。","This gift code is invalid.");else if(!DinoEditions[cardFor(k).dino.en].tiers.includes(cardFor(k).tier))reason=t("这是早期藏品，此品质已停止发行。","This legacy grade is out of print.");else if(s.cards[k])reason=t("已拥有这张卡。","You already own this card.");else if(dayCount()>=3)reason=t("今日礼物已领完。","Daily gift limit reached.");if(reason){$("#giftmsg").textContent=reason;return}giftCandidate=k;const c=cardFor(k);modal(t("领取恐龙卡","Receive dinosaur card"),`<canvas class="thumb" id="giftpreview"></canvas><h3>${grade(c.tier)} ${esc(t(c.name,c.en))}</h3>${button("accept",t("确认领取","Confirm"),"primary")}`);A.still($("#giftpreview"),c)}
async function acceptGift(){const k=giftCandidate;if(!k)return;const ok=await change(()=>{if(s.level<3||s.cards[k]||dayCount()>=3)return false;const c=cardFor(k),n=dayCount()+1;s.daily={date:stamp(),count:n};s.cards[k]={species:c.dino.en,order:s.drawn};s.gifts++;addXP(xpByTier[c.tier]);award();return true});giftCandidate=null;close();if(!ok){gifts();return}selected=k;from="binder";view="result";anim=true;render();DinoShow.reveal($(".deck-mount"),cardFor(k).tier,s.sound,false)}
async function chest(){if(!s.chests){modal(t("等级宝箱","Level chest"),`<p>${t("每升一级获得一个宝箱。再积累 "+(10-s.xp)+" 格经验即可升级。","Each level awards a chest. Gain "+(10-s.xp)+" more XP to level up.")}</p>`);return}
const loot=await change(()=>{if(!s.chests)return null;const k=R.chest();s.chests--;grantPack(k);return k});if(loot){sound([392,494,659,784]);modal(t("打开宝箱","Chest opened"),`<div class="giftbox">${mini(loot)}<div><b>${textName(packOf(loot))}</b><p class="sub">${packCount(loot)} ${t("张 / 包，已放入卡包栏。","cards per pack. Added to your packs.")}</p></div></div>${button("close",t("收下","Done"),"primary")}`)}render()}
function showProfile(){
 const c=cardFor(resultKey()),lore=DinoLore.forCard(c,s.lang),record=lore.archive;
 const sources=record?(record.sources||[record.source,record.additionalSource]).filter(Boolean):[];
 const citation=sources.map((url,index)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${t("标本来源","Specimen source")}${sources.length>1?" "+(index+1):""} ↗</a>`).join(" · ");
 modal(t(c.name,c.en),`<i>${esc(c.en)}</i><p class="odds-note">${t("画中场景","In the illustration")} · ${esc(A.caption(c,!zh(),true))}</p><p>${esc(t(c.note,c.noteEn||c.note))}</p><h3>${esc(lore.headline)}</h3><p>${esc(lore.body)}</p>${citation}<p class="sub">${t("个体","Individual")} № ${c.id} · ${esc(zh()?c.specimen:c.en)} · ${esc(t(c.sex,c.sexEn))}</p>`);
}
async function handle(action,value,el){if(busy)return;switch(action){
case "open":return openPack();case "replay":return replayOpening(el);
case "enableFull":case "fullReplay":{
 await change(()=>{s.fullOpening=true});
 render();
 if(action==="fullReplay")return replayOpening($('[data-a="replay"]'));return;
}
case "batch":return openPack(true);case "chest":return chest();case "nav":sound([370]);return go(value);case "close":close();return;
case "choose":await change(()=>{if(s.packs[value])s.selected=value});DinoShow.rustle(s.sound,premiumFoil(packOf(value)));break;
case "motion":await change(()=>{
 if(systemMotion.matches){s.fullOpening=!s.fullOpening}
 else{s.calm=s.fullOpening===true||s.calm!==true;s.fullOpening=false}
});render();document.dispatchEvent(new Event("motionchange"));$("#info").click();return;
case "listen":DinoShow.callout(Number(value),true);return;
case "odds":{await chain;
 const pack=packOf(activeKey()), starter=pack.key==="starter", probs=starter?[1/3,1/3,1/3,0,0]:R.drawOdds(pack,s);
 const rate=v=>(100*v).toFixed(v===0||v===1?0:v<.001?4:2)+"%", srPlus=lv=>R.odds(lv).slice(2).reduce((a,b)=>a+b,0);
 modal(t("抽卡几率","Draw odds"),`<h3>${textName(pack)}</h3><p class="sub">${starter?t("依次开出 N、R、SR 各一张。","Reveals one N, one R, and one SR in that order."):esc(t(pack.description,pack.enDescription))}</p>${probs.map((v,i)=>`<div class="row">${grade(i)} ${button("listen",t("试听","Listen"),"chip",i)} <b>${starter?(i<3?"1":"0")+t(" 张"," card(s)"):rate(v)}</b></div>`).join("")}<p class="odds-note"><b>${t("普通卡包 · SR 及以上基础概率","Standard packs · base SR+ chance")}</b><br>Lv. ${s.level} · ${rate(srPlus(s.level))}　→　Lv. ${s.level+1} · ${rate(srPlus(s.level+1))}</p><p class="sub">${t("普通包随等级提升。上方显示当前卡包下一抽的品质分布，保底已计入。","Standard odds improve with level. The selected pack’s breakdown above includes any active guarantees.")}</p>`);return}
case "next":return advance();case "back":return backResult();
case "fav":await change(()=>{if(!s.cards[value])return;if(s.favorites[value])delete s.favorites[value];else s.favorites[value]=true;award()});sound([494]);break;
case "card":if(!s.cards[value])return;selected=value;from="binder";view="result";window.scrollTo(0,0);break;
case "albumSort":await change(()=>{s.albumSort=s.albumSort==="desc"?"asc":"desc"});page=0;break;
case "specimen":if(!selected||!s.cards[value]||cardFor(value).dino.en!==cardFor(selected).dino.en)return;selected=value;break;
case "filterFav":favoriteOnly=value==="1";page=0;break;case "filterTier":filterTier=+value;page=0;break;case "page":page=Math.max(0,page+Number(value));break;
case "detail":showProfile();return;
case "attr":{const c=cardFor(resultKey()),i=+value;const pool=Object.keys(s.cards),rank=1+pool.reduce((n,k)=>n+(cardFor(k).attributes[i]>c.attributes[i]),0);modal(axis()[i],`<p><b>${c.attributes[i]} / 100</b></p><p>${t("在已收录的 "+pool.length+" 张恐龙卡中排名第 "+rank+"。","Ranks "+rank+" out of "+pool.length+" collected cards.")}</p>`);return}
case "tag":{const c=cardFor(resultKey()),i=+value;modal(esc(t(c.tags[i],c.tagsEn?.[i]||c.tags[i])),`<p>${esc(i===0?t(c.note,c.noteEn||c.note):t("这只恐龙在模拟生活中表现出的个体特征。","An individual trait shown in this dinosaur’s simulated life."))}</p>`);return}
case "trophydetail":{const list=DinoCatalog.trophies.filter(a=>a.track===value);modal(t(list[0].zh,list[0].en),list.map(a=>`<div class="row">${grade(a.grade)}<span>${esc(t(a.description,a.enDescription))}</span><b>${s.awards.includes(a.key)?"✓":"+"+a.reward+" XP"}</b></div>`).join(""));return}
case "claim":return claim(value);case "share":if(resultKey()){await A.loadCard(cardFor(resultKey()));share()}return;
case "copy":{const e=$("#code");try{await navigator.clipboard.writeText(e.value);el.textContent=t("已复制","Copied")}catch{e.select();if(document.execCommand("copy"))el.textContent=t("已复制","Copied");else e.focus()}return}
case "savepic":{const a=document.createElement("a");a.download="Dinosaur-"+resultKey().split(":")[0]+".png";a.href=$("#pic canvas").toDataURL("image/png");a.click();return}
case "import":$("#giftfile").click();return;case "accept":return acceptGift();
case "lang":await change(()=>{s.lang=value==="en"?"en":"zh"});close();break;
}render()}
document.addEventListener("click",e=>{const el=e.target.closest("[data-a]");if(el&&!el.disabled)handle(el.dataset.a,el.dataset.v||"",el).catch(report)});
function report(error){console.error(error);notify(t("操作未完成，请重试。","This action could not finish. Please try again."))}
document.addEventListener("submit",e=>{if(e.target.id==="named"){e.preventDefault();const name=new FormData(e.target).get("name").trim().slice(0,20);if(name)openPack(false,name).catch(report)}if(e.target.id==="redeem"){e.preventDefault();prepareGift($("#giftcode").value)}});
document.addEventListener("change",async e=>{if(e.target.id==="giftfile"&&e.target.files.length){const code=await DinoGiftImage.read(e.target.files[0]);if($("#giftmsg"))prepareGift(code||"")}});
$("#sound").onclick=async()=>{await change(()=>{s.sound=!s.sound});if(!s.sound)DinoShow.hush();sound();footer()};
$("#lang").onclick=()=>modal(t("语言","Language"),`<div class="actions">${button("lang","简体中文","chip "+(zh()?"active":""),"zh")}${button("lang","English","chip "+(!zh()?"active":""),"en")}</div>`);
$("#info").onclick=()=>modal(t("关于史前档案","About this edition"),`<p>${t("史前档案收录了 78 个恐龙属。每张卡的编号对应一个模拟个体，可查看其时代与化石产地。寿命、性格和数值由游戏生成。","Prehistoric Archive includes 78 dinosaur genera. Each numbered card records one simulated individual and its genus’s geological age and fossil locality. Lifespans, personalities and attributes are game data.")}</p><p class="sub">${t("进度保存在当前浏览器中。清除网站数据会清除收藏。","Progress is stored in this browser. Clearing site data also clears your collection.")}</p><div class="row"><span>${t("开包动效","Opening effects")}</span>${button("motion",systemMotion.matches?(s.fullOpening?t("完整 · 恢复跟随系统","Full · use system setting"):t("精简（系统设置）· 开启完整","Reduced (system setting) · enable full")):reducedMotion()&&!s.fullOpening?t("精简","Reduced"):t("完整","Full"),"chip")}</div><a href="https://100bcards.com/" target="_blank" rel="noopener">${t("玩法参考","Game inspiration")}</a>`);
$("#gift").onclick=gifts;$(".close").onclick=close;$("#modal").addEventListener("click",e=>{if(e.target===$("#modal")){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}});
document.addEventListener("keydown",e=>{const el=e.target.closest("svg [role=button]");if(el&&["Enter"," "].includes(e.key)){e.preventDefault();handle(el.dataset.a,el.dataset.v,el)}});
let swipe=null;
document.addEventListener("pointerdown",e=>{swipe=selected&&view==="result"&&e.target.closest(".artbox")?{id:e.pointerId,x:e.clientX,y:e.clientY}:null});
document.addEventListener("pointerup",e=>{
 if(!swipe||swipe.id!==e.pointerId)return;
 const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;swipe=null;
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)document.querySelectorAll(".specimen-nav button")[dx<0?1:0]?.click();
});
document.addEventListener("pointercancel",()=>{swipe=null});
systemMotion.addEventListener("change",()=>{if(busy)footer();else render();if(document.querySelector("dialog[open] [data-a=motion]"))$("#info").click()});
let lastFloatSound=0;
document.addEventListener("animationiteration",e=>{
 if(e.animationName!=="archive-hover"||view!=="home"||busy||!s.sound||document.hidden||!document.hasFocus()||$("#modal").open)return;
 if(!navigator.userActivation?.hasBeenActive||performance.now()-lastFloatSound<18000)return;
 lastFloatSound=performance.now();DinoShow.rustle(true,premiumFoil(packOf(activeKey())),true);
});
let drag=null;
document.addEventListener("pointerdown",e=>{const el=e.target.closest(".pouch");if(!el)return;drag={id:e.pointerId,x:e.clientX,node:el};el.setPointerCapture(e.pointerId)});
document.addEventListener("pointermove",e=>{if(!drag||drag.id!==e.pointerId||busy)return;const dx=Math.max(0,e.clientX-drag.x);drag.node.querySelector(".seam.top").style.transform=`translateX(${Math.min(32,dx*.2)}px) rotate(${Math.min(8,dx*.04)}deg)`;if(dx>=drag.node.clientWidth*.42){drag=null;openPack().catch(report)}});
function resetDrag(){if(drag)drag.node.querySelector(".seam.top").style.transform="";drag=null}document.addEventListener("pointerup",resetDrag);document.addEventListener("pointercancel",resetDrag);
window.addEventListener("storage",e=>{if(e.key!==storeKey||busy)return;s=read();if(view==="result"&&!resultKey())view="home";render()});
setInterval(()=>{if(document.hidden||busy)return;if(s.market.slot!==cashSlot()){change(()=>{}).then(()=>render());return}if(view==="market"){const c=$("#clock");if(c)c.textContent=leftTime((s.market.slot+1)*900000-Date.now());const f=$("#freeTime");if(f&&s.market.freeAt>Date.now())f.textContent=leftTime(s.market.freeAt-Date.now());else if(f&&$('[data-a="claim"][data-v="free"]')?.disabled)render()}},1000);
render();


})();
