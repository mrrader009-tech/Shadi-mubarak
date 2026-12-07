/* Shadi Mubarak — 100 luxury invitation collection + interactive invitation experience */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const safe=s=>String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
$("#year").textContent=new Date().getFullYear();
const nav=$(".nav"),menu=$(".menu-toggle");
menu?.addEventListener("click",()=>{nav.classList.toggle("open");menu.textContent=nav.classList.contains("open")?"×":"☰"});
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
const palettes=[
["Royal Heirloom","#f7edda","#9b7542","#5a233c","linear-gradient(145deg,#fff8e9,#dfc79f)","❀"],
["Mughal Noor","#241020","#e9d09a","#f1dfb6","radial-gradient(circle,#60364b,#1c0b19)","✧"],
["Ivory Garden","#e8ecdf","#58745d","#344d3c","linear-gradient(145deg,#f8f4e7,#b9c9ae)","❧"],
["Rose Royale","#f6e1df","#a86d75","#713b4b","linear-gradient(145deg,#fff0eb,#d9a6a5)","❦"],
["Emerald Affair","#e2eadc","#55775e","#294a39","linear-gradient(145deg,#f3f2df,#91ad91)","❧"],
["Regal Burgundy","#421c30","#d8b77b","#f6e5c5","radial-gradient(circle,#783e54,#2b1020)","♛"],
["Desert Pearl","#f1dfc2","#a8794d","#65432d","linear-gradient(145deg,#fff0d4,#c59b6d)","✥"],
["Floral Symphony","#f7eee2","#b48b62","#684a45","radial-gradient(circle,#fff9ed,#d9c6aa)","✿"],
["Sage Serenity","#e4eadc","#738b72","#3d5947","linear-gradient(145deg,#f3f4e9,#a8bba3)","❧"],
["Midnight Royal","#21101f","#d7b878","#f3e1bf","radial-gradient(circle,#624054,#180b18)","♛"],
["Noor-e-Nikkah","#17283a","#d9bd82","#f5e4bf","radial-gradient(circle,#41546a,#101b2a)","☾"],
["Mehndi Raat","#e7c477","#8b593b","#553024","radial-gradient(circle,#f4d995,#a76c43)","✿"],
["Blush Romance","#f4dfdd","#b47d78","#714651","linear-gradient(145deg,#fff0e9,#d8b4b1)","♡"],
["Golden Hour","#f0d7a9","#b98549","#69412f","linear-gradient(145deg,#fff0c9,#c28d55)","✦"],
["Royal Peacock","#d6e1d6","#27756c","#244d4a","linear-gradient(145deg,#f1f0dc,#8cb7a8)","❋"],
["Pearl Palace","#f7f2e9","#b99a6b","#76583c","linear-gradient(145deg,#fffdf6,#e4d6c2)","❀"],
["Rang Barse","#eebc8b","#bd5a4c","#71354d","linear-gradient(135deg,#f7d49d,#b95751)","❋"],
["Silver Moon","#e4e5ec","#8d91a8","#45465d","linear-gradient(145deg,#fff,#c6c9d9)","☾"],
["Terracotta Love","#edc5a9","#ad684d","#713f35","linear-gradient(145deg,#f7ddc4,#b86f55)","❁"],
["The Imperial","#2a1827","#d8b87c","#f6e8c9","linear-gradient(145deg,#543047,#180b17)","♜"]
];
const categories=["wedding","wedding","wedding","wedding","wedding","wedding","wedding","wedding","wedding","wedding","nikah","mehndi","wedding","birthday","wedding","wedding","mehndi","engagement","wedding","wedding"];
const categoryNames={wedding:"Wedding",nikah:"Nikkah",mehndi:"Mehndi",engagement:"Engagement",birthday:"Birthday"};
const names=["Royal Heirloom","Mughal Noor","Ivory Garden","Rose Royale","Emerald Affair","Regal Burgundy","Desert Pearl","Floral Symphony","Sage Serenity","Midnight Royal","Noor-e-Nikkah","Mehndi Raat","Blush Romance","Golden Hour","Royal Peacock","Pearl Palace","Rang Barse","Silver Moon","Terracotta Love","The Imperial"];
const variants=["Signature","Majestic","Classic","Velvet","Pearl","Heritage","Opulent","Enchanted","Celestial","Grand"];
const motifs=["Together with their families","Bismillah · Save the date","Joyfully invite you","With blessings and love","A beautiful beginning","The wedding celebration","Request the pleasure of your company","A night to remember","With full hearts","Save the date"];
const allTemplates=[];
for(let i=0;i<100;i++){
 const base=i%20,variant=Math.floor(i/20),p=palettes[base],cat=categories[base];
 allTemplates.push({id:i+1,name:variant===0?p[0]:p[0]+" "+variants[variant],category:cat,tier:i<50?"luxury":"normal",base:p[1],bg:p[4],ink:p[2],text:p[3],motif:p[5],kicker:motifs[(i*3+variant)%motifs.length],number:String(i+1).padStart(2,"0")});
}
const festiveTemplates=[
{id:101,name:"Christmas Star Gate",category:"Christmas",tier:"luxury",base:"#160f28",bg:"radial-gradient(ellipse at center,#41315c,#100b1b)",ink:"#f3d58a",text:"#fff2d2",motif:"★",kicker:"A LITTLE CHRISTMAS MAGIC",entrance:"star",greeting:"Merry Christmas"},
{id:102,name:"Ramzan Crescent Gate",category:"Ramzan",tier:"luxury",base:"#102b35",bg:"radial-gradient(ellipse at center,#1b5960,#071923)",ink:"#e5c77c",text:"#f5edcf",motif:"☾",kicker:"A MONTH OF BLESSINGS",entrance:"moon",greeting:"Ramzan Mubarak"},
{id:103,name:"Eid Star Curtains",category:"Eid",tier:"luxury",base:"#25102c",bg:"radial-gradient(ellipse at center,#633c6d,#180b20)",ink:"#f3d58a",text:"#fff0d5",motif:"✧",kicker:"A DAY OF JOY & TOGETHERNESS",entrance:"star-curtain",greeting:"Eid Mubarak"},
{id:104,name:"Bari Eid Moon Gate",category:"Bari Eid",tier:"luxury",base:"#10253a",bg:"radial-gradient(ellipse at center,#315d78,#071522)",ink:"#e9cb83",text:"#f8efd9",motif:"☾",kicker:"SHARE THE JOY OF BAKRA EID",entrance:"moon-stars",greeting:"Bari Eid Mubarak"},
{id:105,name:"Madinah Noor Gate",category:"Milad",tier:"luxury",base:"#0e392d",bg:"radial-gradient(ellipse at center,#286b50,#08251d)",ink:"#dfc27c",text:"#f8f0d7",motif:"☪",kicker:"SALAWAT & PEACE",entrance:"madinah",greeting:"Eid Milad-un-Nabi ﷺ"},
{id:106,name:"Diya Festival Gate",category:"Diwali",tier:"luxury",base:"#38150d",bg:"radial-gradient(ellipse at center,#8b421b,#210b08)",ink:"#ffc66c",text:"#fff0d4",motif:"🪔",kicker:"A FESTIVAL OF LIGHTS",entrance:"diya",greeting:"Happy Diwali"}
];
allTemplates.push(...festiveTemplates);
let activeFilter="all";
const grid=$(".template-grid");
let galleryVisibleCount=20;
let galleryFilteredTemplates=allTemplates;
function renderGallery(){
 if(!grid)return;
 const items=galleryFilteredTemplates;
 const visible=items.slice(0,galleryVisibleCount);
 const fragment=document.createDocumentFragment();
 visible.forEach(t=>{
  const article=document.createElement("article");
  article.className="template";article.dataset.type=t.tier;article.dataset.name=t.name.toLowerCase();
  article.innerHTML='<span class="card-tier-badge '+t.tier+'">'+(t.tier==="luxury"?"LUXURY · PREMIUM":"NORMAL COLLECTION")+'</span><button class="favorite" aria-label="Save design">♡</button><button class="template-art generated-art" data-id="'+t.id+'" style="--art-bg:'+t.bg+';--art-ink:'+t.ink+';--art-text:'+t.text+'"><span class="art-kicker">'+safe(t.kicker)+'</span><span class="art-flower">'+t.motif+'</span><strong>'+safe(t.name)+'</strong><span class="art-date">18 · 04 · 2027</span><span class="art-city">KARACHI · PAKISTAN</span><span class="art-number">'+(t.number||String(t.id).padStart(2,"0"))+'</span></button><div class="template-info"><div><small>'+(categoryNames[t.category]||t.category||"CELEBRATION").toUpperCase()+' · '+(t.tier==="luxury"?"LUXURY":"NORMAL")+'</small><h3>'+safe(t.name)+'</h3></div><button class="preview-link" data-id="'+t.id+'">OPEN INVITE ↗</button><button class="personalise-link">PERSONALISE ✦</button></div>';
  fragment.appendChild(article);
 });
 grid.replaceChildren(fragment);
 grid.querySelectorAll(".favorite").forEach((b,i)=>{
  const t=visible[i],key="sm-fav-100-"+t.id;
  b.textContent=localStorage.getItem(key)==="1"?"♥":"♡";
  b.classList.toggle("saved",b.textContent==="♥");
  b.addEventListener("click",e=>{e.stopPropagation();const v=b.classList.toggle("saved");b.textContent=v?"♥":"♡";localStorage.setItem(key,v?"1":"0")});
 });
 if(!galleryLoadMore){
  galleryLoadMore=document.createElement("button");
  galleryLoadMore.id="gallery-load-more";galleryLoadMore.className="btn btn-dark";
  galleryLoadMore.type="button";galleryLoadMore.textContent="LOAD MORE DESIGNS";
  galleryLoadMore.style.cssText="display:block;margin:32px auto 0";
  galleryLoadMore.addEventListener("click",()=>{galleryVisibleCount+=20;renderGallery()});
  grid.insertAdjacentElement("afterend",galleryLoadMore);
 }
 galleryLoadMore.hidden=visible.length>=items.length;
 const allCount=$( ".filters [data-filter=all] small" );if(allCount)allCount.textContent=String(allTemplates.length);
}
let galleryLoadMore=null;

