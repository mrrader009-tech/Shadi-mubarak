const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}});
const clean=(v,n=500)=>String(v??"").trim().slice(0,n);
const packages={essential:{PKR:999,USD:9},signature:{PKR:1999,USD:19},luxury:{PKR:3499,USD:35}};
const statuses=new Set(["payment_review","approved","in_progress","delivered","rejected"]);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function authorized(req,env){const h=req.headers.get("authorization")||"",expected=env.ADMIN_TOKEN||"";if(!expected||!h.startsWith("Bearer "))return false;const a=h.slice(7);if(a.length!==expected.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^expected.charCodeAt(i);return d===0;}
function validMapUrl(v){if(!v)return null;try{const u=new URL(v);return ["https:","http:"].includes(u.protocol)&&["maps.app.goo.gl","google.com","www.google.com"].some(h=>u.hostname===h||u.hostname.endsWith("."+h))?u.href:null}catch{return null}}
async function createOrder(req,env){
 if(!env.DB)return json({error:"Orders are not configured."},503);
 let d;try{d=await req.json()}catch{return json({error:"Invalid request."},400)}
 const customer=clean(d.customerName,100),whatsapp=clean(d.whatsapp,40),country=clean(d.country,80),currency=d.currency==="USD"?"USD":"PKR",packageId=clean(d.packageId,20).toLowerCase(),pkg=packages[packageId],occasion=clean(d.occasion,40),templateId=clean(d.templateId,100),paymentMethod=clean(d.paymentMethod,40);
 if(!customer||!whatsapp||!country||!pkg||!occasion||!templateId||!paymentMethod)return json({error:"Please complete all required fields."},400);
 const id=crypto.randomUUID(),orderNumber="SM-"+new Date().toISOString().slice(2,10).replace(/-/g,"")+"-"+crypto.randomUUID().slice(0,6).toUpperCase();
 const vals=[id,orderNumber,customer,clean(d.email,150)||null,whatsapp,country,currency,packageId,pkg[currency],occasion,templateId,clean(d.brideName,100)||null,clean(d.groomName,100)||null,clean(d.eventDate,20)||null,clean(d.eventTime,20)||null,clean(d.venue,250)||null,validMapUrl(d.mapUrl),clean(d.language,8)||"en",clean(d.notes,1000)||null,paymentMethod,clean(d.paymentReference,120)||null];
 await env.DB.prepare(`INSERT INTO orders(id,order_number,customer_name,email,whatsapp,country,currency,package_id,package_price,occasion,template_id,bride_name,groom_name,event_date,event_time,venue,map_url,language,notes,payment_method,payment_reference) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`).bind(...vals).run();
 return json({ok:true,orderNumber,message:"Order received. Payment will be checked manually before publishing."},201);
}
async function adminApi(req,env,url){
 if(!authorized(req,env))return json({error:"Unauthorized. Set the ADMIN_TOKEN Worker secret and enter the same token."},401);
 if(!env.DB)return json({error:"Database binding DB is missing."},503);
 if(req.method==="GET"&&url.pathname==="/api/admin/orders"){const out=await env.DB.prepare("SELECT * FROM orders ORDER BY created_at DESC LIMIT 200").all();return json({orders:out.results||[]})}
 const m=url.pathname.match(/^\/api\/admin\/orders\/([A-Za-z0-9-]+)$/);
 if(req.method==="PATCH"&&m){
  let d;try{d=await req.json()}catch{return json({error:"Invalid request."},400)}
  const status=clean(d.orderStatus,30),pay=clean(d.paymentStatus,30);
  if(!statuses.has(status)||!["unverified","verified","refunded"].includes(pay))return json({error:"Invalid status."},400);
  if(status==="approved"&&pay!=="verified")return json({error:"Verify payment before publishing."},409);
  const row=await env.DB.prepare("SELECT id,invite_slug FROM orders WHERE id=?").bind(m[1]).first();if(!row)return json({error:"Order not found."},404);
  if(pay==="refunded"||status==="rejected"){await env.DB.prepare("UPDATE orders SET order_status=?,payment_status=?,invite_slug=NULL,admin_notes=?,updated_at=datetime('now') WHERE id=?").bind(status,pay,clean(d.adminNotes,1000)||null,m[1]).run();return json({ok:true,locked:true})}
  const slug=status==="approved"?(row.invite_slug||crypto.randomUUID().replace(/-/g,"").slice(0,20)):null;
  await env.DB.prepare("UPDATE orders SET order_status=?,payment_status=?,invite_slug=?,admin_notes=?,updated_at=datetime('now') WHERE id=?").bind(status,pay,slug,clean(d.adminNotes,1000)||null,m[1]).run();
  return json({ok:true,inviteUrl:slug?new URL("/invite/"+slug,req.url).href:null});
 }
 return json({error:"Not found."},404);
}
async function inviteData(env,slug){if(!env.DB)return null;return await env.DB.prepare("SELECT order_number,template_id,occasion,bride_name,groom_name,event_date,event_time,venue,map_url,language,notes,payment_status,order_status FROM orders WHERE invite_slug=?").bind(slug).first()}
function invitePage(row){
 const title=row.occasion==="Birthday"?(row.bride_name||"A Special Celebration"):[row.bride_name,row.groom_name].filter(Boolean).join(" & ")||"A Special Celebration";
 const date=row.event_date?new Date(row.event_date+"T12:00:00").toLocaleDateString("en-PK",{weekday:"long",day:"numeric",month:"long",year:"numeric"}):"Date to be announced";
 const time=row.event_time||"Time to be announced",venue=row.venue||"Venue to be announced";
 const palette=[["Royal Heirloom","#f7edda","#9b7542","#5a233c"],["Mughal Noor","#241020","#e9d09a","#f1dfb6"],["Ivory Garden","#e8ecdf","#58745d","#344d3c"],["Rose Royale","#f6e1df","#a86d75","#713b4b"],["Emerald Affair","#e2eadc","#55775e","#294a39"],["Regal Burgundy","#421c30","#d8b77b","#f6e5c5"],["Desert Pearl","#f1dfc2","#a8794d","#65432d"],["Floral Symphony","#f7eee2","#b48b62","#684a45"],["Sage Serenity","#e4eadc","#738b72","#3d5947"],["Midnight Royal","#21101f","#d7b878","#f3e1bf"],["Noor-e-Nikkah","#17283a","#d9bd82","#f5e4bf"],["Mehndi Raat","#e7c477","#8b593b","#553024"],["Blush Romance","#f4dfdd","#b47d78","#714651"],["Golden Hour","#f0d7a9","#b98549","#69412f"],["Royal Peacock","#d6e1d6","#27756c","#244d4a"],["Pearl Palace","#f7f2e9","#b99a6b","#76583c"],["Rang Barse","#eebc8b","#bd5a4c","#71354d"],["Silver Moon","#e4e5ec","#8d91a8","#45465d"],["Terracotta Love","#edc5a9","#ad684d","#713f35"],["The Imperial","#2a1827","#d8b87c","#f6e8c9"]];const baseName=clean(row.template_id,100).replace(/ (Signature|Majestic|Classic|Velvet|Pearl|Heritage|Opulent|Enchanted|Celestial|Grand)$/i,"");const p=palette.find(x=>x[0]===baseName)||palette[0],bg=p[1],gold=p[2],fg=p[3];
 const body=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><meta property="og:type" content="website"><meta property="og:title" content="${esc(title)} — Shadi Mubarak"><meta property="og:description" content="${esc(row.occasion)} · ${esc(date)} · ${esc(venue)}"><meta name="theme-color" content="${bg}"><title>${esc(title)} — Shadi Mubarak</title><style>*{box-sizing:border-box}body{margin:0;min-height:100vh;background:radial-gradient(ellipse at top,#8b6b5130,transparent 55%),#eee5d7;color:${fg};display:grid;place-items:center;padding:28px 15px;font-family:Georgia,serif}.card{width:min(100%,480px);min-height:650px;padding:18px;background:linear-gradient(145deg,#fff9ec,#d8c29d);border:1px solid ${gold};box-shadow:0 25px 75px #2a172b30;border-radius:5px}.inner{min-height:610px;border:1px solid ${gold};outline:1px solid #b9955d66;outline-offset:-8px;padding:52px 24px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center;background:${bg};color:${fg}}.brand{font:11px Arial,sans-serif;letter-spacing:.28em;text-transform:uppercase;color:${gold}}.orn{font-size:48px;color:${gold};margin:30px}.kicker{font:10px Arial,sans-serif;letter-spacing:.22em;text-transform:uppercase}.names{font-size:clamp(34px,9vw,52px);font-weight:normal;line-height:1.12;margin:24px 0}.rule{color:${gold};letter-spacing:.4em}.details{font:13px/2 Arial,sans-serif;letter-spacing:.08em}.venue{font-size:20px;margin-top:10px}.map{color:inherit;display:inline-block;margin-top:14px}.footer{font:10px Arial,sans-serif;letter-spacing:.2em}.note{max-width:340px;font-size:15px;line-height:1.7;white-space:pre-wrap}@media(prefers-reduced-motion:no-preference){.card{animation:arrive 1s ease both}@keyframes arrive{from{opacity:0;transform:translateY(18px) scale(.98)}to{opacity:1;transform:none}}}</style></head><body><main class="card"><section class="inner"><div class="brand">✦ Shadi Mubarak ✦</div><div><div class="orn">❀</div><p class="kicker">Together with their families</p><h1 class="names">${esc(title)}</h1><p class="kicker">Request the pleasure of your company</p></div><div class="rule">✦ ───────── ✦</div><div class="details"><div>${esc(row.occasion)}</div><div>${esc(date)}</div><div>${esc(time)}</div><div class="venue">${esc(venue)}</div>${row.map_url?`<a class="map" href="${esc(row.map_url)}" target="_blank" rel="noopener">OPEN LOCATION ↗</a>`:""}</div><div class="note">${esc(row.notes||"We look forward to celebrating with you.")}</div><div class="footer">${esc(row.template_id)} · MADE WITH LOVE</div></section></main></body></html>`;
 return new Response(body,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store","x-robots-tag":"noindex, nofollow"}});
}
export default {async fetch(req,env){
 const url=new URL(req.url);
 if(url.pathname==="/api/health"&&req.method==="GET")return json({ok:true,service:"shadi-mubarak-api"});
 if(url.pathname==="/api/orders"&&req.method==="POST")return createOrder(req,env);
 if(url.pathname.startsWith("/api/admin/"))return adminApi(req,env,url);
 const im=url.pathname.match(/^\/api\/invites\/([A-Za-z0-9]+)$/);
 if(im&&req.method==="GET"){const row=await inviteData(env,im[1]);if(!row||row.payment_status!=="verified"||row.order_status!=="approved")return json({locked:true,message:"This invitation is not published yet."},423);return json({ok:true,invitation:row})}
 const pm=url.pathname.match(/^\/invite\/([A-Za-z0-9]+)$/);
 if(pm&&req.method==="GET"){const row=await inviteData(env,pm[1]);if(!row||row.payment_status!=="verified"||row.order_status!=="approved")return new Response("<!doctype html><title>Invitation locked</title><meta name='viewport' content='width=device-width,initial-scale=1'><body style='font:16px Arial;background:#f5eadb;color:#321426;display:grid;place-items:center;min-height:90vh;text-align:center'><main><h1>Invitation not published yet</h1><p>Please contact the host for details.</p></main></body>",{status:404,headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store"}});return invitePage(row)}
 if(env.ASSETS)return env.ASSETS.fetch(req);
 return json({error:"Not found."},404);
}};
