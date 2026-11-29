const SYMBOLS=["🍒","🍋","🍇","🍀","🔔","🃏","💎","7️⃣"];
const PAYLINES=[
 {id:0,cells:[[0,0],[0,1],[0,2]]},
 {id:1,cells:[[1,0],[1,1],[1,2]]},
 {id:2,cells:[[2,0],[2,1],[2,2]]},
 {id:3,cells:[[0,0],[1,1],[2,2]]},
 {id:4,cells:[[2,0],[1,1],[0,2]]}
];
// Multipliers are calibrated for the current symbol weights and Joker substitution.
// Theoretical RTP is approximately 91.49% (each line receives one fifth of the total bet).
const MULTIPLIERS={"🍒":4,"🍋":4,"🍇":4,"🍀":5,"🔔":5,"💎":18,"7️⃣":45};
const WILD_SYMBOL="🃏";
const PRODUCTS={coins_1000:{stars:50,coins:1000,title:"1 000 игровых монет"},coins_5500:{stars:200,coins:5500,title:"5 500 игровых монет"},coins_15000:{stars:500,coins:15000,title:"15 000 игровых монет"}};
const json=(d,s=200)=>new Response(JSON.stringify(d),{status:s,headers:{"Content-Type":"application/json","Cache-Control":"no-store"}});
const now=()=>Math.floor(Date.now()/1000);
const SYMBOL_WEIGHTS=[15,14,14,13,13,12,10,9];
function randomSymbol(){let n=crypto.getRandomValues(new Uint32Array(1))[0]/0x100000000*100;for(let i=0;i<SYMBOLS.length;i++){n-=SYMBOL_WEIGHTS[i];if(n<0)return SYMBOLS[i]}return SYMBOLS[0]}
async function hmac(key,data){const k=await crypto.subtle.importKey("raw",new TextEncoder().encode(key),{name:"HMAC",hash:"SHA-256"},false,["sign"]);return new Uint8Array(await crypto.subtle.sign("HMAC",k,new TextEncoder().encode(data)))}
const hex=b=>Array.from(b,x=>x.toString(16).padStart(2,"0")).join("");
async function verifyInitData(raw,token){if(!raw||!token)return null;const p=new URLSearchParams(raw),hash=p.get("hash");if(!hash)return null;p.delete("hash");const date=Number(p.get("auth_date"));if(!date||now()-date>86400||date>now()+60)return null;const check=[...p.entries()].sort(([a],[b])=>a.localeCompare(b)).map(([k,v])=>k+"="+v).join("\n");const secret=await hmac("WebAppData",token);const key=await crypto.subtle.importKey("raw",secret,{name:"HMAC",hash:"SHA-256"},false,["sign"]);const expected=hex(new Uint8Array(await crypto.subtle.sign("HMAC",key,new TextEncoder().encode(check))));if(expected!==hash)return null;try{return JSON.parse(p.get("user")||"null")}catch{return null}}
async function auth(req,env){const u=await verifyInitData(req.headers.get("X-Telegram-Init-Data"),env.BOT_TOKEN);return u?.id?u:null}
async function ensureUser(env,u){await env.DB.prepare("INSERT OR IGNORE INTO users(telegram_id,username,first_name,coins,created_at,updated_at) VALUES(?,?,?,1000,?,?)").bind(String(u.id),u.username||"",u.first_name||"Игрок",now(),now()).run();await env.DB.prepare("UPDATE users SET username=?,first_name=?,updated_at=? WHERE telegram_id=?").bind(u.username||"",u.first_name||"Игрок",now(),String(u.id)).run()}
async function tg(env,method,body){const r=await fetch("https://api.telegram.org/bot"+env.BOT_TOKEN+"/"+method,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});const d=await r.json();if(!d.ok)throw new Error(d.description||"Telegram API error");return d.result}
async function webhook(req,env){if(!env.WEBHOOK_SECRET||req.headers.get("X-Telegram-Bot-Api-Secret-Token")!==env.WEBHOOK_SECRET)return new Response("Forbidden",{status:403});const u=await req.json();if(u.pre_checkout_query){await tg(env,"answerPreCheckoutQuery",{pre_checkout_query_id:u.pre_checkout_query.id,ok:true});return json({ok:true})}const p=u.message?.successful_payment;if(p){const [kind,userId,code]=String(p.invoice_payload||"").split(":");const product=PRODUCTS[code];if(kind!=="coins"||!product||String(u.message.from.id)!==userId||p.currency!=="XTR"||p.total_amount!==product.stars)return json({ok:false},400);const charge=p.telegram_payment_charge_id;await env.DB.batch([env.DB.prepare("INSERT OR IGNORE INTO payments(telegram_payment_charge_id,telegram_id,product_code,stars,coins,created_at) VALUES(?,?,?,?,?,?)").bind(charge,userId,code,product.stars,product.coins,now()),env.DB.prepare("UPDATE users SET coins=coins+?,updated_at=? WHERE telegram_id=? AND changes()=1").bind(product.coins,now(),userId)]);}return json({ok:true})}
async function route(req,env){const url=new URL(req.url),path=url.pathname;if(path==="/telegram/webhook"&&req.method==="POST")return webhook(req,env);if(path==="/api/health")return json({ok:true,app:"IAARAS2 SLOTS"});if(path.startsWith("/api/")){const u=await auth(req,env);if(!u)return json({error:"Unauthorized"},401);await ensureUser(env,u);const id=String(u.id);
if(path==="/api/me"&&req.method==="GET"){const r=await env.DB.prepare("SELECT coins,vip_until FROM users WHERE telegram_id=?").bind(id).first();return json({coins:r.coins,vipUntil:r.vip_until})}
if(path==="/api/top"&&req.method==="GET"){const r=await env.DB.prepare("SELECT first_name,username,coins FROM users ORDER BY coins DESC,created_at ASC LIMIT 50").all();return json({players:(r.results||[]).map((p,i)=>({rank:i+1,name:p.first_name||p.username||"Игрок",username:p.username||"",coins:p.coins}))})}
if(path==="/api/spin"&&req.method==="POST"){
 const b=await req.json(),bet=Number(b.bet),rid=String(b.requestId||"");
 if(!Number.isInteger(bet)||bet<10||bet>1000||bet%10||!/^[\w-]{12,80}$/.test(rid))return json({error:"Некорректная ставка"},400);
 let cherryBoostUsed=false;
 if(b.cherryBoost===true){
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS cherry_boosts (telegram_id TEXT PRIMARY KEY, used_at INTEGER NOT NULL)").run();
  await env.DB.prepare("INSERT OR IGNORE INTO cherry_boosts(telegram_id,used_at) VALUES(?,?)").bind(id,now()).run();
  const marker=await env.DB.prepare("SELECT changes() AS inserted").first();
  cherryBoostUsed=Number(marker?.inserted)===1;
 }
 const grid=Array.from({length:3},()=>Array.from({length:3},randomSymbol));
 if(cherryBoostUsed)grid[1]=["🍒","🍒","🍒"];
 const lineBet=bet/5;
 const winningLines=[];
 let payout=0;
 for(const line of PAYLINES){
  const values=line.cells.map(([row,col])=>grid[row][col]);
  const regular=values.filter(symbol=>symbol!==WILD_SYMBOL);
  const target=regular.length?regular[0]:"7️⃣";
  if(regular.every(symbol=>symbol===target)){
   const linePayout=lineBet*MULTIPLIERS[target];
   payout+=linePayout;
   winningLines.push({id:line.id,symbol:target,wildCount:3-regular.length,payout:linePayout});
  }
 }
 const savedPayload=JSON.stringify({grid,winningLines});
 await env.DB.batch([
  env.DB.prepare("INSERT OR IGNORE INTO spins(id,telegram_id,bet,symbols,payout,created_at) SELECT ?,?,?,?,?,? WHERE EXISTS(SELECT 1 FROM users WHERE telegram_id=? AND coins>=?)").bind(rid,id,bet,savedPayload,payout,now(),id,bet),
  env.DB.prepare("UPDATE users SET coins=coins-?+?,updated_at=? WHERE telegram_id=? AND changes()=1").bind(bet,payout,now(),id)
 ]);
 const saved=await env.DB.prepare("SELECT symbols,payout,bet FROM spins WHERE id=? AND telegram_id=?").bind(rid,id).first();
 if(!saved)return json({error:"Недостаточно монет"},400);
 const after=await env.DB.prepare("SELECT coins FROM users WHERE telegram_id=?").bind(id).first();
 let previous;try{previous=JSON.parse(saved.symbols)}catch{previous=null}
 if(Array.isArray(previous))return json({error:"Этот запрос спина уже использован. Повтори попытку."},409);
 return json({grid:previous.grid,winningLines:previous.winningLines,payout:saved.payout,coins:after.coins});
}
if(path==="/api/invoice"&&req.method==="POST"){const b=await req.json(),product=PRODUCTS[b.product];if(!product)return json({error:"Неизвестный набор"},400);const invoiceLink=await tg(env,"createInvoiceLink",{title:product.title,description:"Виртуальные монеты для IAARAS2 SLOTS. Без денежного вывода.",payload:"coins:"+id+":"+b.product,provider_token:"",currency:"XTR",prices:[{label:product.title,amount:product.stars}]});return json({invoiceLink})}return json({error:"Not found"},404)}if(env.ASSETS)return env.ASSETS.fetch(req);return new Response("Not found",{status:404})}
export default {fetch(req,env){return route(req,env).catch(e=>{console.error(e);return json({error:"Внутренняя ошибка сервера"},500)})}};
