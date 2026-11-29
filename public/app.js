(() => {
"use strict";
const tg=window.Telegram?.WebApp;
tg?.ready();
tg?.expand();
const $=id=>document.getElementById(id);
const symbols=["🍒","🍋","🍇","🍀","🔔","🃏","💎","7️⃣"];
let balance=0,bet=10,busy=false;
let soundEnabled=false,audioContext=null,spinSoundTimer=null;
function audio(){
 const Ctx=window.AudioContext||window.webkitAudioContext;
 if(!Ctx)return null;
 if(!audioContext)audioContext=new Ctx();
 if(audioContext.state==="suspended")audioContext.resume();
 return audioContext;
}
function tone(freq,duration=.09,type="sine",volume=.045,delay=0){
 if(!soundEnabled)return;
 const ctx=audio();if(!ctx)return;
 const osc=ctx.createOscillator(),gain=ctx.createGain(),start=ctx.currentTime+delay;
 osc.type=type;osc.frequency.setValueAtTime(freq,start);
 gain.gain.setValueAtTime(.0001,start);
 gain.gain.exponentialRampToValueAtTime(volume,start+.012);
 gain.gain.exponentialRampToValueAtTime(.0001,start+duration);
 osc.connect(gain);gain.connect(ctx.destination);
 osc.start(start);osc.stop(start+duration+.02);
}
function startSpinSound(){
 stopSpinSound();
 let n=0;
 spinSoundTimer=setInterval(()=>{tone(210+(n++%5)*24,.045,"square",.012);},115);
}
function stopSpinSound(){if(spinSoundTimer){clearInterval(spinSoundTimer);spinSoundTimer=null;}}
function stopClickSound(){tone(520,.11,"triangle",.045);tone(780,.13,"sine",.035,.07);}
function winSound(){[523,659,784,1047].forEach((f,i)=>tone(f,.24,"triangle",.065,i*.12));}
function loseSound(){[330,247].forEach((f,i)=>tone(f,.2,"sine",.035,i*.13));}

const fmt=n=>new Intl.NumberFormat("ru-RU").format(n);
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
function toast(message){
 const el=$("toast");
 if(!el)return;
 el.textContent=message;
 el.classList.add("show");
 setTimeout(()=>el.classList.remove("show"),2600);
}
function render(){
 $("balance").textContent=fmt(balance);
 $("bet").textContent=fmt(bet);
 $("bet-minus").disabled=busy||bet<=10;
 $("bet-plus").disabled=busy||bet>=1000;
 $("spin").disabled=busy;
}
async function api(path,body){
 const response=await fetch(path,{
  method:body?"POST":"GET",
  headers:{"Content-Type":"application/json","X-Telegram-Init-Data":tg?.initData||""},
  body:body?JSON.stringify(body):undefined
 });
 const data=await response.json().catch(()=>({error:"Ошибка сервера"}));
 if(!response.ok)throw new Error(data.error||"Не удалось выполнить запрос");
 return data;
}
async function init(){
 $("player-name").textContent=tg?.initDataUnsafe?.user?.first_name||"ИГРОК";
 try{
  const data=await api("/api/me");
  balance=data.coins;
  render();
 }catch(error){
  $("balance").textContent="—";
  toast("Открой игру через Telegram");
 }
}
function randomSymbol(){return symbols[Math.floor(Math.random()*symbols.length)];}
function cellsHTML(items){
 return items.map(symbol=>'<span class="reel-cell">'+symbol+'</span>').join("");
}
function setIdleReel(strip){
 strip.classList.remove("spinning","stopping");
 strip.style.animation="none";
 strip.style.transition="none";
 strip.style.transform="translateY(0)";
 strip.innerHTML=cellsHTML([randomSymbol(),randomSymbol(),randomSymbol()]);
}
function startReels(){
 const strips=[];
 for(let i=0;i<3;i++){
  const strip=$("reel-"+i);
  const sequence=Array.from({length:12},randomSymbol);
  strip.innerHTML=cellsHTML(sequence.concat(sequence));
  strip.style.animation="";
  strip.style.transition="none";
  strip.style.transform="translateY(0)";
  strip.classList.remove("stopping","spinning");
  void strip.offsetHeight;
  strip.classList.add("spinning");
  strips.push(strip);
 }
 return strips;
}
async function stopReel(strip,column){
 strip.classList.remove("spinning");
 strip.style.animation="";
 const sequence=Array.from({length:16},randomSymbol);
 strip.innerHTML=cellsHTML(sequence.concat(column));
 strip.style.transition="none";
 strip.style.transform="translateY(0)";
 void strip.offsetHeight;
 const cellHeight=strip.parentElement.clientHeight/3;
 const duration=1150;
 strip.classList.add("stopping");
 strip.style.transition="transform "+duration+"ms cubic-bezier(.12,.72,.12,1)";
 strip.style.transform="translate3d(0,"+(-16*cellHeight)+"px,0)";
 await wait(duration+80);
}
function showWinningLines(lines){
 document.querySelectorAll(".payline").forEach(line=>line.classList.remove("won"));
 document.querySelectorAll(".reel-cell.winning-cell").forEach(cell=>cell.classList.remove("winning-cell"));
 const paylines=[
  [[0,0],[0,1],[0,2]],
  [[1,0],[1,1],[1,2]],
  [[2,0],[2,1],[2,2]],
  [[0,0],[1,1],[2,2]],
  [[2,0],[1,1],[0,2]]
 ];
 for(const line of lines||[]){
  const cells=paylines[line.id];
  if(!cells)continue;
  for(const [row,col] of cells){
   const strip=$("reel-"+col);
   strip?.children[16+row]?.classList.add("winning-cell");
  }
 }
}
$("bet-minus").addEventListener("click",()=>{if(!busy){bet=Math.max(10,bet-10);render();}});
$("bet-plus").addEventListener("click",()=>{if(!busy){bet=Math.min(1000,bet+10);render();}});
$("spin").addEventListener("click",async()=>{
 if(busy)return;
 if(!tg?.initData){toast("Открой игру через Telegram");return;}
 if(balance<bet){toast("Недостаточно монет");return;}
 busy=true;
 render();
 showWinningLines([]);
 $("result").textContent="БАРАБАНЫ ВРАЩАЮТСЯ…";
 const strips=startReels();
 if(soundEnabled){audio();startSpinSound();}
 try{
  const data=await api("/api/spin",{bet,requestId:crypto.randomUUID()});
  if(!Array.isArray(data.grid)||data.grid.length!==3||data.grid.some(row=>!Array.isArray(row)||row.length!==3))throw new Error("Некорректный ответ барабанов");
  for(let col=0;col<3;col++){
   await stopReel(strips[col],data.grid.map(row=>row[col]));
   if(soundEnabled)stopClickSound();
   if(col<2)await wait(350);
  }
  stopSpinSound();
  showWinningLines(data.winningLines);
  balance=data.coins;
  if(data.winningLines?.length){
   if(soundEnabled)winSound();
   const labels=data.winningLines.map(line=>["ВЕРХНЯЯ","СРЕДНЯЯ","НИЖНЯЯ","ДИАГОНАЛЬ ↘","ДИАГОНАЛЬ ↗"][line.id]).join(", ");
   $("result").textContent="ПОБЕДА! +"+fmt(data.payout)+" · "+labels;
  }else{
   $("result").textContent="В СЛЕДУЮЩИЙ РАЗ ПОВЕЗЁТ!";
  }
 }catch(error){
  strips.forEach(setIdleReel);
  showWinningLines([]);
  toast(error.message||"Не удалось прокрутить барабаны");
  $("result").textContent="ПОПРОБУЙ ЕЩЁ РАЗ";
 }finally{
  busy=false;
  render();
 }
});
function escapeHTML(value){return String(value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));}
async function openTop(){
 $("top-modal").classList.remove("hidden");
 const list=$("top-list");
 list.innerHTML='<div class="top-loading">ЗАГРУЗКА РЕЙТИНГА…</div>';
 try{
  const data=await api("/api/top");
  if(!data.players?.length){list.innerHTML='<div class="top-empty">ПОКА НЕТ ИГРОКОВ В РЕЙТИНГЕ</div>';return;}
  list.innerHTML=data.players.map(p=>'<div class="top-row"><span class="top-rank">'+(p.rank<=3?["🥇","🥈","🥉"][p.rank-1]:p.rank)+'</span><span class="top-player"><b>'+escapeHTML(p.name)+'</b>'+(p.username?'<small>@'+escapeHTML(p.username)+'</small>':'')+'</span><strong>'+fmt(p.coins)+' ✦</strong></div>').join("");
 }catch(error){list.innerHTML='<div class="top-empty">'+escapeHTML(error.message||"Не удалось загрузить рейтинг")+'</div>';}
}
$("nav-top").addEventListener("click",openTop);
$("top-modal").addEventListener("click",event=>{if(event.target===$("top-modal"))$("top-modal").classList.add("hidden");});
document.querySelectorAll("[data-close-top]").forEach(button=>button.addEventListener("click",()=>$("top-modal").classList.add("hidden")));
function openShop(){$("shop-modal").classList.remove("hidden");}
$("shop-open").addEventListener("click",openShop);
$("nav-shop").addEventListener("click",openShop);
document.querySelectorAll("[data-close]").forEach(button=>button.addEventListener("click",()=>$("shop-modal").classList.add("hidden")));
$("shop-modal").addEventListener("click",event=>{if(event.target===$("shop-modal"))$("shop-modal").classList.add("hidden");});
document.querySelectorAll("[data-pack]").forEach(button=>button.addEventListener("click",async()=>{
 try{
  const data=await api("/api/invoice",{product:button.dataset.pack});
  if(data.invoiceLink)tg.openInvoice(data.invoiceLink,status=>{if(status==="paid")init();else if(status==="failed")toast("Платёж не прошёл");});
 }catch(error){toast(error.message);}
}));
$("nav-bonus").addEventListener("click",()=>toast("Бонусы появятся в следующем обновлении"));
$("nav-profile").addEventListener("click",()=>toast("Профиль появится в следующем обновлении"));
const soundButton=$("sound-toggle");
soundButton.textContent="🔇 ЗВУК ВЫКЛ";
soundButton.classList.add("muted");
soundButton.addEventListener("click",()=>{
 soundEnabled=!soundEnabled;
 if(soundEnabled){
  const ctx=audio();
  if(ctx){tone(660,.16,"sine",.07);soundButton.textContent="🔊 ЗВУК ВКЛ";soundButton.classList.remove("muted");}
  else{soundEnabled=false;soundButton.textContent="🔇 ЗВУК ВЫКЛ";soundButton.classList.add("muted");}
 }else{
  stopSpinSound();
  soundButton.textContent="🔇 ЗВУК ВЫКЛ";
  soundButton.classList.add("muted");
 }
});
init();
})();
