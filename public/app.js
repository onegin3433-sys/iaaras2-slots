(() => {
"use strict";
const tg=window.Telegram?.WebApp;
tg?.ready();
tg?.expand();
const $=id=>document.getElementById(id);
const symbols=["🍒","🍋","🍇","🍀","🔔","⭐","💎","7️⃣"];
let balance=0,bet=10,busy=false;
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
 for(const line of lines||[]){
  const el=document.querySelector('.payline[data-line="'+line.id+'"]');
  el?.classList.add("won");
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
 try{
  const data=await api("/api/spin",{bet,requestId:crypto.randomUUID()});
  if(!Array.isArray(data.grid)||data.grid.length!==3||data.grid.some(row=>!Array.isArray(row)||row.length!==3))throw new Error("Некорректный ответ барабанов");
  for(let col=0;col<3;col++){
   await stopReel(strips[col],data.grid.map(row=>row[col]));
   if(col<2)await wait(350);
  }
  showWinningLines(data.winningLines);
  balance=data.coins;
  if(data.winningLines?.length){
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
init();
})();
