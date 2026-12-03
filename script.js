const WA="201000000000";
const link=t=>"https://wa.me/"+WA+"?text="+encodeURIComponent(t);

const items={
new:[
  ["فستان كريمي ميدي",890,"#e6d2b5","dress", "assets/creemy dress.jpg"],
  ["بلوزة ساتان أوف وايت",520,"#f3ebe0","top", "assets/satan blouse.jpg"],
  ["جاكيت بيج كلاسيك",1150,"#cdb08c","jacket", "assets/jacket classic.jpg"],
  ["تنورة بنية بليسيه",640,"#8a6a52","skirt", "assets/brown jube.jpg"]
],
best:[
  ["عباية هوم بيج",950,"#d9c3a5","dress", "assets/abaya.jpg"],
  ["قميص أبيض أوفر سايز",480,"#f6f0e6","top", "assets/white shirt.jpg"],
  ["بدلة بنية مينيمال",1490,"#7b5a43","jacket", "assets/brown suite.png"],
  ["فستان بني سادة",820,"#9a7a60","dress", "assets/brown dress.jpg"]
]};

const shapes={
dress:'<path d="M42 18h16l4 18-6 4 12 52H32L44 40l-6-4z"/>',
top:'<path d="M28 24l14-6c3 6 13 6 16 0l14 6 8 20-12 4v36H32V48l-12-4z"/>',
jacket:'<path d="M26 24l16-6 8 14 8-14 16 6 6 60H20zM50 32v52"/>',
skirt:'<path d="M36 28h28l10 64H26z"/>'};

for(const k in items){
  document.getElementById("g-"+k)
  .innerHTML=items[k]
  .map(([n,p,c,s,img])=>
  `<div class="card">${img ? `<img src="${img}" alt="${n}" style="display:block;width:100%;aspect-ratio:4/5;object-fit:cover">` : `<svg ...>...</svg>`}
  <div class="i"><h3>${n}</h3><div class="price">${p.toLocaleString("en")} EGP</div>
  <a class="btn" href="${link("أهلاً ELORA، حابة أطلب: "+n+" ("+p+" EGP)")}" target="_blank" rel="noopener">Order Now</a></div></div>`).join("");
}

document.querySelectorAll("[data-wa]").forEach(a=>{a.href=link(a.dataset.wa);a.target="_blank";a.rel="noopener"});