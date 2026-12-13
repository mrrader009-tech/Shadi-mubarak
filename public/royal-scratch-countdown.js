/* Shadi Mubarak — tactile gold scratch reveal, live wedding countdown and closing dua */
(() => {
  "use strict";
  const film = document.getElementById("film");
  const party = document.getElementById("party");
  if (!film || !party) return;

  const style = document.createElement("style");
  style.textContent = `
    .royal-reveal{width:min(520px,100%);margin:18px auto 4px;padding:15px 14px 16px;border:1px solid #d8b879;background:linear-gradient(145deg,#241522eF,#120b12f2);box-shadow:0 12px 35px #0008,inset 0 0 0 4px #d8b87918;text-align:center}
    .royal-reveal .rr-kicker{font:9px "DM Sans",sans-serif;letter-spacing:.28em;color:#e7c991}
    .royal-reveal h3{font:clamp(21px,4vw,29px) "Cormorant Garamond",serif;color:#f7e8c9;font-weight:600;margin:7px 0}
    .royal-reveal .rr-date{font:17px "Cormorant Garamond",serif;color:#e9cb91;margin:4px 0 10px}
    .royal-count{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin:10px auto 0;max-width:410px}
    .royal-count span{display:block;padding:9px 3px 7px;border:1px solid #b88c52;background:linear-gradient(145deg,#18201c,#0d1110);box-shadow:inset 0 0 14px #d3b07818}
    .royal-count b{display:block;font:clamp(21px,5vw,31px) "Cormorant Garamond",serif;color:#f1d49b;font-variant-numeric:tabular-nums}
    .royal-count small{display:block;font:8px "DM Sans",sans-serif;letter-spacing:.12em;color:#c9b18b;margin-top:2px}
    .royal-scratch{position:relative;width:min(390px,100%);height:66px;margin:12px auto 0;border:1px solid #f2d9a2;overflow:hidden;touch-action:none;border-radius:3px}
    .royal-scratch canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:crosshair}
    .royal-reveal:not(.is-revealed) #royalRevealDate,.royal-reveal:not(.is-revealed) #royalCountdown{filter:blur(7px);opacity:.12;user-select:none}\n    .royal-reveal .rr-hint{font:9px "DM Sans",sans-serif;letter-spacing:.12em;color:#d4c2a6;margin:7px 0 0}
    .royal-reveal.is-revealed .royal-scratch{display:none}
    .royal-dua{position:relative;z-index:8;display:block;clear:both;width:calc(100% - 28px);max-width:560px;box-sizing:border-box;margin:18px auto 82px;padding:18px 14px 22px;border:1px solid #d7b879;background:linear-gradient(145deg,#241522f5,#100910f7);box-shadow:inset 0 0 0 4px #d8b87918,0 10px 28px #0007;text-align:center;overflow:visible}
    .royal-dua .dua-ornament{color:#e6c58b;font-size:22px;letter-spacing:.4em}
    .royal-dua h3{font:italic 23px/1.25 "Cormorant Garamond",serif;color:#f3d9a6;margin:7px 0 12px}
    .royal-dua .dua-ar{display:block;direction:rtl;unicode-bidi:plaintext;font-family:"Noto Naskh Arabic","Amiri",serif;font-size:clamp(23px,6vw,30px);line-height:2.05;color:#ffe9bd;margin:8px auto 14px;overflow-wrap:anywhere}
    .royal-dua .dua-ur{display:block;direction:rtl;unicode-bidi:plaintext;font-family:"Noto Nastaliq Urdu","Noto Naskh Arabic",serif;font-size:clamp(19px,5vw,23px);line-height:2.15;color:#fff0d8;margin:10px auto;overflow-wrap:anywhere}
    .royal-dua p{font:clamp(16px,4.3vw,19px)/1.65 "Cormorant Garamond",serif;color:#fff0d8;margin:10px auto;max-width:490px}
    .royal-dua small{display:block;color:#d9bd8c;font:9px "DM Sans",sans-serif;letter-spacing:.16em;margin-top:12px}
    @media(max-width:560px){.royal-reveal{padding:12px 9px}.royal-count{gap:5px}.royal-count span{padding:8px 2px}.royal-count small{font-size:7px}.royal-dua{width:calc(100% - 24px);margin:14px auto 92px;padding:16px 12px 24px}.royal-dua h3{font-size:22px}.royal-dua .dua-ar{font-size:24px;line-height:2.15}.royal-dua .dua-ur{font-size:21px;line-height:2.2}}
  `;
  document.head.appendChild(style);

  // Keep long invitation scenes scrollable on small phones; bottom scene controls
  // must not cover the scratch card, family details, or the closing dua.
  const mobileLayout = document.createElement("style");
  mobileLayout.textContent = `
    .film.show .filmback{display:block;overflow-y:auto;overflow-x:hidden;box-sizing:border-box;height:100%;min-height:100%;padding:68px 12px calc(118px + env(safe-area-inset-bottom));-webkit-overflow-scrolling:touch;overscroll-behavior:contain}
    .film.show .copy{box-sizing:border-box;width:min(760px,100%);margin:0 auto;padding:clamp(14px,3vw,28px);min-height:0}
    .film.show .controls{position:fixed;bottom:env(safe-area-inset-bottom);z-index:30;padding:10px 4%;background:linear-gradient(transparent,#090509f5 35%)}
    .film.show .royal-reveal{margin-top:12px;margin-bottom:16px}
    .film.show .royal-dua{margin-top:14px;margin-bottom:26px;scroll-margin-bottom:24px}
    @media(max-width:560px){
      .film.show .filmback{padding-top:62px;padding-bottom:calc(135px + env(safe-area-inset-bottom))}
      .film.show .copy{padding:14px 12px}
      .film.show .copy h2{font-size:clamp(40px,11vw,64px);margin:13px 0}
      .film.show .copy p{font-size:18px;line-height:1.5}
      .film.show .meta{margin:12px auto}
      .film.show .royal-reveal{margin:10px auto 14px;padding:14px 9px}
      .film.show .royal-dua{width:100%;margin:12px auto 24px;padding:16px 12px 22px}
    }
  `;
  document.head.appendChild(mobileLayout);

  const themeStyle = document.createElement("style");
  themeStyle.textContent = `
    .film[data-skin="royal"]{--scene-ink:#f7e9d3;--scene-accent:#e5c18b;--scene-trim:#cda66a;--scene-panel:linear-gradient(145deg,#321522e8,#160b12ed);--scene-overlay:linear-gradient(135deg,#4a172b88,#12091066);--scene-radius:48% 48% 8px 8px;--scene-font:"Cormorant Garamond",serif}
    .film[data-skin="ivory"]{--scene-ink:#493b32;--scene-accent:#a9854c;--scene-trim:#d2b985;--scene-panel:linear-gradient(145deg,#fff8e9f2,#e8d8baf2);--scene-overlay:linear-gradient(135deg,#fff0d6aa,#9b815155);--scene-radius:8px;--scene-font:"Playfair Display",serif}
    .film[data-skin="emerald"]{--scene-ink:#eff7e9;--scene-accent:#c9d99a;--scene-trim:#b4c77c;--scene-panel:linear-gradient(145deg,#123d31eF,#081d19f2);--scene-overlay:linear-gradient(135deg,#0b563e99,#071b18aa);--scene-radius:22px 4px 22px 4px;--scene-font:"Cormorant Garamond",serif}
    .film[data-skin="noir"]{--scene-ink:#f0edf6;--scene-accent:#c8b9e7;--scene-trim:#9384b7;--scene-panel:linear-gradient(145deg,#171526f2,#080812f5);--scene-overlay:linear-gradient(135deg,#16122fbb,#03030a99);--scene-radius:2px;--scene-font:"Playfair Display",serif}
    .film[data-skin="blush"]{--scene-ink:#5b263a;--scene-accent:#bd6f8b;--scene-trim:#d99caf;--scene-panel:linear-gradient(145deg,#fff0f3f2,#f4dce5f2);--scene-overlay:linear-gradient(135deg,#f7c8d8aa,#8b3e5b55);--scene-radius:42px 42px 8px 8px;--scene-font:"Cormorant Garamond",serif}
    .film[data-skin="mughal"]{--scene-ink:#fff1d2;--scene-accent:#f2cf78;--scene-trim:#d29b43;--scene-panel:linear-gradient(145deg,#54202ceF,#1d1019f5);--scene-overlay:linear-gradient(135deg,#9a5b1e88,#43152999);--scene-radius:48% 48% 4px 4px;--scene-font:"Playfair Display",serif}
    .film[data-skin="coastal"]{--scene-ink:#173b47;--scene-accent:#4c9aab;--scene-trim:#b9d6d4;--scene-panel:linear-gradient(145deg,#e9f8f4f2,#c4e1e4f2);--scene-overlay:linear-gradient(135deg,#b8e8e5aa,#2f718055);--scene-radius:28px 28px 4px 4px;--scene-font:"Cormorant Garamond",serif}
    .film[data-skin="garden"]{--scene-ink:#30452d;--scene-accent:#8ba66b;--scene-trim:#c6d0a2;--scene-panel:linear-gradient(145deg,#f3f5e6f2,#dce6c9f2);--scene-overlay:linear-gradient(135deg,#a7c58a99,#34583f66);--scene-radius:50% 50% 8px 8px;--scene-font:"Cormorant Garamond",serif}
    .film[data-skin="modern"]{--scene-ink:#e9edf7;--scene-accent:#c5a77a;--scene-trim:#9daecb;--scene-panel:linear-gradient(145deg,#182a43f2,#0b1425f5);--scene-overlay:linear-gradient(135deg,#294c7188,#101b32aa);--scene-radius:3px 24px 3px 24px;--scene-font:"Playfair Display",serif}
    .film[data-skin] .filmback{background-image:var(--scene-overlay),var(--stage-image)!important;background-blend-mode:multiply,normal!important}
    .film[data-skin] .copy{color:var(--scene-ink)!important;background:var(--scene-panel)!important;border:1px solid var(--scene-trim)!important;border-radius:var(--scene-radius)!important;box-shadow:0 22px 65px #0007,inset 0 0 0 5px color-mix(in srgb,var(--scene-trim) 13%,transparent)!important}
    .film[data-skin] .copy .kicker,.film[data-skin] .copy .party strong,.film[data-skin] .meta b{color:var(--scene-accent)!important}
    .film[data-skin] .copy h2{font-family:var(--scene-font)!important;color:var(--scene-ink)!important;text-shadow:0 2px 18px #0004}
    .film[data-skin] .copy h2 em{color:var(--scene-accent)!important}
    .film[data-skin] .copy p,.film[data-skin] .party{color:var(--scene-ink)!important}
    .film[data-skin] .meta span{border-top:1px solid var(--scene-trim)!important;background:color-mix(in srgb,var(--scene-panel) 70%,transparent);border-radius:8px;padding:12px 9px}
    .film[data-skin] .doors .leaf{border-color:var(--scene-trim)!important;background:linear-gradient(145deg,color-mix(in srgb,var(--scene-accent) 25%,#171016),color-mix(in srgb,var(--scene-ink) 10%,#08070c))!important}
    .film[data-skin] .doors .leaf:before,.film[data-skin] .doors .leaf .arch{border-color:var(--scene-trim)!important}
    .film[data-skin] .doors .leaf:after{color:var(--scene-accent)!important}
    .film[data-skin] .doors .entry-title{background:linear-gradient(120deg,var(--scene-ink),var(--scene-accent))!important;color:#21131a!important;border-color:var(--scene-trim)!important}
    .film[data-skin] .royal-reveal{background:var(--scene-panel)!important;border-color:var(--scene-trim)!important;color:var(--scene-ink)!important}
    .film[data-skin] .royal-reveal h3,.film[data-skin] .royal-reveal .rr-date{color:var(--scene-accent)!important}
    .film[data-skin] .royal-dua{background:var(--scene-panel)!important;border-color:var(--scene-trim)!important;box-shadow:inset 0 0 0 4px color-mix(in srgb,var(--scene-trim) 13%,transparent),0 10px 28px #0007!important}
    .film[data-skin] .royal-dua h3,.film[data-skin] .royal-dua .dua-ornament,.film[data-skin] .royal-dua .dua-ar{color:var(--scene-accent)!important}
    .film[data-skin] .royal-dua .dua-ur,.film[data-skin] .royal-dua p{color:var(--scene-ink)!important}
    .film[data-skin] .royal-dua small{color:var(--scene-accent)!important}
    .film[data-skin="ivory"] .royal-dua .dua-ar,.film[data-skin="blush"] .royal-dua .dua-ar,.film[data-skin="coastal"] .royal-dua .dua-ar,.film[data-skin="garden"] .royal-dua .dua-ar{color:#6c4c37!important}
  `;
  document.head.appendChild(themeStyle);


  let countdownTimer = null;
  const parseWeddingDate = () => {
    const keys = ["mehndiDate","nikkahDate","baraatDate","walimaDate"];
    const sharedDates = window.smInvitationDates || {};
    const dates = keys.map(id => {
      const el = document.getElementById(id);
      const raw = String(sharedDates[id] || (el && el.value) || "").trim();
      if (!raw) return null;
      // datetime-local values are local-time ISO strings; support them explicitly.
      if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(raw)) {
        const d = new Date(raw);
        return Number.isNaN(d.getTime()) ? null : d;
      }
      // Backward compatibility for older human-readable date values.
      const normalized = raw.replace(/[·•]/g, " ").replace(/\s+/g, " ").trim();
      const d = new Date(normalized);
      return Number.isNaN(d.getTime()) ? null : d;
    }).filter(Boolean).sort((a,b) => a-b);
    return dates.find(d => d.getTime() > Date.now()) || dates[0] || null;
  };
  const formatDate = d => d.toLocaleDateString(undefined,{day:"numeric",month:"long",year:"numeric"});

  function buildScratchCard() {
    const target = parseWeddingDate();
    const card = document.createElement("section");
    card.className = "royal-reveal";
    card.id = "royalRevealCard";
    const dateText = target ? formatDate(target) : "Your special day";
    card.innerHTML = `
      <div class="rr-kicker">A LITTLE GOLDEN SURPRISE</div>
      <h3>Our Forever Begins</h3>
      <div class="rr-date" id="royalRevealDate">${dateText}</div>
      <div class="royal-count" id="royalCountdown" aria-live="polite">
        <span><b>--</b><small>DAYS</small></span><span><b>--</b><small>HOURS</small></span><span><b>--</b><small>MINUTES</small></span><span><b>--</b><small>SECONDS</small></span>
      </div>
      <div class="royal-scratch" id="royalScratch"><canvas id="royalScratchCanvas" width="780" height="132" aria-label="Scratch the gold card to reveal the wedding countdown"></canvas></div>
      <p class="rr-hint" id="royalScratchHint">Gently scratch the gold card with your finger to reveal the countdown</p>`;
    party.insertAdjacentElement("afterend", card);
    const canvas = card.querySelector("canvas");
    const ctx = canvas.getContext("2d", {willReadFrequently:true});
    const grad = ctx.createLinearGradient(0,0,780,132);
    grad.addColorStop(0,"#8c642e"); grad.addColorStop(.22,"#f5dfa8"); grad.addColorStop(.48,"#bd914e"); grad.addColorStop(.72,"#f8e8bd"); grad.addColorStop(1,"#8a602c");
    ctx.fillStyle = grad; ctx.fillRect(0,0,780,132);
    ctx.strokeStyle = "#fff0c9"; ctx.lineWidth = 3; ctx.strokeRect(9,9,762,114);
    ctx.fillStyle = "#392719"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = "600 29px Georgia"; ctx.fillText("✦  SCRATCH TO REVEAL  ✦",390,65);
    let drawing = false, scratched = false;
    const scratch = e => {
      if (!drawing || scratched) return;
      const r = canvas.getBoundingClientRect();
      const x = (e.clientX-r.left)/r.width*canvas.width;
      const y = (e.clientY-r.top)/r.height*canvas.height;
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath(); ctx.arc(x,y,34,0,Math.PI*2); ctx.fill();
    };
    const reveal = () => {
      if (scratched) return;
      const pixels = ctx.getImageData(0,0,canvas.width,canvas.height).data;
      let clear = 0, samples = 0;
      for(let i=3;i<pixels.length;i+=32){samples++;if(pixels[i]<30)clear++;}
      if(clear/samples > .34){
        scratched = true; card.classList.add("is-revealed");
        const hint = card.querySelector("#royalScratchHint");
        if(hint) hint.textContent = "With love, we cannot wait to celebrate with you ✦";
      }
    };
    canvas.addEventListener("pointerdown",e=>{drawing=true;canvas.setPointerCapture?.(e.pointerId);scratch(e)});
    canvas.addEventListener("pointermove",e=>{scratch(e);if(drawing)reveal()});
    ["pointerup","pointercancel","pointerleave"].forEach(type=>canvas.addEventListener(type,()=>{drawing=false;reveal()}));

    const boxes = [...card.querySelectorAll(".royal-count b")];
    const update = () => {
      const d = parseWeddingDate();
      if(!d){boxes.forEach(b=>b.textContent="--");return}
      const ms = d.getTime()-Date.now();
      if(ms<=0){boxes[0].textContent="00";boxes[1].textContent="00";boxes[2].textContent="00";boxes[3].textContent="00";return}
      const days=Math.floor(ms/86400000),hours=Math.floor(ms%86400000/3600000),minutes=Math.floor(ms%3600000/60000),seconds=Math.floor(ms%60000/1000);
      [days,hours,minutes,seconds].forEach((v,i)=>boxes[i].textContent=String(v).padStart(2,"0"));
    };
    update(); if(countdownTimer)clearInterval(countdownTimer); countdownTimer=setInterval(update,1000);
  }

  function syncRoyalDetails() {
    const scene = film.dataset.scene || "";
    if (scene === "welcome" && !document.getElementById("royalRevealCard")) buildScratchCard();
    if (scene !== "welcome") {
      document.getElementById("royalRevealCard")?.remove();
      if(countdownTimer){clearInterval(countdownTimer);countdownTimer=null;}
    }
    if (scene === "final-invitation" && !document.getElementById("royalClosingDua")) {
      const closingDuas = {
        royal:{title:"A Royal Blessing for Your New Beginning",ar:"اللَّهُمَّ بَارِكْ لَهُمَا وَبَارِكْ عَلَيْهِمَا وَاجْمَعْ بَيْنَهُمَا فِي خَيْرٍ",ur:"اللہ تعالیٰ اس جوڑے کے رشتے میں محبت، وفا اور برکت عطا فرمائے، اور ہر قدم پر ایک دوسرے کا سہارا بنائے۔ آمین۔",en:"May Allah bless their marriage with lasting love, loyalty and goodness.",small:"A PRAYER FOR A BEAUTIFUL FOREVER · آمین",ornament:"♛ ✦ ♛"},
        ivory:{title:"A Gentle Prayer for a Peaceful Home",ar:"رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ",ur:"یا اللہ، ان کے گھر کو سکون، خوشی، باہمی احترام اور نیک نسل کی خوشیوں سے آباد فرما۔ آمین۔",en:"May their home always be a place of peace, kindness and comfort.",small:"WITH PRAYERS FOR A PEACEFUL HOME · آمین",ornament:"❧ ✧ ❧"},
        emerald:{title:"A Prayer for Ever-Growing Love",ar:"وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",ur:"اے اللہ، ان دونوں کے درمیان محبت اور رحمت ہمیشہ قائم رکھ، اور ان کے رشتے کو ہر آزمائش میں مضبوط فرما۔ آمین۔",en:"May affection and mercy grow between them through every season of life.",small:"MAY LOVE GROW WITH EVERY SEASON · آمین",ornament:"❧ ❀ ❧"},
        noir:{title:"A Prayer for Strength Through Every Season",ar:"اللَّهُمَّ أَدِمْ بَيْنَهُمَا الْمَوَدَّةَ وَالرَّحْمَةَ",ur:"یا رب، زندگی کے ہر اندھیرے میں ان کے لیے امید کی روشنی، صبر کی طاقت اور ایک دوسرے کا ساتھ قائم رکھ۔ آمین۔",en:"May they find patience in hardship, gratitude in ease and light in every new day.",small:"A PRAYER FOR STRENGTH & LIGHT · آمین",ornament:"✦ ☾ ✦"},
        blush:{title:"A Sweet Prayer for Tender Hearts",ar:"اللَّهُمَّ اجْعَلْ بَيْنَهُمَا مَحَبَّةً وَسَكِينَةً",ur:"اے اللہ، ان کے دلوں میں نرمی، باتوں میں مٹھاس، ایک دوسرے کے لیے احترام اور زندگی میں بے شمار خوشیاں رکھ۔ آمین۔",en:"May their hearts stay gentle, their words stay kind and their days be filled with joy.",small:"A PRAYER FOR TENDER HEARTS · آمین",ornament:"❀ ♡ ❀"},
        mughal:{title:"A Prayer for a Blessed Union",ar:"اللَّهُمَّ اجْمَعْ بَيْنَهُمَا عَلَى الْخَيْرِ وَالطَّاعَةِ",ur:"یا اللہ، اس رشتے کو خیر، نیکی، ایمان اور اپنی رضا کا ذریعہ بنا، اور دونوں کو ایک دوسرے کے حق ادا کرنے کی توفیق دے۔ آمین۔",en:"May this union be a source of goodness, faith and blessings for both families.",small:"A BLESSING FOR TWO FAMILIES · آمین",ornament:"۞ ✦ ۞"},
        coastal:{title:"A Calm Prayer for the Journey Ahead",ar:"اللَّهُمَّ اجْعَلْ حَيَاتَهُمَا سَكِينَةً وَمَوَدَّةً وَرَحْمَةً",ur:"اے رب، ان کے سفر کو آسانیوں، عافیت اور دل کے اطمینان سے بھر دے، اور ہر موڑ پر اپنی حفاظت میں رکھ۔ آمین۔",en:"May their journey together be calm, safe and full of mercy.",small:"A PRAYER FOR A PEACEFUL JOURNEY · آمین",ornament:"☾ ❧ ☾"},
        garden:{title:"A Prayer for a Home Full of Barakah",ar:"اللَّهُمَّ أَنْبِتْ بَيْنَهُمَا مَحَبَّةً وَبَرَكَةً",ur:"یا اللہ، ان کی محبت کو درخت کی طرح مضبوط اور ان کے گھر کو خوشیوں، رحمتوں اور برکتوں سے سرسبز رکھ۔ آمین۔",en:"May their love take root, grow stronger and bring goodness to everyone around them.",small:"MAY THEIR LOVE BLOOM WITH BARAKAH · آمین",ornament:"❀ ❧ ❀"},
        modern:{title:"A Prayer for a Bright Future Together",ar:"اللَّهُمَّ وَفِّقْهُمَا لِكُلِّ خَيْرٍ وَاصْرِفْ عَنْهُمَا كُلَّ شَرٍّ",ur:"یا اللہ، ہر نئے دن میں ان کے لیے کامیابی، حفاظت اور ایک دوسرے کا مضبوط سہارا مقدر فرما۔ آمین۔",en:"May every new chapter bring them wisdom, success, protection and shared happiness.",small:"A PRAYER FOR ALL THE CHAPTERS AHEAD · آمین",ornament:"✦ ◇ ✦"}
      };
      const prayer = closingDuas[film.dataset.skin] || closingDuas.royal;
      const dua = document.createElement("section");
      dua.className = "royal-dua"; dua.id = "royalClosingDua";
      dua.innerHTML = '<div class="dua-ornament">'+prayer.ornament+'</div><h3>'+prayer.title+'</h3><div class="dua-ar" lang="ar">'+prayer.ar+'</div><div class="dua-ur" lang="ur" dir="rtl">'+prayer.ur+'</div><p>'+prayer.en+'</p><small>'+prayer.small+'</small>';
      party.appendChild(dua);
    } else if (scene !== "final-invitation") document.getElementById("royalClosingDua")?.remove();
  }

  const observer = new MutationObserver(syncRoyalDetails);
  observer.observe(film,{attributes:true,attributeFilter:["data-scene","data-skin"]});
  observer.observe(party,{childList:true,subtree:true});
  syncRoyalDetails();
})();