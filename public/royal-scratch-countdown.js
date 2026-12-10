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
      const dua = document.createElement("section");
      dua.className = "royal-dua"; dua.id = "royalClosingDua";
      dua.innerHTML = '<div class="dua-ornament">✦ ❧ ✦</div><h3>A Beautiful Dua for the Couple</h3><div class="dua-ar" lang="ar">اللَّهُمَّ بَارِكْ لَهُمَا وَبَارِكْ عَلَيْهِمَا وَاجْمَعْ بَيْنَهُمَا فِي خَيْرٍ</div><div class="dua-ur" lang="ur" dir="rtl">اللہ تعالیٰ اس نئے سفر کو محبت، رحمت، سکون اور برکت سے بھر دے۔ دونوں کے دلوں میں ہمیشہ محبت قائم رکھے۔ آمین۔</div><p>Allah Ta’ala in dono ki zindagi ko mohabbat, rehmat aur barkat se bhar de. Ameen.</p><small>WITH PRAYERS &amp; LOVE · آمین</small>';
      const replay=party.querySelector("#replay, .replay, button[onclick*=" + "'replay'" + "]");
      if(replay && replay.parentElement===party) party.insertBefore(dua,replay); else party.appendChild(dua);
    } else if (scene !== "final-invitation") document.getElementById("royalClosingDua")?.remove();
  }

  const observer = new MutationObserver(syncRoyalDetails);
  observer.observe(film,{attributes:true,attributeFilter:["data-scene"]});
  observer.observe(party,{childList:true,subtree:true});
  syncRoyalDetails();
})();