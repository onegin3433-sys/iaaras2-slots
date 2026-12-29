import { b2ListPrefix } from "./b2.js";
async function signWheelPhoto(secret,userId,photoId,expires){
 const payload=userId+":"+photoId+":"+expires;
 const key=await crypto.subtle.importKey("raw",new TextEncoder().encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
 const sig=new Uint8Array(await crypto.subtle.sign("HMAC",key,new TextEncoder().encode(payload)));
 return userId+"."+expires+"."+Array.from(sig,x=>x.toString(16).padStart(2,"0")).join("");
}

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
const PRODUCTS={spins_100:{stars:50,spins:100,title:"100 спинов"},spins_200:{stars:95,spins:200,title:"200 спинов"},spins_300:{stars:135,spins:300,title:"300 спинов"},spins_400:{stars:170,spins:400,title:"400 спинов"},spins_500:{stars:200,spins:500,title:"500 спинов"},vip:{stars:1000,vip:true,title:"VIP навсегда"}};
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
async function webhook(req,env){if(!env.WEBHOOK_SECRET||req.headers.get("X-Telegram-Bot-Api-Secret-Token")!==env.WEBHOOK_SECRET)return new Response("Forbidden",{status:403});const u=await req.json();if(u.pre_checkout_query){const q=u.pre_checkout_query,[kind,userId,code]=String(q.invoice_payload||"").split(":");const product=PRODUCTS[code],valid=kind==="store"&&product&&String(q.from.id)===userId&&q.currency==="XTR"&&q.total_amount===product.stars;await tg(env,"answerPreCheckoutQuery",{pre_checkout_query_id:q.id,ok:!!valid,...(valid?{}:{error_message:"Платёж не прошёл проверку. Попробуй ещё раз."})});return json({ok:true})}const message=u.message;const commandText=String(message?.text||"").trim();if(message?.chat?.type==="private"&&message?.from?.id&&/^\/myid(?:@\w+)?$/i.test(commandText)){await tg(env,"sendMessage",{chat_id:message.chat.id,text:"Твой Telegram ID: "+String(message.from.id)});return json({ok:true})}const adminStatsCommand=/^\/adminstats(?:@\w+)?$/i.test(commandText);if(adminStatsCommand){if(message?.chat?.type!=="private")return json({ok:true});const adminId=String(env.ADMIN_TELEGRAM_ID||"");if(!adminId||String(message.from?.id)!==adminId){await tg(env,"sendMessage",{chat_id:message.chat.id,text:"⛔ Команда недоступна."});return json({ok:true})}const [players,activity,games,payments]=await Promise.all([env.DB.prepare("SELECT COUNT(*) AS total,COALESCE(SUM(spins),0) AS spins,COALESCE(SUM(points),0) AS points,SUM(CASE WHEN vip_active=1 THEN 1 ELSE 0 END) AS vip FROM users").first(),env.DB.prepare("SELECT COUNT(*) AS active FROM users WHERE updated_at>=?").bind(now()-604800).first(),env.DB.prepare("SELECT COUNT(*) AS total,COALESCE(SUM(payout),0) AS payout,SUM(CASE WHEN payout>0 THEN 1 ELSE 0 END) AS wins FROM spins").first(),env.DB.prepare("SELECT COUNT(*) AS total,COALESCE(SUM(stars),0) AS stars FROM payments").first()]);const fmt=n=>Number(n||0).toLocaleString("ru-RU");await tg(env,"sendMessage",{chat_id:message.chat.id,text:"📊 IAARAS2 SLOTS — статистика\\n\\n🛡 Администратор: "+String(message.from.id)+"\\n👥 Игроков всего: "+fmt(players.total)+"\\n🟢 Активны за 7 дней: "+fmt(activity.active)+"\\n👑 VIP-игроков: "+fmt(players.vip)+"\\n🎟 Спинов осталось у игроков: "+fmt(players.spins)+"\\n🎰 Всего прокруток: "+fmt(games.total)+"\\n🏆 Выиграно очков: "+fmt(games.payout)+"\\n✨ Очки на балансах: "+fmt(players.points)+"\\n💫 Платежей Stars: "+fmt(payments.total)+"\\n⭐ Получено Stars: "+fmt(payments.stars)});return json({ok:true})}const resetCommand=/^\/resetgame(?:@\w+)?$/i.test(commandText);if(resetCommand){if(message?.chat?.type!=="private")return json({ok:true});const adminId=String(env.ADMIN_TELEGRAM_ID||"");if(!adminId||String(message.from?.id)!==adminId){await tg(env,"sendMessage",{chat_id:message.chat.id,text:"⛔ Команда недоступна."});return json({ok:true})}const t=now();const results=await env.DB.batch([env.DB.prepare("UPDATE users SET coins=0,spins=0,points=0,last_bonus_date=NULL,bonus_streak=0,welcome_spins_granted=0,updated_at=?").bind(t),env.DB.prepare("DELETE FROM spins"),env.DB.prepare("DELETE FROM bonus_tasks")]);const count=results[0]?.meta?.changes||0;await tg(env,"sendMessage",{chat_id:message.chat.id,text:"♻️ Игровой прогресс сброшен. Игроков: "+count+". Монеты, спины, очки, статистика прокруток и выполненные задания обнулены. VIP-статусы и история платежей Stars сохранены."});return json({ok:true,resetPlayers:count})}const addpointsCommand=/^\/addpoints(?:@\w+)?(?:\s|$)/i.test(commandText);if(addpointsCommand){if(message?.chat?.type!=="private")return json({ok:true});const adminId=String(env.ADMIN_TELEGRAM_ID||"");if(!adminId||String(message.from?.id)!==adminId){await tg(env,"sendMessage",{chat_id:message.chat.id,text:"⛔ Команда недоступна."});return json({ok:true})}const args=commandText.match(/^\/addpoints(?:@\w+)?\s+(\d{1,7})$/i);if(!args){await tg(env,"sendMessage",{chat_id:message.chat.id,text:"Использование: /addpoints 10000\nКоманда начисляет IP только администратору."});return json({ok:true})}const amount=Number(args[1]);if(!Number.isSafeInteger(amount)||amount<1||amount>1000000){await tg(env,"sendMessage",{chat_id:message.chat.id,text:"⛔ Укажи количество от 1 до 1 000 000 IP."});return json({ok:true})}await ensureUser(env,message.from);const changed=await env.DB.prepare("UPDATE users SET points=COALESCE(points,0)+?,updated_at=? WHERE telegram_id=?").bind(amount,now(),adminId).run();if(!changed.meta?.changes){await tg(env,"sendMessage",{chat_id:message.chat.id,text:"⛔ Не удалось найти аккаунт администратора."});return json({ok:true})}const account=await env.DB.prepare("SELECT points FROM users WHERE telegram_id=?").bind(adminId).first();await tg(env,"sendMessage",{chat_id:message.chat.id,text:"✅ IAARAS2 Points начислены!\n\n➕ Добавлено: "+amount.toLocaleString("ru-RU")+" IP\n💎 Новый баланс: "+Number(account.points||0).toLocaleString("ru-RU")+" IP"});return json({ok:true,added:amount,balance:account.points})}const vipCommand=commandText.match(/^\/vip(?:@\w+)?\s+@?([A-Za-z0-9_]{5,32})$/i);if(vipCommand){if(message?.chat?.type!=="private")return json({ok:true});const adminId=String(env.ADMIN_TELEGRAM_ID||"");if(!adminId||String(message.from?.id)!==adminId){await tg(env,"sendMessage",{chat_id:message.chat.id,text:"⛔ Команда недоступна."});return json({ok:true})}const username=vipCommand[1].toLowerCase();const target=await env.DB.prepare("SELECT telegram_id,first_name FROM users WHERE LOWER(username)=? LIMIT 1").bind(username).first();if(!target){await tg(env,"sendMessage",{chat_id:message.chat.id,text:"Игрок @"+username+" пока не найден. Пусть он один раз откроет игру, затем повтори команду."});return json({ok:true})}const changed=await env.DB.prepare("UPDATE users SET vip_active=1,updated_at=? WHERE telegram_id=?").bind(now(),target.telegram_id).run();await tg(env,"sendMessage",{chat_id:message.chat.id,text:changed.meta?.changes?"👑 Постоянный VIP успешно выдан игроку @"+username+".":"У игрока @"+username+" уже активирован VIP."});return json({ok:true})}const addSpinsCommand=/^\/addspins(?:@\w+)?(?:\s|$)/i.test(commandText);if(addSpinsCommand){if(message?.chat?.type!=="private")return json({ok:true});const adminId=String(env.ADMIN_TELEGRAM_ID||"");if(!adminId||String(message.from?.id)!==adminId){await tg(env,"sendMessage",{chat_id:message.chat.id,text:"⛔ Команда недоступна."});return json({ok:true})}const args=commandText.match(/^\/addspins(?:@\w+)?\s+(@?[A-Za-z0-9_]{5,32}|\d{5,24})\s+(\d{1,7})$/i);if(!args){await tg(env,"sendMessage",{chat_id:message.chat.id,text:"Использование:\n/addspins @username 100\nили\n/addspins TELEGRAM_ID 100\n\nДобавляет указанное количество спинов игроку."});return json({ok:true})}const rawTarget=args[1],amount=Number(args[2]);if(!Number.isSafeInteger(amount)||amount<1||amount>1000000){await tg(env,"sendMessage",{chat_id:message.chat.id,text:"⛔ Укажи количество от 1 до 1 000 000 спинов."});return json({ok:true})}const target=rawTarget.startsWith("@")?await env.DB.prepare("SELECT telegram_id,first_name,username,spins FROM users WHERE LOWER(username)=? LIMIT 1").bind(rawTarget.slice(1).toLowerCase()).first():/^\d+$/.test(rawTarget)?await env.DB.prepare("SELECT telegram_id,first_name,username,spins FROM users WHERE telegram_id=? LIMIT 1").bind(rawTarget).first():await env.DB.prepare("SELECT telegram_id,first_name,username,spins FROM users WHERE LOWER(username)=? LIMIT 1").bind(rawTarget.toLowerCase()).first();if(!target){await tg(env,"sendMessage",{chat_id:message.chat.id,text:"Игрок не найден. Проверь username/Telegram ID и попроси игрока хотя бы один раз открыть игру."});return json({ok:true})}await env.DB.prepare("UPDATE users SET spins=COALESCE(spins,0)+?,updated_at=? WHERE telegram_id=?").bind(amount,now(),target.telegram_id).run();const balance=Number(target.spins||0)+amount;const label=target.username?"@"+target.username:(target.first_name||target.telegram_id);await tg(env,"sendMessage",{chat_id:message.chat.id,text:"✅ Спины добавлены!\n\n👤 Игрок: "+label+"\n➕ Добавлено: "+amount.toLocaleString("ru-RU")+" 🎰\n💰 Новый баланс: "+balance.toLocaleString("ru-RU")+" спинов."});return json({ok:true,telegramId:String(target.telegram_id),added:amount,balance})}if(message?.chat?.type==="private"&&message?.from?.id&&/^\/start(?:@\w+)?(?:\s|$)/i.test(commandText)){const startMatch=commandText.match(/^\/start(?:@\w+)?(?:\s+ref_(\d{1,24}))?$/i);if(startMatch?.[1]){const referrerId=startMatch[1],referrer=await env.DB.prepare("SELECT telegram_id FROM users WHERE telegram_id=?").bind(referrerId).first();if(referrer&&referrerId!==String(message.from.id))await env.DB.prepare("INSERT OR IGNORE INTO pending_referrals(referred_id,referrer_id,created_at) VALUES(?,?,?)").bind(String(message.from.id),referrerId,now()).run();}const lang=String(message.from?.language_code||"en").toLowerCase();const es=lang.startsWith("es"),ru=lang.startsWith("ru");const welcome=es?"🎰 ¡Bienvenido/a a IAARAS2 SLOTS!\n\nGirā los rodillos, buscá combinaciones ganadoras en 5 líneas, juntá IAARAS2 Points y subí en el ranking.\n\nQuienes más IAARAS2 Points consigan podrían recibir un regalo especial de IAARAS2. ¡A jugar y mucha suerte! 🍀\n\nTocá el botón para jugar.":ru?"🎰 Добро пожаловать в IAARAS2 SLOTS!\n\nКрути барабаны, собирай выигрышные комбинации на 5 линиях, получай IAARAS2 Points и поднимайся в рейтинге.\n\nИгроков, набравших больше всего IAARAS2 Points, может ждать особый подарок от IAARAS2. Удачи! 🍀\n\nНажми кнопку ниже, чтобы играть.":"🎰 Welcome to IAARAS2 SLOTS!\n\nSpin the reels, chase winning combinations across 5 paylines, collect IAARAS2 Points, and climb the leaderboard!\n\nThe players who collect the most IAARAS2 Points may have a special gift waiting for them from IAARAS2. Keep playing and good luck! 🍀\n\nTap the button below to play.";const play=es?"🎰 Jugar ▶️":ru?"🎰 Играть ▶️":"🎰 Play ▶️";await tg(env,"sendMessage",{chat_id:message.chat.id,text:welcome,reply_markup:{inline_keyboard:[[{text:play,web_app:{url:"https://iaaras2-slots.onegin343.workers.dev"}}]]}});return json({ok:true})}const p=u.message?.successful_payment;if(p){const [kind,userId,code]=String(p.invoice_payload||"").split(":");const product=PRODUCTS[code];if(kind!=="store"||!product||String(u.message.from.id)!==userId||p.currency!=="XTR"||p.total_amount!==product.stars)return json({ok:false},400);const charge=p.telegram_payment_charge_id;const insert=await env.DB.prepare("INSERT OR IGNORE INTO payments(telegram_payment_charge_id,telegram_id,product_code,stars,coins,created_at) VALUES(?,?,?,?,0,?)").bind(charge,userId,code,product.stars,now()).run();if(insert.meta?.changes){if(product.vip)await env.DB.prepare("UPDATE users SET vip_active=1,updated_at=? WHERE telegram_id=?").bind(now(),userId).run();else await env.DB.prepare("UPDATE users SET spins=spins+?,updated_at=? WHERE telegram_id=?").bind(product.spins,now(),userId).run();}}return json({ok:true})}
async function route(req,env){const url=new URL(req.url),path=url.pathname;if(path==="/telegram/webhook"&&req.method==="POST")return webhook(req,env);if(path==="/api/health")return json({ok:true,app:"IAARAS2 SLOTS"});if(path.startsWith("/api/")){const u=await auth(req,env);if(!u)return json({error:"Unauthorized"},401);const rewardSpins=await ensureUser(env,u);const id=String(u.id);
const wheelAdmin=!!env.ADMIN_TELEGRAM_ID&&id===String(env.ADMIN_TELEGRAM_ID);
if(path==="/api/admin/test-credit"&&req.method==="POST"){
 if(!wheelAdmin)return json({error:"Forbidden"},403);
 await env.DB.prepare("UPDATE users SET points=COALESCE(points,0)+10000,updated_at=? WHERE telegram_id=?").bind(now(),id).run();
 const account=await env.DB.prepare("SELECT points FROM users WHERE telegram_id=?").bind(id).first();
 return json({ok:true,granted:true,amount:10000,points:account?.points||0});
}
if(path==="/api/wheel"&&req.method==="GET"){
 if(!wheelAdmin)return json({error:"Forbidden"},403);
 const [account,album]=await Promise.all([env.DB.prepare("SELECT points,spins FROM users WHERE telegram_id=?").bind(id).first(),env.DB.prepare("SELECT photo_id,quantity FROM wheel_photo_album WHERE telegram_id=? ORDER BY photo_id").bind(id).all()]);
 return json({points:account?.points||0,spins:account?.spins||0,spinCost:300,album:album.results||[]});
}
if(path.startsWith("/api/wheel/photo-token/")&&req.method==="GET"){
 if(!wheelAdmin)return json({error:"Forbidden"},403);
 const photoId=Number(path.split("/").pop());
 if(!Number.isInteger(photoId)||photoId<1||photoId>9)return json({error:"Not found"},404);
 const owned=await env.DB.prepare("SELECT quantity FROM wheel_photo_collection WHERE telegram_id=? AND photo_id=? AND quantity>0").bind(id,photoId).first();
 if(!owned)return json({error:"Photo not owned"},403);
 if(!env.BOT_TOKEN)return json({error:"Media signing is not configured"},503);
 const expires=Math.floor(Date.now()/1000)+90;
 const token=await signWheelPhoto(env.BOT_TOKEN,id,photoId,expires);
 return json({url:"https://iaaras2-games-test.onegin343.workers.dev/media/wheel/"+String(photoId).padStart(2,"0")+".webp?token="+token});
}
if(path==="/api/wheel/collection"&&req.method==="GET"){
 if(!wheelAdmin)return json({error:"Forbidden"},403);
 const rows=await env.DB.prepare("SELECT photo_id,quantity FROM wheel_photo_collection WHERE telegram_id=? ORDER BY photo_id").bind(id).all();
 return json({collection:rows.results||[]});
}
if(path==="/api/wheel/craft"&&req.method==="POST"){
 if(!wheelAdmin)return json({error:"Forbidden"},403);
 const body=await req.json().catch(()=>({})),photoId=Number(body.photoId);
 if(!Number.isInteger(photoId)||photoId<1||photoId>8)return json({error:"Нельзя создать эту фотографию"},400);
 const t=now();
 const results=await env.DB.batch([
  env.DB.prepare("UPDATE users SET points=COALESCE(points,0)-100,updated_at=? WHERE telegram_id=? AND COALESCE(points,0)>=100 AND EXISTS(SELECT 1 FROM wheel_photo_collection WHERE telegram_id=? AND photo_id=? AND quantity>=4)").bind(t,id,id,photoId),
  env.DB.prepare("UPDATE wheel_photo_collection SET quantity=quantity-4,updated_at=? WHERE telegram_id=? AND photo_id=? AND quantity>=4 AND changes()=1").bind(t,id,photoId),
  env.DB.prepare("INSERT INTO wheel_photo_collection(telegram_id,photo_id,quantity,updated_at) SELECT ?,?,1,? WHERE changes()=1 ON CONFLICT(telegram_id,photo_id) DO UPDATE SET quantity=wheel_photo_collection.quantity+1,updated_at=excluded.updated_at").bind(id,photoId+1,t),
  env.DB.prepare("DELETE FROM wheel_photo_collection WHERE telegram_id=? AND photo_id=? AND quantity<=0").bind(id,photoId)
 ]);
 if(!results[0]?.meta?.changes){
  const [account,owned]=await Promise.all([
   env.DB.prepare("SELECT points FROM users WHERE telegram_id=?").bind(id).first(),
   env.DB.prepare("SELECT quantity FROM wheel_photo_collection WHERE telegram_id=? AND photo_id=?").bind(id,photoId).first()
  ]);
  if(Number(account?.points||0)<100)return json({error:"Для крафта нужно 100 IP.",points:account?.points||0},400);
  if(Number(owned?.quantity||0)<4)return json({error:"Нужно 4 одинаковые фотографии."},400);
  return json({error:"Не удалось выполнить крафт. Попробуй ещё раз."},409);
 }
 const [rows,account]=await Promise.all([
  env.DB.prepare("SELECT photo_id,quantity FROM wheel_photo_collection WHERE telegram_id=? ORDER BY photo_id").bind(id).all(),
  env.DB.prepare("SELECT points FROM users WHERE telegram_id=?").bind(id).first()
 ]);
 return json({ok:true,points:account?.points||0,collection:rows.results||[]});
}
if(path==="/api/wheel/spin"&&req.method==="POST"){
 if(!wheelAdmin)return json({error:"Forbidden"},403);
 const body=await req.json().catch(()=>({})),requestId=String(body.requestId||"");
 if(!/^[A-Za-z0-9_-]{12,80}$/.test(requestId))return json({error:"Некорректный запрос колеса"},400);
 const previous=await env.DB.prepare("SELECT prize_key,prize_type,prize_value,prize_label FROM wheel_spins WHERE request_id=? AND telegram_id=?").bind(requestId,id).first();
 if(previous){const account=await env.DB.prepare("SELECT points,spins FROM users WHERE telegram_id=?").bind(id).first();return json({prize:{key:previous.prize_key,type:previous.prize_type,value:previous.prize_value,label:previous.prize_label},points:account?.points||0,spins:account?.spins||0,replayed:true});}
 const prizes=[
  {key:"points-100",type:"points",value:100,label:"100 IP",weight:20},{key:"points-250",type:"points",value:250,label:"250 IP",weight:17},{key:"points-500",type:"points",value:500,label:"500 IP",weight:12},
  {key:"spins-5",type:"spins",value:5,label:"5 SPINS",weight:20},{key:"spins-10",type:"spins",value:10,label:"10 SPINS",weight:17},{key:"spins-25",type:"spins",value:25,label:"25 SPINS",weight:12},
  {key:"photo-1",type:"photo",value:1,label:"PHOTO 1",weight:10},{key:"photo-2",type:"photo",value:2,label:"PHOTO 2",weight:4},{key:"photo-3",type:"photo",value:3,label:"PHOTO 3",weight:2}
 ];
 const total=prizes.reduce((sum,p)=>sum+p.weight,0);let roll=crypto.getRandomValues(new Uint32Array(1))[0]/0x100000000*total,prize=prizes[prizes.length-1];
 for(const item of prizes){roll-=item.weight;if(roll<0){prize=item;break;}}
 const t=now(),addPoints=prize.type==="points"?prize.value:0,addSpins=prize.type==="spins"?prize.value:0;
 await env.DB.batch([
  env.DB.prepare("INSERT OR IGNORE INTO wheel_spins(request_id,telegram_id,prize_key,prize_type,prize_value,prize_label,created_at) SELECT ?,?,?,?,?,?,? WHERE EXISTS(SELECT 1 FROM users WHERE telegram_id=? AND points>=300)").bind(requestId,id,prize.key,prize.type,prize.value,prize.label,t,id),
  env.DB.prepare("UPDATE users SET points=points-300+?,spins=spins+?,updated_at=? WHERE telegram_id=? AND changes()=1").bind(addPoints,addSpins,t,id),
  env.DB.prepare("INSERT INTO wheel_photo_album(telegram_id,photo_id,quantity,first_won_at,last_won_at) SELECT ?,?,1,?,? WHERE changes()=1 AND ?='photo' ON CONFLICT(telegram_id,photo_id) DO UPDATE SET quantity=wheel_photo_album.quantity+1,last_won_at=excluded.last_won_at").bind(id,prize.value,t,t,prize.type),
   env.DB.prepare("INSERT INTO wheel_photo_collection(telegram_id,photo_id,quantity,updated_at) SELECT ?,?,1,? WHERE ?='photo' ON CONFLICT(telegram_id,photo_id) DO UPDATE SET quantity=wheel_photo_collection.quantity+1,updated_at=excluded.updated_at").bind(id,prize.value,t,prize.type)
 ]);
 const saved=await env.DB.prepare("SELECT prize_key,prize_type,prize_value,prize_label FROM wheel_spins WHERE request_id=? AND telegram_id=?").bind(requestId,id).first();
 if(!saved){const collision=await env.DB.prepare("SELECT telegram_id FROM wheel_spins WHERE request_id=?").bind(requestId).first();if(collision)return json({error:"Этот запрос колеса уже использован"},409);return json({error:"Недостаточно IAARAS2 Points. Нужно 300 IP."},400);}
 const [account,album]=await Promise.all([env.DB.prepare("SELECT points,spins FROM users WHERE telegram_id=?").bind(id).first(),env.DB.prepare("SELECT photo_id,quantity FROM wheel_photo_album WHERE telegram_id=? ORDER BY photo_id").bind(id).all()]);
 return json({prize:{key:saved.prize_key,type:saved.prize_type,value:saved.prize_value,label:saved.prize_label},points:account?.points||0,spins:account?.spins||0,album:album.results||[]});
}
if(path==="/api/admin/b2-check"&&req.method==="GET"){if(!env.ADMIN_TELEGRAM_ID||id!==String(env.ADMIN_TELEGRAM_ID))return json({error:"Forbidden"},403);try{const result=await b2ListPrefix(env,"iaaras2/");return json({ok:true,storage:"backblaze-b2",bucket:env.B2_BUCKET,prefix:"iaaras2/",objectCount:result.objectCount});}catch(error){console.error("B2 check failed:",error?.message||"unknown error");return json({error:"Backblaze B2 connection failed"},502);}}
if(path==="/api/me"&&req.method==="GET"){const r=await env.DB.prepare("SELECT spins,points,vip_active FROM users WHERE telegram_id=?").bind(id).first();return json({spins:r?.spins||0,points:r?.points||0,vip:!!r?.vip_active,rewardSpins,isAdmin:!!env.ADMIN_TELEGRAM_ID&&id===String(env.ADMIN_TELEGRAM_ID)})}
if(path==="/api/referral/register"&&req.method==="POST"){
 // The inviter is trusted only when it was recorded by the Telegram /start webhook.
 // Never accept referrer IDs supplied by the Mini App client.
 const pending=await env.DB.prepare("SELECT referrer_id,created_at FROM pending_referrals WHERE referred_id=?").bind(id).first();
 const account=await env.DB.prepare("SELECT created_at FROM users WHERE telegram_id=?").bind(id).first();
 // Only accounts created after opening the referral deep link qualify as new players.
 if(!pending||!account||Number(account.created_at)<Number(pending.created_at)){
  await env.DB.prepare("DELETE FROM pending_referrals WHERE referred_id=?").bind(id).run();
  return json({rewarded:false,reason:"existing_player"});
 }
 const referrerId=String(pending.referrer_id||"");
 if(!referrerId)return json({rewarded:false,reason:"no_pending_referral"});
 if(!/^\d{1,24}$/.test(referrerId)||referrerId===id){await env.DB.prepare("DELETE FROM pending_referrals WHERE referred_id=?").bind(id).run();return json({rewarded:false,reason:"invalid_referrer"});}
 const referrer=await env.DB.prepare("SELECT telegram_id FROM users WHERE telegram_id=?").bind(referrerId).first();
 if(!referrer){await env.DB.prepare("DELETE FROM pending_referrals WHERE referred_id=?").bind(id).run();return json({rewarded:false,reason:"referrer_not_found"});}
 const t=now();
 const results=await env.DB.batch([
  env.DB.prepare("INSERT OR IGNORE INTO referrals(referred_id,referrer_id,created_at,bonus_milestones_paid) SELECT ?,?,?,0 WHERE ?<>?").bind(id,referrerId,t,id,referrerId),
  env.DB.prepare("UPDATE users SET spins=spins+30,updated_at=? WHERE telegram_id=? AND changes()=1").bind(t,referrerId),
  env.DB.prepare("UPDATE users SET spins=spins+30,updated_at=? WHERE telegram_id=? AND changes()=1").bind(t,id),
  env.DB.prepare("DELETE FROM pending_referrals WHERE referred_id=?").bind(id)
 ]);
 const rewarded=!!results[0]?.meta?.changes;
 const after=await env.DB.prepare("SELECT spins FROM users WHERE telegram_id=?").bind(id).first();
 return json({rewarded,spins:after.spins});
}
if(path==="/api/referrals"&&req.method==="GET"){
 const totals=await env.DB.prepare("SELECT COUNT(*) AS total,SUM(CASE WHEN (SELECT COUNT(*) FROM spins s WHERE s.telegram_id=r.referred_id)>0 THEN 1 ELSE 0 END) AS active,COALESCE(SUM((SELECT COALESCE(SUM(s.payout),0) FROM spins s WHERE s.telegram_id=r.referred_id)),0) AS points,COALESCE(SUM(30+5*r.bonus_milestones_paid),0) AS rewards FROM referrals r WHERE r.referrer_id=?").bind(id).first();
 const rows=await env.DB.prepare("SELECT u.first_name,u.username,COALESCE((SELECT SUM(s.payout) FROM spins s WHERE s.telegram_id=r.referred_id),0) AS points,r.bonus_milestones_paid AS milestones FROM referrals r JOIN users u ON u.telegram_id=r.referred_id WHERE r.referrer_id=? ORDER BY r.created_at DESC LIMIT 100").bind(id).all();
 return json({totalReferrals:totals.total||0,activeReferrals:totals.active||0,totalReferralPoints:totals.points||0,referralSpins:totals.rewards||0,referralLink:"https://t.me/Iaaras2slbot?start=ref_"+id,referrals:(rows.results||[]).map(p=>({name:p.first_name||p.username||"Игрок",points:p.points||0,milestones:p.milestones||0}))});
}

if(path==="/api/shop/invoice"&&req.method==="POST"){const b=await req.json(),product=PRODUCTS[String(b.product||"")];if(!product)return json({error:"Неизвестный товар"},400);const payload="store:"+id+":"+String(b.product);const link=await tg(env,"createInvoiceLink",{title:product.title,description:product.vip?"VIP навсегда: двойной множитель на все выигрыши.":"Пакет дополнительных спинов для IAARAS2 SLOTS.",payload,provider_token:"",currency:"XTR",prices:[{label:product.title,amount:product.stars}]});return json({invoiceLink:link})}
if(path==="/api/stats"&&req.method==="GET"){const u=await env.DB.prepare("SELECT spins,points,created_at FROM users WHERE telegram_id=?").bind(id).first();const s=await env.DB.prepare("SELECT COUNT(*) AS total_spins,SUM(CASE WHEN payout>0 THEN 1 ELSE 0 END) AS wins,COALESCE(SUM(payout),0) AS total_won,COALESCE(MAX(payout),0) AS biggest_win FROM spins WHERE telegram_id=?").bind(id).first();return json({spins:u.spins,points:u.points,joinedAt:u.created_at,totalSpins:s.total_spins||0,wins:s.wins||0,totalWon:s.total_won||0,biggestWin:s.biggest_win||0})}
if(path==="/api/top"&&req.method==="GET"){
 const period=["all","month","week"].includes(url.searchParams.get("period"))?url.searchParams.get("period"):"all";
 let r;
 if(period==="all"){
  r=await env.DB.prepare("SELECT u.first_name,u.photo_url,u.points AS score,u.vip_active,COALESCE((SELECT MAX(a.photo_id) FROM wheel_photo_album a WHERE a.telegram_id=u.telegram_id),0) AS photo_level FROM users u ORDER BY photo_level DESC,score DESC,u.created_at ASC LIMIT 50").all();
 }else{
  const d=new Date(),start=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),1));
  if(period==="week"){const day=(d.getUTCDay()+6)%7;start.setUTCDate(d.getUTCDate()-day)}
  const since=Math.floor(start.getTime()/1000);
  r=await env.DB.prepare("SELECT u.first_name,u.photo_url,u.vip_active,COALESCE(SUM(s.payout),0) AS score,COALESCE((SELECT MAX(a.photo_id) FROM wheel_photo_album a WHERE a.telegram_id=u.telegram_id),0) AS photo_level FROM users u LEFT JOIN spins s ON s.telegram_id=u.telegram_id AND s.created_at>=? GROUP BY u.telegram_id HAVING score>0 ORDER BY photo_level DESC,score DESC,u.created_at ASC LIMIT 50").bind(since).all();
 }
 return json({period,players:(r.results||[]).map((p,i)=>({rank:i+1,name:p.first_name||"Игрок",photoUrl:p.photo_url||"",points:p.score||0,photoLevel:p.photo_level||0,vip:!!p.vip_active}))});
}
if(path==="/api/bonus"&&req.method==="GET"){const r=await env.DB.prepare("SELECT spins,last_bonus_date,bonus_streak FROM users WHERE telegram_id=?").bind(id).first();const today=new Date().toISOString().slice(0,10),yesterday=new Date(Date.now()-86400000).toISOString().slice(0,10);const claimed=r.last_bonus_date===today;const nextDay=!r.last_bonus_date||r.last_bonus_date!==yesterday?1:Math.min(10,(r.bonus_streak||0)+1);const task=await env.DB.prepare("SELECT task_key FROM bonus_tasks WHERE telegram_id=? AND task_key IN (?,?,?,?)").bind(id,"subscribe_iaaras20","subscribe_private_channel","join_chat_iaaras2","visit_iaaras20bot").all();const claimedTasks=new Set((task.results||[]).map(x=>x.task_key));return json({spins:r.spins,claimed,streak:r.bonus_streak||0,nextDay,bonusSpins:20+5*(nextDay-1),today,channelTaskClaimed:claimedTasks.has("subscribe_iaaras20"),privateChannelTaskClaimed:claimedTasks.has("subscribe_private_channel"),chatTaskClaimed:claimedTasks.has("join_chat_iaaras2"),botTaskClaimed:claimedTasks.has("visit_iaaras20bot")})}
if(path==="/api/bonus/task/claim"&&req.method==="POST"){const b=await req.json().catch(()=>({}));const botVisitTask=b.task==="visit_iaaras20bot";const privateTask=b.task==="subscribe_private_channel";const chatTask=b.task==="join_chat_iaaras2";const taskKey=botVisitTask?"visit_iaaras20bot":chatTask?"join_chat_iaaras2":privateTask?"subscribe_private_channel":"subscribe_iaaras20";if(!botVisitTask){const chatId=chatTask?"-1002884411387":privateTask?(env.BONUS_CHANNEL_2_ID||"-1003273553718"):"@Iaaras20";const member=await tg(env,"getChatMember",{chat_id:chatId,user_id:Number(id)});const subscribed=["creator","administrator","member"].includes(member.status)||(member.status==="restricted"&&member.is_member===true);if(!subscribed)return json({error:"Сначала подпишись на канал, затем нажми «Проверить подписку»."},403);}const claim=await env.DB.prepare("INSERT OR IGNORE INTO bonus_tasks(telegram_id,task_key,claimed_at) VALUES(?,?,?)").bind(id,taskKey,now()).run();if(claim.meta?.changes)await env.DB.prepare("UPDATE users SET spins=spins+30,updated_at=? WHERE telegram_id=?").bind(now(),id).run();const after=await env.DB.prepare("SELECT spins FROM users WHERE telegram_id=?").bind(id).first();return json({claimed:true,alreadyClaimed:!claim.meta?.changes,amount:claim.meta?.changes?30:0,spins:after.spins})}
if(path==="/api/bonus/claim"&&req.method==="POST"){const r=await env.DB.prepare("SELECT last_bonus_date,bonus_streak FROM users WHERE telegram_id=?").bind(id).first();const today=new Date().toISOString().slice(0,10),yesterday=new Date(Date.now()-86400000).toISOString().slice(0,10);if(r.last_bonus_date===today)return json({error:"Ежедневный бонус уже получен"},409);const streak=r.last_bonus_date===yesterday?Math.min(10,(r.bonus_streak||0)+1):1,amount=20+5*(streak-1),oldDate=r.last_bonus_date||"";const upd=await env.DB.prepare("UPDATE users SET spins=spins+?,last_bonus_date=?,bonus_streak=?,updated_at=? WHERE telegram_id=? AND COALESCE(last_bonus_date,'')=?").bind(amount,today,streak,now(),id,oldDate).run();if(!upd.meta?.changes)return json({error:"Бонус уже получен. Обнови экран."},409);const after=await env.DB.prepare("SELECT spins,points FROM users WHERE telegram_id=?").bind(id).first();return json({claimed:true,amount,streak,spins:after.spins,points:after.points})}
if(path==="/api/spin"&&req.method==="POST"){
 const b=await req.json(),rid=String(b.requestId||"");
 if(!/^[\w-]{12,80}$/.test(rid))return json({error:"Некорректный запрос спина"},400);
 const player=await env.DB.prepare("SELECT vip_active FROM users WHERE telegram_id=?").bind(id).first();const vip=!!player?.vip_active;
 const grid=Array.from({length:3},()=>Array.from({length:3},randomSymbol)),winningLines=[];
 let payout=0;const lineValue=2;
 for(const line of PAYLINES){const values=line.cells.map(([row,col])=>grid[row][col]),regular=values.filter(symbol=>symbol!==WILD_SYMBOL),target=regular.length?regular[0]:"7️⃣";if(regular.every(symbol=>symbol===target)){const baseLinePayout=lineValue*MULTIPLIERS[target],linePayout=baseLinePayout*(vip?2:1);payout+=linePayout;winningLines.push({id:line.id,symbol:target,wildCount:3-regular.length,payout:linePayout})}}
 const savedPayload=JSON.stringify({grid,winningLines});
 await env.DB.batch([
  env.DB.prepare("INSERT OR IGNORE INTO spins(id,telegram_id,bet,symbols,payout,created_at) SELECT ?,?,0,?,?,? WHERE EXISTS(SELECT 1 FROM users WHERE telegram_id=? AND spins>=1)").bind(rid,id,savedPayload,payout,now(),id),
  env.DB.prepare("UPDATE users SET spins=spins-1,points=points+?,updated_at=? WHERE telegram_id=? AND changes()=1").bind(payout,now(),id)
 ]);
 const saved=await env.DB.prepare("SELECT symbols,payout FROM spins WHERE id=? AND telegram_id=?").bind(rid,id).first();if(!saved)return json({error:"Недостаточно спинов"},400);
 let result;try{result=JSON.parse(saved.symbols)}catch{result=null}if(!result||Array.isArray(result))return json({error:"Этот запрос спина уже использован. Повтори попытку."},409);
 const referral=await env.DB.prepare("SELECT referrer_id,bonus_milestones_paid FROM referrals WHERE referred_id=?").bind(id).first();
 if(referral){
  const earned=await env.DB.prepare("SELECT COALESCE(SUM(payout),0) AS points FROM spins WHERE telegram_id=?").bind(id).first();
  const milestones=Math.floor((earned.points||0)/500);
  if(milestones>referral.bonus_milestones_paid){
   const extra=(milestones-referral.bonus_milestones_paid)*5,t=now();
   await env.DB.batch([
    env.DB.prepare("UPDATE referrals SET bonus_milestones_paid=? WHERE referred_id=? AND bonus_milestones_paid=?").bind(milestones,id,referral.bonus_milestones_paid),
    env.DB.prepare("UPDATE users SET spins=spins+?,updated_at=? WHERE telegram_id=? AND changes()=1").bind(extra,t,referral.referrer_id)
   ]);
  }
 }
 const after=await env.DB.prepare("SELECT spins,points FROM users WHERE telegram_id=?").bind(id).first();return json({grid:result.grid,winningLines:result.winningLines,payout:saved.payout,spins:after.spins,points:after.points,vip});
}
return json({error:"Not found"},404)}if(env.ASSETS)return env.ASSETS.fetch(req);return new Response("Not found",{status:404})}
export default {fetch(req,env){return route(req,env).catch(e=>{console.error(e);return json({error:"Внутренняя ошибка сервера"},500)})}};
