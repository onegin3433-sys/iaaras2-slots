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
async function ensureUser(env,u){const id=String(u.id),t=now();let rewardSpins=0;const before=await env.DB.prepare("SELECT welcome_spins_granted FROM users WHERE telegram_id=?").bind(id).first();const inserted=await env.DB.prepare("INSERT OR IGNORE INTO users(telegram_id,username,first_name,coins,created_at,updated_at,spins,points,welcome_spins_granted) VALUES(?,?,?,0,?,?,30,0,1)").bind(id,u.username||"",u.first_name||"Игрок",t,t).run();if(!before&&inserted.meta?.changes)rewardSpins=30;else if(before&&before.welcome_spins_granted===0){const grant=await env.DB.prepare("UPDATE users SET spins=spins+30,welcome_spins_granted=1 WHERE telegram_id=? AND welcome_spins_granted=0").bind(id).run();if(grant.meta?.changes)rewardSpins=30;}await env.DB.prepare("UPDATE users SET username=?,first_name=?,photo_url=COALESCE(?,photo_url),updated_at=? WHERE telegram_id=?").bind(u.username||"",u.first_name||"Игрок",u.photo_url||null,t,id).run();return rewardSpins}
async function tg(env,method,body){const r=await fetch("https://api.telegram.org/bot"+env.BOT_TOKEN+"/"+method,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});const d=await r.json();if(!d.ok)throw new Error(d.description||"Telegram API error");return d.result}
async function webhook(req,env){if(!env.WEBHOOK_SECRET||req.headers.get("X-Telegram-Bot-Api-Secret-Token")!==env.WEBHOOK_SECRET)return new Response("Forbidden",{status:403});const u=await req.json();if(u.pre_checkout_query){await tg(env,"answerPreCheckoutQuery",{pre_checkout_query_id:u.pre_checkout_query.id,ok:true});return json({ok:true})}const p=u.message?.successful_payment;if(p){const [kind,userId,code]=String(p.invoice_payload||"").split(":");const product=PRODUCTS[code];if(kind!=="coins"||!product||String(u.message.from.id)!==userId||p.currency!=="XTR"||p.total_amount!==product.stars)return json({ok:false},400);const charge=p.telegram_payment_charge_id;await env.DB.batch([env.DB.prepare("INSERT OR IGNORE INTO payments(telegram_payment_charge_id,telegram_id,product_code,stars,coins,created_at) VALUES(?,?,?,?,?,?)").bind(charge,userId,code,product.stars,product.coins,now()),env.DB.prepare("UPDATE users SET coins=coins+?,updated_at=? WHERE telegram_id=? AND changes()=1").bind(product.coins,now(),userId)]);}return json({ok:true})}
async function route(req,env){const url=new URL(req.url),path=url.pathname;if(path==="/telegram/webhook"&&req.method==="POST")return webhook(req,env);if(path==="/api/health")return json({ok:true,app:"IAARAS2 SLOTS"});if(path.startsWith("/api/")){const u=await auth(req,env);if(!u)return json({error:"Unauthorized"},401);const rewardSpins=await ensureUser(env,u);const id=String(u.id);
if(path==="/api/me"&&req.method==="GET"){const r=await env.DB.prepare("SELECT spins,points FROM users WHERE telegram_id=?").bind(id).first();return json({spins:r.spins,points:r.points,rewardSpins})}
if(path==="/api/top"&&req.method==="GET"){const r=await env.DB.prepare("SELECT first_name,photo_url,points FROM users ORDER BY points DESC,created_at ASC LIMIT 50").all();return json({players:(r.results||[]).map((p,i)=>({rank:i+1,name:p.first_name||"Игрок",photoUrl:p.photo_url||"",points:p.points}))})}
if(path==="/api/bonus"&&req.method==="GET"){const r=await env.DB.prepare("SELECT spins,last_bonus_date,bonus_streak FROM users WHERE telegram_id=?").bind(id).first();const today=new Date().toISOString().slice(0,10),yesterday=new Date(Date.now()-86400000).toISOString().slice(0,10);const claimed=r.last_bonus_date===today;const nextDay=!r.last_bonus_date||r.last_bonus_date!==yesterday?1:Math.min(10,(r.bonus_streak||0)+1);return json({spins:r.spins,claimed,streak:r.bonus_streak||0,nextDay,bonusSpins:20+5*(nextDay-1),today})}
if(path==="/api/bonus/claim"&&req.method==="POST"){const r=await env.DB.prepare("SELECT last_bonus_date,bonus_streak FROM users WHERE telegram_id=?").bind(id).first();const today=new Date().toISOString().slice(0,10),yesterday=new Date(Date.now()-86400000).toISOString().slice(0,10);if(r.last_bonus_date===today)return json({error:"Ежедневный бонус уже получен"},409);const streak=r.last_bonus_date===yesterday?Math.min(10,(r.bonus_streak||0)+1):1,amount=20+5*(streak-1),oldDate=r.last_bonus_date||"";const upd=await env.DB.prepare("UPDATE users SET spins=spins+?,last_bonus_date=?,bonus_streak=?,updated_at=? WHERE telegram_id=? AND COALESCE(last_bonus_date,'')=?").bind(amount,today,streak,now(),id,oldDate).run();if(!upd.meta?.changes)return json({error:"Бонус уже получен. Обнови экран."},409);const after=await env.DB.prepare("SELECT spins,points FROM users WHERE telegram_id=?").bind(id).first();return json({claimed:true,amount,streak,spins:after.spins,points:after.points})}
if(path==="/api/spin"&&req.method==="POST"){
 const b=await req.json(),rid=String(b.requestId||"");
 if(!/^[\w-]{12,80}$/.test(rid))return json({error:"Некорректный запрос спина"},400);
 const grid=Array.from({length:3},()=>Array.from({length:3},randomSymbol)),winningLines=[];
 let payout=0;const lineValue=2;
 for(const line of PAYLINES){const values=line.cells.map(([row,col])=>grid[row][col]),regular=values.filter(symbol=>symbol!==WILD_SYMBOL),target=regular.length?regular[0]:"7️⃣";if(regular.every(symbol=>symbol===target)){const linePayout=lineValue*MULTIPLIERS[target];payout+=linePayout;winningLines.push({id:line.id,symbol:target,wildCount:3-regular.length,payout:linePayout})}}
 const savedPayload=JSON.stringify({grid,winningLines});
 await env.DB.batch([
  env.DB.prepare("INSERT OR IGNORE INTO spins(id,telegram_id,bet,symbols,payout,created_at) SELECT ?,?,0,?,?,? WHERE EXISTS(SELECT 1 FROM users WHERE telegram_id=? AND spins>=1)").bind(rid,id,savedPayload,payout,now(),id),
  env.DB.prepare("UPDATE users SET spins=spins-1,points=points+?,updated_at=? WHERE telegram_id=? AND changes()=1").bind(payout,now(),id)
 ]);
 const saved=await env.DB.prepare("SELECT symbols,payout FROM spins WHERE id=? AND telegram_id=?").bind(rid,id).first();if(!saved)return json({error:"Недостаточно спинов"},400);
 let result;try{result=JSON.parse(saved.symbols)}catch{result=null}if(!result||Array.isArray(result))return json({error:"Этот запрос спина уже использован. Повтори попытку."},409);
 const after=await env.DB.prepare("SELECT spins,points FROM users WHERE telegram_id=?").bind(id).first();return json({grid:result.grid,winningLines:result.winningLines,payout:saved.payout,spins:after.spins,points:after.points});
}
return json({error:"Not found"},404)}if(env.ASSETS)return env.ASSETS.fetch(req);return new Response("Not found",{status:404})}
export default {fetch(req,env){return route(req,env).catch(e=>{console.error(e);return json({error:"Внутренняя ошибка сервера"},500)})}};
