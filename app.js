const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$("#year").textContent=new Date().getFullYear();
const nav=$(".nav"),menu=$(".menu-toggle");menu.addEventListener("click",()=>{nav.classList.toggle("open");menu.textContent=nav.classList.contains("open")?"×":"☰"});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
let activeFilter="all";function filterTemplates(){const q=$("#template-search").value.trim().toLowerCase();let count=0;$$(".template").forEach(card=>{const show=(activeFilter==="all"||card.dataset.type===activeFilter)&&card.dataset.name.toLowerCase().includes(q);card.hidden=!show;if(show)count++});$(".no-results").hidden=count>0}
$$(".filter").forEach(btn=>btn.addEventListener("click",()=>{activeFilter=btn.dataset.filter;$$(".filter").forEach(b=>b.classList.toggle("active",b===btn));filterTemplates()}));$("#template-search").addEventListener("input",filterTemplates);
$$(".favorite").forEach((btn,i)=>{const key="sm-favorite-"+i;btn.classList.toggle("saved",localStorage.getItem(key)==="1");btn.textContent=btn.classList.contains("saved")?"♥":"♡";btn.addEventListener("click",()=>{const saved=btn.classList.toggle("saved");btn.textContent=saved?"♥":"♡";localStorage.setItem(key,saved?"1":"0")})});
const editor=$("#editor"),designPreview=$("#design-preview");function openEditor(name){if(name)$("#design").value=name;updatePreview();editor.showModal()}$$("[data-open-editor]").forEach(b=>b.addEventListener("click",()=>openEditor()));$$("[data-close]").forEach(b=>b.addEventListener("click",()=>b.closest("dialog").close()));[editor,designPreview].forEach(d=>d.addEventListener("click",e=>{if(e.target===d)d.close()}));
const themeMap={"Royal Heirloom":"art-royal","Ivory Garden":"art-garden","The Nikkah Edit":"art-nikkah","Mehndi Raat":"art-mehndi","The Promise":"art-promise","Midnight Royal":"art-midnight","Golden Hour":"art-golden","Blush Romance":"art-blush"};
const designNames=["Royal Heirloom","Ivory Garden","The Nikkah Edit","Mehndi Raat","The Promise","Midnight Royal","Golden Hour","Blush Romance"];
function updatePreview(){const name=$("#design").value,card=$("#live-card");card.className="preview-card "+themeMap[name];$("#sample-card").className="sample-card "+themeMap[name];const names=$("#names").value.trim()||"Your names";const heading=$("#card-heading").value.trim()||names;$("#live-card").style.removeProperty("background");$("#live-card").style.removeProperty("color");$("#live-names").textContent=heading;$("#live-names").textContent=names;$("#live-names").innerHTML=escapeHTML(names).replace(/ &amp; /g,' <i>&</i> ');const date=$("#event-date").value;$("#live-date").textContent=date?new Date(date+"T12:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}).toUpperCase():"DATE TO BE ANNOUNCED";$("#live-time").textContent=$("#event-time").value?new Date("1970-01-01T"+$("#event-time").value).toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"}).toUpperCase():"TIME TO BE ANNOUNCED";const venue=$("#venue").value.trim(),address=$("#venue-address").value.trim();$("#live-venue").textContent=(venue?venue.toUpperCase():"VENUE TO BE ANNOUNCED")+(address?" · "+address.toUpperCase():"");$("#live-venue").href=address?"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent((venue+" "+address).trim()):venue?"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(venue):"#";$("#live-venue").style.color="inherit";$("#live-venue").style.textDecoration="underline";$("#live-message").textContent=$("#message").value.trim();$("#sample-title").textContent=names;$("#sample-name").textContent=name}
function escapeHTML(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
["#design","#names","#card-heading","#occasion","#event-date","#event-time","#venue","#venue-address","#message"].forEach(s=>$(s).addEventListener("input",updatePreview));$("#use-design").addEventListener("click",()=>{designPreview.close();openEditor($("#design").value)});
function inviteMessage(){const names=$("#names").value.trim()||"Our celebration",date=$("#event-date").value||"To be announced",time=$("#event-time").value||"To be announced",venue=$("#venue").value.trim()||"To be announced",address=$("#venue-address").value.trim(),map=address?"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(venue+" "+address):"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(venue),message=$("#message").value.trim(),design=$("#design").value;return "Assalam-o-Alaikum! You are invited to "+names+".\nOccasion: "+$("#occasion").value+"\nDate: "+date+"\nTime: "+time+"\nVenue: "+venue+"\nAddress: "+address+"\nMap: "+map+"\nMessage: "+message+"\nInvitation style: "+design+"\n\nMade with Shadi Mubarak."}
$("#share-whatsapp").addEventListener("click",()=>{const url="https://wa.me/?text="+encodeURIComponent(inviteMessage());window.open(url,"_blank","noopener")});$("#print-invite").addEventListener("click",()=>{updatePreview();window.print()});
$$("[data-package]").forEach(btn=>btn.addEventListener("click",()=>{openEditor();$("#message").value="I am interested in the "+btn.dataset.package+" package.";updatePreview()}));
const customColor=$("#custom-color"),entranceStyle=$("#entrance-style"),entry=$("#royal-entry");
function applyCustom(){const color=customColor.value;$("#live-card").style.background=color;$("#live-card").style.color="#fff8ec";$("#live-card").style.setProperty("--theme-color",color)}
customColor.addEventListener("input",applyCustom);
$("#open-entrance").addEventListener("click",()=>{updatePreview();$("#entry-names").textContent=$("#card-heading").value.trim()||$("#names").value.trim()||"Your names";entry.dataset.entrance=entranceStyle.value;entry.className="royal-entry active";entry.setAttribute("aria-hidden","false");requestAnimationFrame(()=>requestAnimationFrame(()=>entry.classList.add("opened")));});
$("#close-entry").addEventListener("click",()=>{entry.classList.remove("opened");setTimeout(()=>{entry.classList.remove("active");entry.setAttribute("aria-hidden","true")},1500)});
$("#enter-celebration").addEventListener("click",()=>{entry.classList.remove("opened");setTimeout(()=>{entry.classList.remove("active");entry.setAttribute("aria-hidden","true")},1500)});

/* === Premium collection + working personalisation enhancements === */
const extraTemplateNames=[
"Ruby Empress","Mughal Noor","The Velvet Vow","Palace Promise","Rosewater Royale","Emerald Dynasty","Sapphire Soiree","Pearl Pavilion","Golden Minaret","Ivory Majesty",
"Crimson Romance","The Maharani Edit","Noor-e-Nikkah","Jashn-e-Bahar","Mehfil-e-Ishq","The Royal Baraat","Shaam-e-Mehndi","Sunehri Raat","The Walima Story","Moonlit Nikah",
"Celestial Vows","Opal Garden","Blush Royale","Aurum Luxe","The Grand Affair","Velvet Bloom","Regal Rose","The Imperial","Jade Palace","Champagne Dreams",
"Midnight Garden","Rose Gold Reverie","The Heritage Edit","Pearl & Petals","Golden Arch","The Enchanted Door","Starlit Promise","The Crown Collection","Desert Rose","Mosaic Majesty",
"Mehndi Mosaic","Dholki Nights","Henna & Harmony","Marigold Magic","Saffron Celebration","The Festive Edit","Garden of Noor","The Nikkah Garden","Baraat-e-Shan","Walima Royale",
"Modern Muse","Noir Elegance","Black Tie Love","Glasshouse Gold","Digital Dynasty","Aurora Vows","Chrome Romance","The Minimalist","Silk & Stone","Eternal Glow",
"Pastel Reverie","Lavender Lane","Sage Serenity","Coral Kiss","Peach Palace","Blue Jasmine","The Floral Chapter","Petal Promise","The Secret Garden","Luxe Botanica",
"Birthday Soiree","Golden Birthday","Little Star","The Celebration Edit","Candlelight Wishes","Confetti Royale","Sweet Seventeen","A Toast to You","The Milestone","Birthday Bloom",
"Engagement Elegance","The Promise Ring","Forever Begins","Two Souls","A New Chapter","The Yes Moment","Love in Bloom","Together Always","The First Dance","Ever After"
];
const paletteSets=[
["#f4e6c9","#70442d"],["#321323","#e7c98c"],["#e7d7d0","#713d49"],["#d9e0cf","#365447"],["#24324a","#e8d6ad"],["#b9a0c5","#422a53"],["#c87952","#fff0d8"],["#e8d8b8","#5c3526"],["#263e39","#e2c58e"],["#eee9df","#7a5360"],["#7a1830","#f3d9ae"],["#d2c0a0","#4c392b"]
];
const categoryCycle=["wedding","nikah","mehndi","wedding","engagement","wedding","birthday","wedding","nikah","mehndi"];
const allTemplateMeta={};
designNames.forEach((n,i)=>allTemplateMeta[n]={palette:paletteSets[i%paletteSets.length],type:document.querySelector('[data-name="'+n+'"]')?.dataset.type||"wedding"});
extraTemplateNames.forEach((name,i)=>{
 const type=categoryCycle[i%categoryCycle.length],p=paletteSets[i%paletteSets.length],id="sm-extra-"+(i+9);
 allTemplateMeta[name]={palette:p,type};
 const card=document.createElement("article");card.className="template";card.dataset.type=type;card.dataset.name=name;
 const art=document.createElement("button");art.type="button";art.className="template-art";art.dataset.template=name;
 art.style.background="radial-gradient(ellipse at 50% 35%,"+p[0]+", "+p[0]+" 45%, "+p[1]+" 140%)";art.style.color=p[1];
 const kicker=document.createElement("span");kicker.className="art-kicker";kicker.textContent=type==="nikah"?"A BLESSED BEGINNING":type==="mehndi"?"A NIGHT OF CELEBRATION":type==="birthday"?"YOU ARE INVITED":"TOGETHER WITH THEIR FAMILIES";
 const flower=document.createElement("span");flower.className="art-flower";flower.textContent=["✧","❀","❧","✿","♛"][i%5];
 const title=document.createElement("strong");title.textContent=name;
 const date=document.createElement("span");date.className="art-date";date.textContent=type==="birthday"?"A DAY TO REMEMBER":"SAVE THE DATE";
 const city=document.createElement("span");city.className="art-city";city.textContent="KARACHI · PAKISTAN";
 art.append(kicker,flower,title,date,city);
 const fav=document.createElement("button");fav.className="favorite";fav.type="button";fav.setAttribute("aria-label","Save design");fav.textContent="♡";
 const info=document.createElement("div");info.className="template-info";
 const left=document.createElement("div");const small=document.createElement("small");small.textContent=type.toUpperCase()+" · SIGNATURE COLLECTION";const h=document.createElement("h3");h.textContent=name;left.append(small,h);
 const preview=document.createElement("button");preview.className="preview-link";preview.type="button";preview.dataset.template=name;preview.textContent="VIEW DESIGN ↗";info.append(left,preview);
 card.append(fav,art,info);document.querySelector(".template-grid").append(card);
 const opt=document.createElement("option");opt.textContent=name;$("#design").append(opt);
});
$("#design").addEventListener("change",()=>{updatePreview();});
const totalDesigns=designNames.length+extraTemplateNames.length;
const countLabel=document.querySelector('[data-filter="all"] small');if(countLabel)countLabel.textContent=String(totalDesigns).padStart(3,"0");
function updatePreview(){
 const chosen=$("#design").value,meta=allTemplateMeta[chosen],heading=$("#card-heading").value.trim()||$("#names").value.trim()||"Your names";
 $("#live-names").textContent=heading;
 $("#live-names").innerHTML=escapeHTML(heading).replace(/ &amp; /g,' <i>&</i> ');
 $("#sample-title").textContent=heading;
 if(meta){$("#live-card").style.background="radial-gradient(ellipse at 50% 35%,"+meta.palette[0]+","+meta.palette[0]+" 52%,"+meta.palette[1]+" 155%)";$("#live-card").style.color=meta.palette[1];$("#sample-card").style.background="radial-gradient(ellipse at 50% 35%,"+meta.palette[0]+","+meta.palette[0]+" 52%,"+meta.palette[1]+" 155%)";$("#sample-card").style.color=meta.palette[1];}
 const date=$("#event-date").value;
 $("#live-date").textContent=date?new Date(date+"T12:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}).toUpperCase():"DATE TO BE ANNOUNCED";
 $("#live-time").textContent=$("#event-time").value?new Date("1970-01-01T"+$("#event-time").value).toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"}).toUpperCase():"TIME TO BE ANNOUNCED";
 const venue=$("#venue").value.trim(),address=$("#venue-address").value.trim();
 $("#live-venue").textContent=(venue||"VENUE TO BE ANNOUNCED").toUpperCase()+(address?" · "+address.toUpperCase():"");
 $("#live-venue").href=(venue||address)?"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(venue+" "+address):"#";
 $("#live-message").textContent=$("#message").value.trim();$("#sample-name").textContent=chosen;
}
["#design","#names","#card-heading","#occasion","#event-date","#event-time","#venue","#venue-address","#message"].forEach(s=>$(s).addEventListener("input",updatePreview));
function launchTemplateExperience(name){
 $("#design").value=name;updatePreview();
 $("#entry-names").textContent=$("#names").value.trim()||"Your names";
 const meta=allTemplateMeta[name]||{};const entrance=meta.type==="nikah"?"door":meta.type==="mehndi"?"window":meta.type==="birthday"?"window":"curtain";entranceStyle.value=entrance;entry.dataset.entrance=entrance;entry.className="royal-entry active";entry.setAttribute("aria-hidden","false");
 requestAnimationFrame(()=>requestAnimationFrame(()=>entry.classList.add("opened")));
}
document.querySelector(".template-grid").addEventListener("click",e=>{
 const button=e.target.closest("[data-template]");if(!button)return;
 launchTemplateExperience(button.dataset.template);
});
$("#enter-celebration").addEventListener("click",()=>{
 const name=$("#design").value;entry.classList.remove("opened");
 setTimeout(()=>{entry.classList.remove("active");entry.setAttribute("aria-hidden","true");$("#sample-name").textContent=name;$("#sample-title").textContent=$("#names").value.trim()||"Your names";designPreview.showModal();},1500);
});
$("#use-design").addEventListener("click",()=>{designPreview.close();openEditor($("#design").value)});
/* Optional customer-provided soundtrack: never autoplay */
const musicPanel=document.createElement("section");musicPanel.className="music-panel";
musicPanel.innerHTML='<h3>Optional celebration music</h3><p>Upload an audio file you have permission to use. Music starts only when you press play.</p><input id="invite-music-file" type="file" accept="audio/*"><div class="music-controls"><button type="button" id="music-toggle">▶ PLAY MUSIC</button><small id="music-status">No music selected</small></div><audio id="invite-audio" loop></audio>';
document.querySelector(".editor-actions").before(musicPanel);
const musicFile=$("#invite-music-file"),audio=$("#invite-audio"),musicToggle=$("#music-toggle"),musicStatus=$("#music-status");
musicFile.addEventListener("change",()=>{const f=musicFile.files[0];if(!f)return;audio.src=URL.createObjectURL(f);musicStatus.textContent=f.name;musicToggle.textContent="▶ PLAY MUSIC";});
musicToggle.addEventListener("click",async()=>{if(!audio.src){musicStatus.textContent="Please select an audio file first";return;}if(audio.paused){try{await audio.play();musicToggle.textContent="Ⅱ PAUSE MUSIC";}catch(e){musicStatus.textContent="Tap play again to start music";}}else{audio.pause();musicToggle.textContent="▶ PLAY MUSIC";}});
/* Use each template's own palette for outer and inner card preview */
updatePreview();
