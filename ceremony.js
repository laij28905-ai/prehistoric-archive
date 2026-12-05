(function(){
"use strict";
function slowMotion(pack=true){
 const {motion,fullOpening}=document.documentElement.dataset;
 return motion==="calm"&&!(pack&&fullOpening==="true");
}
const hues=["#e5d4a5","#8ddcfc","#cfabff","#ffda75","#ffabd2"];
const sigils=["N","R","SR","SSR","UR"];
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
let ctx=null;
function prime(enabled){if(!enabled)return null;try{ctx??=new(window.AudioContext||window.webkitAudioContext)();if(ctx.state==="suspended")ctx.resume().catch(()=>{});return ctx}catch{return null}}
function tone(bus,start,freq,endFreq,duration,wave,volume,attack=.014){
 const osc=bus.context.createOscillator(),gain=bus.context.createGain();osc.type=wave;osc.frequency.setValueAtTime(freq,start);osc.frequency.exponentialRampToValueAtTime(endFreq,start+duration);gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(volume,start+attack);gain.gain.exponentialRampToValueAtTime(.0001,start+duration);
 osc.connect(gain).connect(bus);osc.start(start);osc.stop(start+duration+.02);osc.onended=()=>{osc.disconnect();gain.disconnect()};
}
const noiseBuffers=new Map();
function noise(bus,at,length,from,to,gainValue){
 const ac=bus.context,n=Math.ceil(ac.sampleRate*length);
 let buffer=noiseBuffers.get(n);
 if(!buffer){
   buffer=ac.createBuffer(1,n,ac.sampleRate);
   const data=buffer.getChannelData(0);
   for(let i=0;i<n;i++)data[i]=(Math.random()*2-1)*(.45+.55*Math.abs(Math.sin(i/ac.sampleRate*269)));
   noiseBuffers.set(n,buffer);
 }
 const source=ac.createBufferSource(),filter=ac.createBiquadFilter(),gain=ac.createGain();source.buffer=buffer;filter.type="bandpass";filter.Q.value=.8;filter.frequency.setValueAtTime(from,at);filter.frequency.exponentialRampToValueAtTime(to,at+length);
 gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(gainValue,at+.015);gain.gain.exponentialRampToValueAtTime(.0001,at+length);source.connect(filter).connect(gain).connect(bus);source.start(at);source.onended=()=>{source.disconnect();filter.disconnect();gain.disconnect()};
}
let voices=new Set();
function output(enabled){const ac=prime(enabled);if(!ac)return;const bus=ac.createGain();bus.gain.value=.72;bus.connect(ac.destination);voices.add(bus);setTimeout(()=>{voices.delete(bus);bus.disconnect()},3500);return bus}
function hush(){for(const bus of voices){bus.gain.cancelScheduledValues(ctx.currentTime);bus.gain.setTargetAtTime(.00001,ctx.currentTime,.01)}}
function physical(kind,enabled){
 const bus=output(enabled);if(!bus)return;const t=bus.context.currentTime+.012;
 if(kind==="spin"){noise(bus,t,.6,420,2300,.18);tone(bus,t,92,175,.37,"sine",.055)}
 if(kind==="rip"){noise(bus,t,.29,5200,1100,.46);for(let i=0;i<8;i++)tone(bus,t+i*.022,650+i*115,82,.045,"triangle",.073);noise(bus,t+.16,.26,2000,420,.17)}
 if(kind==="slide"){noise(bus,t,.13,1150,4900,.17);tone(bus,t+.025,218,154,.075,"triangle",.06)}
 if(kind==="file"){tone(bus,t,128,76,.13,"sine",.16);noise(bus,t,.115,2200,570,.13)}
}
function rustle(enabled,premium,drift=false){
 const bus=output(enabled);if(!bus)return;
 const t=bus.context.currentTime+.01;
 noise(bus,t,.18,1400,3600,drift?.028:.11);
 if(premium){tone(bus,t+.04,880,881,.27,"sine",drift?.012:.045);tone(bus,t+.12,1318,1318,.31,"sine",drift?.008:.025)}
}
function callout(tier,enabled){
 const b=output(enabled);if(!b)return;const at=b.context.currentTime+.012;
 const note=(offset,hz,dur,kind,vol,end=hz)=>tone(b,at+offset,hz,end,dur,kind,vol);
 if(tier===0){note(0,420,.11,"triangle",.14,180);note(.065,660,.16,"sine",.07);noise(b,at,.1,1800,700,.10);return}
 if(tier===1){for(const [i,h] of [587.33,880].entries()){note(i*.125,h,.46,"sine",.17);note(i*.125,h*2.49,.22,"sine",.035)}return}
 if(tier===2){[392,493.88,587.33,783.99].forEach((h,i)=>{note(i*.079,h,.52,"triangle",.095);note(.22+i*.079,h*2,.4,"sine",.041)});noise(b,at,.38,950,4800,.07);return}
 if(tier===3){note(0,98,.48,"sine",.23,55);for(const h of [293.66,369.99,440])note(.07,h,.85,"triangle",.077);[587.33,739.99,880,1174.66].forEach((h,i)=>note(.14+i*.103,h,.67,"sine",.115));noise(b,at+.16,.63,4200,1100,.084);return}
 note(0,65.4,.94,"sine",.2,49);noise(b,at,.75,650,6700,.17);for(const h of [261.63,329.63,392,493.88])tone(b,at+.08,h*.985,h,1.32,"sine",.084,.22);
 [523.25,659.25,783.99,987.77,1174.66,1567.98].forEach((h,i)=>{note(.22+i*.095,h,.76,"sine",.103);note(.51+i*.095,h,.57,"triangle",.029)});
}
function fossil(){
 const points=[];for(let i=0;i<130;i++){const a=i*.102,r=.6+i*.14;points.push((50+Math.cos(a)*r).toFixed(1)+","+(49+Math.sin(a)*r).toFixed(1))}
 const ribs=Array.from({length:19},(_,i)=>{const a=5.7+i*.34,r=1+a*1.37;return `<path d="M${50+Math.cos(a)*r},${49+Math.sin(a)*r}l${Math.cos(a-.5)*5},${Math.sin(a-.5)*5}"/>`}).join("");
 return `<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="currentColor"><circle cx="50" cy="50" r="35" stroke-width=".6"/><circle cx="50" cy="50" r="30" stroke-width=".4" stroke-dasharray="2 3"/><polyline points="${points.join(" ")}" stroke-width="1.8"/>${ribs}<path d="M50 5v9m0 72v9M5 50h9m72 0h9"/></g></svg>`;
}
const back=`<i class="back-frame"></i><span class="back-medal">${fossil()}</span><span class="back-label">PREHISTORIC ARCHIVE</span>`;
// Each archive seal remains recognizable without color.
const fern='<path d="M38 73q8-23 24-49M48 53q-13 0-18-13 13 2 18 13Zm5-10q-10-2-12-13 10 4 12 13Zm-9 20q-14 2-19-9 11-2 19 9Zm4-9q13 2 23-10-14 0-23 10Zm7-12q12 2 18-9-11 1-18 9Z"/>';
const trilobite='<path d="M35 42q-1-17 15-20 16 3 15 20l4 5-5 1q-1 19-14 30-13-11-14-30l-5-1zM37 42q13-8 26 0M46 38q-4 22 4 37 8-15 4-37"/>'+[47,52,57,62,67].map((y,i)=>'<path d="M'+(36+i)+' '+y+'q6-1 9 3m10 0q4-4 '+(10-i)+'-3"/>').join('');
const amber='<path d="m49 20 21 11 7 23-16 22-26-4-12-24 11-22zM34 26l4 17-15 5m15-5 11-23 12 20 9-9m-9 9 16 14-18 7 2 15m-2-15-24 11 3-29 21 18 2-21z"/>';
const star='<path d="m50 17 7 21 18-10-10 18 18 5-19 7 8 17-17-10-6 19-7-20-17 9 10-18-18-6 19-6-9-17 17 10zM50 32l8 18-9 18-7-19z"/>';
const marks=[null,fern,trilobite,amber,star];
function cardBack(tier){
 const mark=sigils[tier];
 const engraving=tier===0?back:back.replace(/<svg[\s\S]*?<\/svg>/,'<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="currentColor"><circle cx="50" cy="50" r="37" stroke-width=".6"/><circle cx="50" cy="50" r="33" stroke-width=".5" stroke-dasharray="2 3"/><g stroke-width="1.4" stroke-linejoin="round">'+marks[tier]+'</g></g></svg>');
 return engraving+'<b class="back-mark">'+mark+'</b><b class="back-mark opposite">'+mark+'</b>';
}
function emit(anchor,tier,reason){
 if(!anchor||slowMotion())return;
 const rect=anchor.getBoundingClientRect(),cx=rect.left+rect.width*.5,cy=rect.top+rect.height*(reason==="rip"?.08:.36);
 const layer=document.createElement("div");layer.className="emission";layer.style.left=cx+"px";layer.style.top=cy+"px";document.body.append(layer);
 const count=reason==="rip"?12:[5,8,12,17,22][tier],spread=Math.min(innerWidth*.43,85+tier*27),colors=tier===4?["#ffacdf","#f8d990","#bdebe6","#c3b8ff"]:[hues[tier],"#fff5cd"];
 for(let i=0;i<count;i++){const el=document.createElement("i");const a=reason==="rip"?-Math.PI*Math.random():Math.PI*2*(i/count)+Math.random()*.2,r=(.32+.68*Math.random())*spread;
 const x=Math.cos(a)*r,y=Math.sin(a)*r;el.className=(i%4===0&&tier>0)?"starbit":"fleck";el.style.background=colors[i%colors.length];const size=2+Math.random()*(tier+3);el.style.width=size+"px";el.style.height=(el.className==="fleck"&&i%3?size*.48:size)+"px";layer.append(el);
 el.animate([{transform:"translate(0,0) scale(.3)",opacity:0},{opacity:1,offset:.12},{transform:`translate(${x*.8}px,${y*.85}px) rotate(${i*16}deg) scale(1)`,opacity:.96,offset:.55},{transform:`translate(${x}px,${y+24}px) rotate(${i*28}deg) scale(.12)`,opacity:0}],{duration:520+Math.random()*540+tier*65,delay:Math.random()*100,fill:"both",easing:"ease-out"})}
 if(reason==="reveal"&&tier>=2){const ring=document.createElement("i");ring.className="pulse-ring";ring.style.borderColor=hues[tier];layer.append(ring);ring.animate([{transform:"scale(.1)",opacity:.9},{transform:`scale(${tier*.48+1})`,opacity:0}],{duration:620+tier*60,fill:"both",easing:"ease-out"})}
 setTimeout(()=>layer.remove(),1650);
}
async function open(origin,tiers,enabled,english,replayFace){
 const count=tiers.length, counts=[0,0,0,0,0];for(const tier of tiers)counts[tier]++;const best=counts.findLastIndex(n=>n>0);
 if(!origin)return;const reduced=slowMotion(),rect=origin.getBoundingClientRect();const host=document.createElement("div");host.className=reduced?"ceremony reduced":"ceremony";host.setAttribute("role","dialog");host.setAttribute("aria-modal","true");host.setAttribute("aria-label",english?"Opening pack":"正在拆包");
 const width=Math.max(120,Math.min(innerWidth*.55,innerHeight*.31,245)),height=width*1.48;
 const amount=Math.min(count,10);host.style.setProperty("--cer-width",width+"px");host.style.setProperty("--cer-height",height+"px");host.style.setProperty("--light",hues[best]);host.style.setProperty("--origin-x",rect.left+rect.width/2-innerWidth/2+"px");host.style.setProperty("--origin-y",rect.top+rect.height/2-innerHeight*.48+"px");host.style.setProperty("--origin-scale",rect.width/width);
 if(replayFace){host.style.setProperty("--origin-x","0px");host.style.setProperty("--origin-y","0px");host.style.setProperty("--origin-scale","1")}
 const face=replayFace||origin.innerHTML;const layers=Array.from({length:amount},(_,i)=>{const tier=tiers[i],side=i-(amount-1)/2,spacing=Math.min(width*.18,Math.max(0,innerWidth-width-66)/Math.max(amount-1,1));return `<div class="lift-card backplate" data-tier="${tier}" style="--fan-x:${side*spacing}px;--fan-y:${Math.abs(side)*6}px;--fan-angle:${side*Math.min(9,44/amount)}deg;z-index:${amount-i}">${cardBack(tier)}</div>`}).join("");
 host.innerHTML=`<div class="theatre-glow"></div><div class="turntable"><div class="rig"><div class="pack-front"><div class="cer-front">${face}</div></div><div class="pack-reverse backplate">${back}</div><i class="pack-edge left"></i><i class="pack-edge right"></i><div class="rip-strip"><span class="seam top"></span></div><i class="seam-light"></i></div><div class="rising-stack">${layers}</div></div><div class="pack-tally" aria-label="${english?"Grades in this pack":"本次开出的品质"}">${counts.map((n,i)=>n?`<span data-tier="${i}"><b>${sigils[i]}</b> ×${n}</span>`:"").join("")}</div><button class="skip-cinema">${english?"Skip":"跳过动画"}</button>`;
 // Only these foreground elements may move when a player explicitly chooses full openings.
 if(!reduced)host.querySelectorAll(".rig,.rip-strip,.seam-light").forEach(el=>el.classList.add("opening-track"));
 host.querySelectorAll(".lift-card").forEach(el=>el.classList.add("opening-track"));
 document.body.append(host);const shell=document.querySelector("#shell");shell.inert=true;const originVisibility=origin.style.visibility;origin.style.visibility="hidden";const skip=host.querySelector("button");if(document.activeElement?.matches(":focus-visible"))skip.focus({preventScroll:true});
 let frame=0,previous=null,elapsed=0;
 const resetClock=()=>{previous=null;host.classList.toggle("suspended",document.hidden)};
 document.addEventListener("visibilitychange",resetClock);
 try{
   const dealStart=reduced?850:1290, step=reduced?145:160;
   const lastCardAt=dealStart+(amount-1)*step;
   const duration=lastCardAt+(reduced?850:1350),cards=host.querySelectorAll(".lift-card"),rig=host.querySelector(".rig");
   let torn=false,dealt=0,tallied=false,departed=false;
   await new Promise((resolve,reject)=>{
     skip.onclick=resolve;host.onkeydown=e=>{if(e.key==="Escape"){e.preventDefault();resolve()}};
     function play(now){
       try{
         if(document.hidden){resetClock();frame=requestAnimationFrame(play);return}
         // A suspended preview must paint each stage when it returns to the foreground.
         if(previous!==null)elapsed+=Math.min(100,now-previous);
         else if(!elapsed&&!reduced)physical("spin",enabled);
         previous=now;
         if(!torn&&elapsed>=(reduced?430:1040)){
           torn=true;host.classList.add("torn");
           physical("rip",enabled);emit(rig,best,"rip");
         }
         if(dealt<amount&&elapsed>=dealStart+dealt*step){
           host.classList.add("dealing");
           const card=cards[dealt++];card.classList.add("dealt");
           physical("slide",enabled);
         }
         if(!tallied&&elapsed>=lastCardAt+(reduced?100:500)){
           tallied=true;host.classList.add("show-tally");
         }
         if(!departed&&elapsed>=duration-230){
           departed=true;host.classList.add("depart");
         }
         if(elapsed>=duration)resolve();else frame=requestAnimationFrame(play);
       }catch(error){reject(error)}
     }
     frame=requestAnimationFrame(play);
   });
 }finally{cancelAnimationFrame(frame);document.removeEventListener("visibilitychange",resetClock);shell.inert=false;origin.style.visibility=originVisibility;host.remove()}
}
function reveal(node,tier,enabled,pack=true){
 if(!node)return Promise.resolve();
 const reduced=slowMotion(pack),card=node.querySelector(".turn-card");
 node.classList.toggle("quiet-flip",reduced);
 card.classList.add("opening-track");
 const speed=reduced?180:[600,730,870,1040,1220][tier];
 node.style.setProperty("--flip-ms",speed+"ms");node.classList.add("turning");node.dataset.grade=sigils[tier];
 setTimeout(()=>{if(!node.isConnected)return;callout(tier,enabled);if(!reduced)emit(node,tier,"reveal")},speed*.48);
 return sleep(speed).then(()=>{node.classList.remove("turning","quiet-flip");card.classList.remove("opening-track")});
}
async function release(node,enabled,last){
 if(!node)return;physical("file",enabled);if(slowMotion()){await sleep(75);return}
 const frames=last?[{transform:"translate(0,0) scale(1)",opacity:1},{transform:"translate(0,35px) scale(.82) rotate(5deg)",opacity:0}]:[{transform:"translate(0,0) rotate(0)",opacity:1},{transform:"translate(33%,-4%) rotate(10deg)",opacity:.98,offset:.6},{transform:"translate(85%,-9%) rotate(19deg)",opacity:0}];
 const anim=node.animate(frames,{duration:last?300:370,easing:"cubic-bezier(.52,.06,.7,1)",fill:"both"});await anim.finished.catch(()=>{});
}
window.DinoShow=Object.freeze({back,cardBack,prime,hush,rustle,open,reveal,release,callout});
})();