function filterGallery(){const q=$("#template-search")?.value.trim().toLowerCase()||"";galleryFilteredTemplates=allTemplates.filter(t=>(activeFilter==="all"||t.tier===activeFilter)&&t.name.toLowerCase().includes(q));galleryVisibleCount=20;renderGallery();$(".no-results").hidden=galleryFilteredTemplates.length>0}
renderGallery();
grid?.addEventListener("click",e=>{
 const card=e.target.closest(".template");if(!card||e.target.closest(".favorite"))return;
 const id=Number(card.querySelector("[data-id]")?.dataset.id),t=allTemplates.find(x=>x.id===id);if(!t)return;
 if(e.target.closest(".personalise-link"))openEditor(t);
 else if(e.target.closest(".template-art,.preview-link,.template"))openExperience(t);
});

$(".filters")?.addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;activeFilter=b.dataset.filter;$$(".filter").forEach(x=>{const on=x===b;x.classList.toggle("active",on);x.setAttribute("aria-pressed",String(on))});filterGallery()});
$$(".filter").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.filter==="all")));
$("#template-search")?.addEventListener("input",filterGallery);

$$("[data-occasion-template]").forEach(b=>b.addEventListener("click",()=>{const t=festiveTemplates.find(x=>x.id===Number(b.dataset.occasionTemplate));if(!t)return;const field=$("#occasion");if(field){let option=[...field.options].find(o=>o.value===t.greeting);if(!option){option=new Option(t.greeting,t.greeting);field.add(option)}field.value=t.greeting}openExperience(t)}));
/* Custom invitation form — add separate bride/groom, contact and map fields */
const editor=$("#editor"),designPreview=$("#design-preview");
const form= $(".editor-form");
const occasionLabel=$("#occasion")?.closest("label");
if(occasionLabel){
 const add=(id,label,placeholder,type="text")=>{const l=document.createElement("label");l.innerHTML=safe(label)+'<input id="'+id+'" type="'+type+'" placeholder="'+safe(placeholder)+'">';occasionLabel.before(l)};
 add("bride-name","Bride's name","Bride's full name");
 add("groom-name","Groom's name","Groom's full name");
 add("contact-number","Contact / WhatsApp number","+92 300 1234567","tel");
 add("map-link","Google Maps pin link","Paste Google Maps share link","url");
 const oldName=$("#names")?.closest("label");if(oldName)oldName.hidden=true;
 const venue=$("#venue");if(venue)venue.placeholder="Full hall / venue name and address";
}
const designSelect=$("#design");
if(designSelect){designSelect.innerHTML="";allTemplates.forEach(t=>{const o=document.createElement("option");o.value=t.id;o.textContent=t.name;designSelect.appendChild(o)})}
function currentData(){
 const bride=$("#bride-name")?.value.trim(),groom=$("#groom-name")?.value.trim();
 return {bride,groom,names:[bride,groom].filter(Boolean).join(" & ")||$("#names")?.value.trim()||"Your names",occasion:$("#occasion")?.value||"Wedding",date:$("#event-date")?.value||"",time:$("#event-time")?.value||"",venue:$("#venue")?.value.trim()||"",message:$("#message")?.value.trim()||"",phone:$("#contact-number")?.value.trim()||"",map:$("#map-link")?.value.trim()||"",template:allTemplates[(Number($("#design")?.value)||1)-1]||allTemplates[0]};
}
function prettyDate(d){return d?new Date(d+"T12:00:00").toLocaleDateString("en-PK",{weekday:"long",day:"numeric",month:"long",year:"numeric"}).toUpperCase():"DATE TO BE ANNOUNCED"}
function updatePreview(){
 const d=currentData(),card=$("#live-card");if(!card)return;
 card.className="preview-card generated-art";card.style.setProperty("--art-bg",d.template.bg);card.style.setProperty("--art-ink",d.template.ink);card.style.setProperty("--art-text",d.template.text);
 $("#live-names").textContent=d.names;$("#live-date").textContent=prettyDate(d.date);$("#live-time").textContent=d.time?new Date("1970-01-01T"+d.time).toLocaleTimeString("en-PK",{hour:"numeric",minute:"2-digit"}).toUpperCase():"TIME TO BE ANNOUNCED";
 $("#live-venue").textContent=d.venue.toUpperCase()||"VENUE TO BE ANNOUNCED";$("#live-message").textContent=d.message;
}
function openEditor(template){if(template)$("#design").value=String(template.id);updatePreview();editor.showModal()}
$$("[data-open-editor]").forEach(b=>b.addEventListener("click",()=>openEditor(allTemplates[0])));
$$("[data-close]").forEach(b=>b.addEventListener("click",()=>b.closest("dialog").close()));
[editor,designPreview].forEach(d=>d?.addEventListener("click",e=>{if(e.target===d)d.close()}));
["#design","#bride-name","#groom-name","#names","#occasion","#event-date","#event-time","#venue","#message","#contact-number","#map-link"].forEach(s=>$(s)?.addEventListener("input",updatePreview));
/* Package buttons are handled by the hybrid order form below. */
function ensureExperience(){
 let layer=$("#invite-experience");if(layer)return layer;
 if(!$("#shadi-keyhole-demo-css")){
  const st=document.createElement("style");st.id="shadi-keyhole-demo-css";st.textContent=`
  .entrance-keyhole-chandelier .curtain-scene{background:radial-gradient(ellipse at 50% 42%,#dcecff 0%,#a9c9ef 48%,#789ac8 100%)!important;overflow:hidden}
  .entrance-keyhole-chandelier .curtain-left,.entrance-keyhole-chandelier .curtain-right{opacity:0!important}
  .entrance-keyhole-chandelier .curtain-centre{position:relative;z-index:3;background:transparent!important}
  .entrance-keyhole-chandelier .curtain-emblem{width:116px;height:154px;margin:0 auto 28px;border:2px solid #d8b46b;border-radius:58px 58px 48px 48px;background:linear-gradient(145deg,#fff9e9,#d6b56e);color:#9b7135;display:grid;place-items:center;font-size:0;box-shadow:0 0 0 8px #ffffff55,0 16px 35px #253e6555;position:relative;animation:keyholeGlow 3s ease-in-out infinite}
  .entrance-keyhole-chandelier .curtain-emblem:before{content:"";width:26px;height:26px;border-radius:50%;background:#233b60;position:absolute;top:43px;box-shadow:0 0 0 5px #e8d39f}
  .entrance-keyhole-chandelier .curtain-emblem:after{content:"";position:absolute;top:67px;width:17px;height:40px;background:#233b60;clip-path:polygon(20% 0,80% 0,100% 100%,0 100%)}
  .entrance-keyhole-chandelier .curtain-centre:after{content:"🗝";position:absolute;left:calc(50% + 60px);top:90px;font-size:50px;filter:drop-shadow(0 8px 5px #31415c66);transform:rotate(-28deg);animation:goldKeyTurn 2.6s ease-in-out infinite}
  .entrance-keyhole-chandelier.curtains-open .curtain-emblem{animation:lockReveal 1.3s forwards}
  .entrance-keyhole-chandelier .curtain-centre h2{color:#233b60!important;font-family:Georgia,serif}
  .entrance-keyhole-chandelier .curtain-centre p{color:#536b8c!important;letter-spacing:3px}
  .entrance-keyhole-chandelier #curtain-open{background:#233b60!important;color:#fff!important;border:1px solid #e3c57f!important;border-radius:2px;padding:15px 24px;box-shadow:0 8px 24px #233b6040}
  .entrance-keyhole-chandelier .welcome-scene{background:radial-gradient(ellipse at top,#d9e9fb,#829fca)!important;color:#263d62}
  .entrance-keyhole-chandelier .welcome-seal{color:#d8b46b;font-size:72px;text-shadow:0 4px 12px #435b7d55}
  .entrance-keyhole-chandelier .final-invite{background:linear-gradient(145deg,#e8f1fb,#a9c4e7)!important}
  .entrance-keyhole-chandelier .final-card{background:linear-gradient(160deg,#fffdf6,#e5d7bb)!important;color:#263d62!important;border:1px solid #d8b46b;box-shadow:0 24px 80px #233b6055}
  @keyframes keyholeGlow{50%{box-shadow:0 0 0 12px #ffffff66,0 18px 42px #253e6577}}
  @keyframes goldKeyTurn{0%,100%{transform:translateY(0) rotate(-28deg)}50%{transform:translateY(-8px) rotate(8deg)}}
  @keyframes lockReveal{to{transform:scale(1.25);opacity:0;filter:blur(8px)}}
  @media(prefers-reduced-motion:reduce){.entrance-keyhole-chandelier *{animation:none!important;transition:none!important}}
  `;document.head.appendChild(st);
 }

 layer=document.createElement("div");layer.id="invite-experience";layer.className="invite-experience";layer.innerHTML='<button class="experience-close" aria-label="Close">×</button><section class="curtain-scene"><div class="curtain curtain-left"></div><div class="curtain curtain-right"></div><div class="curtain-centre"><div class="curtain-emblem">✦</div><p>AN INVITATION FROM THE HEART</p><h2>You are cordially invited</h2><button id="curtain-open">OPEN THE CURTAINS ↗</button></div></section><section class="welcome-scene" hidden><p class="experience-kicker">A BEAUTIFUL MOMENT AWAITS</p><div class="welcome-seal">✧</div><h2>We have been<br><em>waiting for you.</em></h2><p>Come, be a part of our happiness.</p><button id="proceed-invite">PLEASE PROCEED ↗</button></section><section class="final-invite" hidden><div class="final-card"><p class="final-kicker">TOGETHER WITH THEIR FAMILIES</p><div class="final-flower">❀</div><p class="final-sub">REQUEST THE PLEASURE OF YOUR COMPANY</p><h2 id="final-couple">Bride & Groom</h2><div class="final-divider">✦</div><p id="final-occasion">WEDDING CELEBRATION</p><p id="final-date">DATE</p><p id="final-time">TIME</p><p id="final-venue">VENUE</p><a id="final-map" target="_blank" rel="noopener" hidden>⌖ OPEN VENUE PIN IN MAPS</a><p id="final-message"></p><p id="final-contact"></p><div class="final-actions"><button id="final-share">SHARE ON WHATSAPP ↗</button><button id="final-print">SAVE / PRINT CARD</button></div><small>MADE WITH LOVE · SHADI MUBARAK</small></div></section>';
 document.body.appendChild(layer);
 layer.querySelector(".experience-close").addEventListener("click",()=>{layer.classList.remove("show");setTimeout(()=>layer.remove(),500)});
 layer.querySelector("#curtain-open").addEventListener("click",()=>{layer.classList.add("curtains-open");const mode=layer.dataset.entrance||"curtain";const delay=mode==="phone"?1050:1350;setTimeout(()=>{layer.querySelector(".curtain-scene").hidden=true;layer.querySelector(".welcome-scene").hidden=false},delay)});
 layer.querySelector("#proceed-invite").addEventListener("click",()=>{layer.querySelector(".welcome-scene").hidden=true;layer.querySelector(".final-invite").hidden=false});
 return layer;
}
let activeInvite=null;
function openExperience(template){
 activeInvite={...currentData(),template:template||currentData().template};
 const layer=ensureExperience();layer.classList.remove("curtains-open");layer.querySelector(".curtain-scene").hidden=false;layer.querySelector(".welcome-scene").hidden=true;layer.querySelector(".final-invite").hidden=true;
 const t=activeInvite.template;
 const modes=["curtain","door","window","wardrobe","phone"];
 const mode=t.entrance||(t.id===1?"keyhole-chandelier":modes[(t.id-1)%modes.length]);
 layer.dataset.entrance=mode;
 layer.classList.remove("entrance-open","entrance-curtain","entrance-door","entrance-window","entrance-wardrobe","entrance-phone","entrance-star","entrance-moon","entrance-star-curtain","entrance-moon-stars","entrance-madinah","entrance-diya","entrance-keyhole-chandelier");
 layer.classList.add("entrance-"+mode);
 const scene=layer.querySelector(".curtain-scene");
 /* Set the palette on the parent overlay so all three reveal stages inherit it */
 layer.style.setProperty("--theme-bg",t.base||"#f7edda");
 layer.style.setProperty("--theme-ink",t.ink);
 layer.style.setProperty("--theme-text",t.text);
 scene.style.setProperty("--theme-bg",t.base||"#f7edda");
 scene.style.setProperty("--theme-ink",t.ink);
 scene.style.setProperty("--theme-text",t.text);
 layer.querySelector(".welcome-scene").style.setProperty("--theme-bg",t.base||"#f7edda");
 layer.querySelector(".welcome-scene").style.setProperty("--theme-ink",t.ink);
 layer.querySelector(".welcome-scene").style.setProperty("--theme-text",t.text);
 layer.querySelector(".final-invite").style.setProperty("--theme-bg",t.base||"#f7edda");
 layer.querySelector(".final-invite").style.setProperty("--theme-ink",t.ink);
 layer.querySelector(".final-invite").style.setProperty("--theme-text",t.text);
 scene.style.setProperty("--curtain-color",t.text);
 scene.style.background=t.bg;
 layer.querySelector(".curtain-left").style.background="linear-gradient(90deg, "+t.text+", "+t.ink+")";
 layer.querySelector(".curtain-right").style.background="linear-gradient(90deg, "+t.ink+", "+t.text+")";
 layer.querySelector(".curtain-emblem").textContent=t.motif;
 layer.querySelector(".final-flower").textContent=t.motif;
 layer.querySelector(".final-kicker").textContent=t.kicker.toUpperCase();
 layer.querySelector(".final-sub").textContent=t.name.toUpperCase()+" · A PERSONAL INVITATION";
 layer.querySelector(".curtain-centre h2").textContent=({curtain:"A celebration awaits",door:"A beautiful day is behind these doors",window:"A lovely moment is waiting",wardrobe:"Open the doors to our celebration","phone":"A special invitation for you","keyhole-chandelier":"A little key to a beautiful celebration"})[mode]||t.greeting||"A special celebration awaits";
 layer.querySelector("#curtain-open").textContent=({curtain:"OPEN THE CURTAINS ↗",door:"OPEN THE DOORS ↗",window:"OPEN THE WINDOW ↗",wardrobe:"OPEN THE ROYAL DOORS ↗",phone:"UNLOCK INVITATION ↗",star:"OPEN THE STAR ✦",moon:"OPEN THE CRESCENT ☾","star-curtain":"OPEN THE STAR CURTAINS ✧","moon-stars":"OPEN THE MOON GATE ☾",madinah:"OPEN THE MADINAH GATE ☪",diya:"LIGHT THE DIYA 🪔"})[mode]||"OPEN THE INVITATION ↗";
 layer.querySelector(".final-card").style.background=t.bg;
 layer.querySelector(".final-card").style.color=t.text;
 layer.querySelector(".final-card").style.setProperty("--art-bg",t.bg);
 layer.querySelector(".final-card").style.setProperty("--art-ink",t.ink);
 layer.querySelector(".final-card").style.setProperty("--art-text",t.text);
 layer.querySelector(".final-invite").style.background=t.bg;
 const openFinal=()=>{const d=activeInvite;layer.querySelector("#final-couple").textContent=d.names;layer.querySelector("#final-couple").style.color=t.ink;layer.querySelector("#final-occasion").textContent=d.occasion.toUpperCase()+" CELEBRATION";layer.querySelector("#final-date").textContent=prettyDate(d.date);layer.querySelector("#final-time").textContent=d.time?new Date("1970-01-01T"+d.time).toLocaleTimeString("en-PK",{hour:"numeric",minute:"2-digit"}).toUpperCase():"TIME TO BE ANNOUNCED";layer.querySelector("#final-venue").textContent=d.venue||"VENUE DETAILS TO BE ANNOUNCED";layer.querySelector("#final-message").textContent=d.message;layer.querySelector("#final-contact").textContent=d.phone?"CONTACT / WHATSAPP: "+d.phone:"";const map=layer.querySelector("#final-map");if(d.map){map.href=d.map;map.hidden=false}else if(d.venue){map.href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(d.venue);map.hidden=false}else map.hidden=true;layer.querySelector(".final-card").style.setProperty("--art-bg",t.bg);layer.querySelector(".final-card").style.setProperty("--art-ink",t.ink);layer.querySelector(".final-card").style.setProperty("--art-text",t.text)};
 layer.querySelector("#proceed-invite").onclick=()=>{layer.querySelector(".welcome-scene").hidden=true;layer.querySelector(".final-invite").hidden=false;openFinal()};
 layer.querySelector("#final-share").onclick=()=>{layer.classList.remove("show");openOrder(undefined,activeInvite.template);};
 layer.querySelector("#final-print").onclick=()=>printInvitation("experience");
 layer.removeAttribute("hidden");
 layer.hidden=false;
 layer.style.setProperty("display","block","important");
 layer.style.setProperty("position","fixed","important");
 layer.style.setProperty("inset","0","important");
 layer.style.setProperty("z-index","2147483647","important");
 layer.classList.add("show");
 window.scrollTo({top:0,behavior:"instant"});
}
$("#share-whatsapp")?.addEventListener("click",()=>{const d=currentData();openOrder(undefined,d.template);});
$("#open-premium-demo")?.addEventListener("click",()=>openExperience(allTemplates[0]));
function printInvitation(){
 const layer=$("#invite-experience");
 if(!layer) return;
 layer.querySelector(".curtain-scene").hidden=true;
 layer.querySelector(".welcome-scene").hidden=true;
 layer.querySelector(".final-invite").hidden=false;
 document.body.classList.add("print-experience");
 const cleanup=()=>{document.body.classList.remove("print-experience");window.removeEventListener("afterprint",cleanup);};
 window.addEventListener("afterprint",cleanup);
 setTimeout(cleanup,60000);
 setTimeout(()=>window.print(),250);
}
$("#print-invite")?.addEventListener("click",()=>{updatePreview();window.print()});
/* Launch the full curtain experience from the editor after the invitation is personalised */
if(!$("#launch-invite")){const launch=document.createElement("button");launch.id="launch-invite";launch.className="btn btn-dark";launch.textContent="PREVIEW FULL INVITATION EXPERIENCE ↗";$(".editor-actions")?.appendChild(launch);launch.addEventListener("click",()=>{const d=currentData();editor.close();openExperience(d.template)})}



