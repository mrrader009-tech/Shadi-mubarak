const menu=document.querySelector(".menu");
const nav=document.querySelector(".header nav");
if(menu&&nav){
  menu.addEventListener("click",()=>{
    nav.classList.toggle("open");
    menu.textContent=nav.classList.contains("open")?"×":"☰";
  });
  nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
    nav.classList.remove("open");
    menu.textContent="☰";
  }));
}
const year=document.getElementById("year");
if(year) year.textContent=new Date().getFullYear();

// Make the collection cards open a real preview dialog.
const previewData=[
  {title:"Wedding invitation",eyebrow:"THE WEDDING OF",names:"Ayesha & Hamza",date:"SATURDAY · 18 APRIL 2027",venue:"THE GRAND PALACE · KARACHI"},
  {title:"Birthday invitation",eyebrow:"LET'S CELEBRATE",names:"A special day",date:"DATE TO BE CONFIRMED",venue:"VENUE TO BE CONFIRMED"},
  {title:"Engagement invitation",eyebrow:"SHE SAID YES",names:"A beautiful new chapter",date:"DATE TO BE CONFIRMED",venue:"VENUE TO BE CONFIRMED"}
];
const cards=[...document.querySelectorAll(".cards article")];
const dialog=document.createElement("dialog");
dialog.className="invite-dialog";
dialog.innerHTML='<button class="dialog-close" aria-label="Close preview">×</button><div class="eyebrow">INVITATION PREVIEW</div><div class="dialog-card"><small class="dialog-eyebrow"></small><div class="flower">✿</div><h2 class="dialog-names"></h2><div class="rule"></div><small class="dialog-date"></small><small class="dialog-venue"></small></div><p class="dialog-note">This is a sample preview. Personalisation and ordering will be added in the next build.</p>';
document.body.appendChild(dialog);
const closeDialog=()=>dialog.close();
dialog.querySelector(".dialog-close").addEventListener("click",closeDialog);
dialog.addEventListener("click",e=>{if(e.target===dialog)closeDialog();});
cards.forEach((card,i)=>{
  const button=document.createElement("button");
  button.type="button";
  button.className="preview-button";
  button.textContent="Preview invitation →";
  card.appendChild(button);
  const open=()=>{
    const item=previewData[i];
    dialog.querySelector(".dialog-eyebrow").textContent=item.eyebrow;
    dialog.querySelector(".dialog-names").textContent=item.names;
    dialog.querySelector(".dialog-date").textContent=item.date;
    dialog.querySelector(".dialog-venue").textContent=item.venue;
    dialog.showModal();
  };
  button.addEventListener("click",open);
  card.querySelector(".card-art").addEventListener("click",open);
});
document.querySelectorAll('a[href^="#"]').forEach(link=>{
  link.addEventListener("click",event=>{
    const target=document.querySelector(link.getAttribute("href"));
    if(target){event.preventDefault();target.scrollIntoView({behavior:"smooth",block:"start"});}
  });
});
