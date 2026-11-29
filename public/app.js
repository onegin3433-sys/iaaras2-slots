(() => {
const tg=window.Telegram?.WebApp;tg?.ready();tg?.expand();
const $=id=>document.getElementById(id),symbols=["🍒","🍋","🍇","🍀","🔔","⭐","💎","7️⃣"];
let balance=0,bet=10,busy=false;
const fmt=n=>new Intl.NumberFormat("ru-RU").format(n);
function toast(m){const el=$("toast");el.textContent=m;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2600)}
function render(){$("balance").textContent=fmt(balance);$("bet").textContent=fmt(bet);$("bet-minus").disabled=busy||bet<=10;$("bet-plus").disabled=busy||bet>=1000}
async function api(path,body){const r=await fetch(path,{method:body?"POST":"GET",headers:{"Content-Type":"application/json","X-Telegram-Init-Data":tg?.initData||""},body:body?JSON.stringify(body):undefined});const d=await r.json().catch(()=>({error:"Ошибка сервера"}));if(!r.ok)throw new Error(d.error||"Не удалось выполнить запрос");return d}
async function init(){$("player-name").textContent=tg?.initDataUnsafe?.user?.first_name||"ИГРОК";try{const d=await api("/api/me");balance=d.coins;render()}catch(e){$("balance").textContent="—";toast("Открой игру через Telegram")}}
function randomSymbol(){return symbols[Math.floor(Math.random()*symbols.length)]}
function makeStrip(el,finalSymbol){
 const top=randomSymbol(),bottom=randomSymbol();
 const items=Array.from({length:14},randomSymbol).concat([top,finalSymbol,bottom]);
 el.innerHTML=items.map(s=>'<span class="reel-cell">'+s+'</span>').join("");
 el.classList.remove("spinning","stopping");
 el.style.transition="none";el.style.transform="translateY(0)";
 void el.offsetHeight;
 return {strip:el,offset:14};
}
function startReels(){
 const strips=[];
 for(let i=0;i<3;i++){
  const strip=$("reel-"+i);strip.innerHTML=Array.from({length:24},randomSymbol).map(s=>'<span class="reel-cell">'+s+'</span>').join("");
  strip.style.transition="none";strip.style.transform="translateY(0)";
  strip.classList.remove("stopping");void strip.offsetHeight;strip.classList.add("spinning");
  strips.push(strip);
 }
 return strips;
}
function stopReel(strip,symbol,index){
 const data=makeStrip(strip,symbol);
 strip.style.transform="translateY(0)";
 void strip.offsetHeight;
 strip.classList.add("stopping");
 strip.style.transition="transform "+(1.35+index*.12)+"s cubic-bezier(.12,.72,.12,1)";
 strip.style.transform="translateY(calc(var(--cell-height) * -14))";
}
$("bet-minus").onclick=()=>{bet=Math.max(10,bet-10);render()};$("bet-plus").onclick=()=>{bet=Math.min(1000,bet+10);render()};
$("spin").onclick=async()=>{
 if(busy)return;if(!tg?.initData){toast("Открой игру через Telegram");return}if(balance<bet){toast("Недостаточно монет");return}
 busy=true;$("spin").disabled=true;$("result").textContent="БАРАБАНЫ ВРАЩАЮТСЯ…";
 const strips=startReels();
 try{
  const d=await api("/api/spin",{bet,requestId:crypto.randomUUID()});
  d.symbols.forEach((s,i)=>setTimeout(()=>stopReel(strips[i],s,i),i*650));
  await new Promise(resolve=>setTimeout(resolve,3000));
  balance=d.coins;$("result").textContent=d.payout>0?"ПОБЕДА! +"+fmt(d.payout)+" МОНЕТ":"В СЛЕДУЮЩИЙ РАЗ ПОВЕЗЁТ!";
 }catch(e){
  strips.forEach(s=>{s.classList.remove("spinning","stopping");s.style.animation="none"});
  toast(e.message);$("result").textContent="ПОПРОБУЙ ЕЩЁ РАЗ";
 }finally{busy=false;$("spin").disabled=false;render()}
};
function shop(){$("shop-modal").classList.remove("hidden")} $("shop-open").onclick=shop;$("nav-shop").onclick=shop;document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>$("shop-modal").classList.add("hidden"));$("shop-modal").onclick=e=>{if(e.target===$("shop-modal"))$("shop-modal").classList.add("hidden")};
document.querySelectorAll("[data-pack]").forEach(b=>b.onclick=async()=>{try{const d=await api("/api/invoice",{product:b.dataset.pack});if(d.invoiceLink)tg.openInvoice(d.invoiceLink,s=>{if(s==="paid")init();else if(s==="failed")toast("Платёж не прошёл")})}catch(e){toast(e.message)}});
$("nav-bonus").onclick=()=>toast("Бонусы появятся в следующем обновлении");$("nav-profile").onclick=()=>toast("Профиль появится в следующем обновлении");init();
})();