/* Hybrid order request — customer submits details, owner verifies payment and approves */
const orderDialog=$("#order-dialog");
const orderForm=$("#order-form");
const orderMessage=$("#order-message");
function openOrder(packageId, template){
  if(!orderDialog || !orderForm) return;
  if(packageId) orderForm.elements.packageId.value=packageId;
  if(template){orderForm.elements.templateId.value=template.name;orderForm.elements.packageId.value=template.tier||"normal";}
  else if(!orderForm.elements.templateId.value) orderForm.elements.templateId.value=currentData().template.name;
  const d=currentData();
  if(!orderForm.elements.brideName.value) orderForm.elements.brideName.value=d.bride||"";
  if(!orderForm.elements.groomName.value) orderForm.elements.groomName.value=d.groom||"";
  if(!orderForm.elements.eventDate.value) orderForm.elements.eventDate.value=d.date||"";
  if(!orderForm.elements.eventTime.value) orderForm.elements.eventTime.value=d.time||"";
  if(!orderForm.elements.venue.value) orderForm.elements.venue.value=d.venue||"";
  orderMessage.textContent="";
  orderDialog.showModal();
}
$$("[data-package]").forEach(b=>b.addEventListener("click",()=>openOrder(b.dataset.package.toLowerCase())));
$$("[data-order-open]").forEach(b=>b.addEventListener("click",()=>openOrder()));
const paymentSelect=orderForm?.elements.paymentMethod;
function updatePaymentInstructions(){
 const chosen=paymentSelect ? paymentSelect.value : "jazzcash";
 document.querySelectorAll("#payment-instructions [data-payment-info]").forEach(el=>{
  const active=el.getAttribute("data-payment-info")===chosen;
  el.hidden=!active;
  el.style.display=active ? "block" : "none";
 });
}
paymentSelect?.addEventListener("change",updatePaymentInstructions);
paymentSelect?.addEventListener("input",updatePaymentInstructions);
updatePaymentInstructions();
document.querySelectorAll(".copy-payment").forEach(btn=>btn.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(btn.dataset.copy);const old=btn.textContent;btn.textContent="COPIED ✓";setTimeout(()=>btn.textContent=old,1600)}catch{btn.textContent=btn.dataset.copy}}));
$("#order-form")?.addEventListener("submit",async e=>{
  e.preventDefault();
  const submit=orderForm.querySelector('[type="submit"]');
  submit.disabled=true;submit.textContent="SUBMITTING…";
  orderMessage.textContent="Sending your order request securely…";
  try{
  const fd=new FormData(orderForm),data=Object.fromEntries(fd.entries());
  const slip=orderForm.elements.paymentSlip?.files?.[0];
  if(!slip) throw new Error("Please upload your payment receipt screenshot before submitting.");
  if(slip){
    if(!["image/jpeg","image/png","image/webp"].includes(slip.type)) throw new Error("Please upload a JPG, PNG or WebP screenshot.");
    if(slip.size>8*1024*1024) throw new Error("Screenshot must be smaller than 8 MB.");
    data.paymentSlip=await new Promise((resolve,reject)=>{
      const img=new Image(),url=URL.createObjectURL(slip);
      img.onload=()=>{const scale=Math.min(1,1200/Math.max(img.width,img.height)),canvas=document.createElement("canvas");canvas.width=Math.round(img.width*scale);canvas.height=Math.round(img.height*scale);canvas.getContext("2d").drawImage(img,0,0,canvas.width,canvas.height);URL.revokeObjectURL(url);resolve(canvas.toDataURL("image/jpeg",0.68).split(",")[1]);};
      img.onerror=()=>{URL.revokeObjectURL(url);reject(new Error("Could not read that screenshot. Please choose another image."));};img.src=url;
    });
  }else data.paymentSlip="";
  if(data.paymentSlip && data.paymentSlip.length>1400000) throw new Error("Compressed screenshot is too large. Please upload a smaller image.");
  data.language=document.documentElement.lang||"en";
    const response=await fetch("/api/orders",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(data)});
    const result=await response.json();
    if(!response.ok) throw new Error(result.error||"Could not submit your order.");
    orderMessage.innerHTML="Order received! <strong>"+safe(result.orderNumber)+"</strong><br>Your receipt is submitted for manual review. <a href=\"/track\" class=\"order-track-now\">TRACK THIS ORDER ↗</a><br><small>Use your order number and checkout WhatsApp number to check progress.</small>";
    orderForm.reset();
    updatePaymentInstructions();
    orderForm.elements.country.value="Pakistan";
    orderForm.elements.currency.value="PKR";
  }catch(err){
    orderMessage.textContent=(err.message||"Order service is being configured.")+" You can contact us on WhatsApp for now.";
  }finally{
    submit.disabled=false;submit.textContent="SUBMIT ORDER REQUEST ↗";
  }
});
