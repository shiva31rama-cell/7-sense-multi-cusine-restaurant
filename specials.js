(() => {
  "use strict";
  const grid=document.getElementById("specialPageGrid");if(!grid)return;
  const groups=window.RESTAURANT_MENU||[];
  let language=document.documentElement.lang==="te"?"te":"en";
  const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const slug=v=>String(v).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
  const items=groups.flatMap(group=>group.items.filter(entry=>entry.includes("special")).map(entry=>({group,name:entry[0],telugu:entry[1],price:entry[2],type:entry[3]})));
  const t=(en,te)=>language==="te"?te:en;
  const kind=type=>type==="veg"?t("VEG","శాకాహారం"):type==="nonveg"?t("NON-VEG","మాంసాహారం"):t("VEG / NON-VEG","శాకాహారం / మాంసాహారం");
  function render(){
    const count=document.getElementById("signatureCount");if(count)count.textContent="15";
    const real=items.map((item,index)=>{
      const id="signature-"+slug(item.name);
      const attrs=' data-dish-id="'+esc(id)+'" data-dish-name="'+esc(item.name)+'" data-dish-te="'+esc(item.telugu)+'" data-dish-price="'+esc(item.price)+'" data-dish-type="'+esc(item.type)+'" data-dish-category="'+esc(item.group.en)+'" data-dish-category-te="'+esc(item.group.te)+'" data-dish-image="'+esc(slug(item.name))+'"';
      const price=item.price==="—"?'<span class="signature-price-unlisted">'+t("Price not listed","ధర ఇవ్వలేదు")+'</span>':'<strong>₹'+esc(item.price)+'</strong>';
      return '<article class="signature-editorial-card signature-product-card" id="'+id+'"><button type="button" class="signature-card-open" data-open-dish'+attrs+'><div class="signature-image-frame"><img data-dish-photo="'+esc(slug(item.name))+'" alt="" loading="lazy"><span class="signature-image-fallback">7S</span><span class="signature-image-index">'+String(index+1).padStart(2,"0")+'</span></div><div class="signature-card-topline"><span class="signature-card-category">'+esc(item.group.en)+'</span><span class="signature-card-mark">7S</span></div><div class="signature-card-content"><h3 lang="en">'+esc(item.name)+'</h3><p class="signature-card-telugu" lang="te">'+esc(item.telugu)+'</p></div><div class="signature-card-bottom"><span class="signature-food-type">'+kind(item.type)+'</span><span class="signature-card-price">'+price+'</span></div></button><button type="button" class="add-to-cart signature-add" data-cart-add'+attrs+' aria-label="'+esc(t("Add ","జోడించండి ")+item.name+" "+t("to cart","కార్ట్‌కు"))+'">+</button></article>';
    });
    const placeholders=Array.from({length:Math.max(0,15-items.length)},(_,i)=>{
      const number=items.length+i+1;
      return '<article class="signature-editorial-card signature-placeholder-card" aria-label="'+t("Signature dish details coming soon","ప్రత్యేక వంటకం వివరాలు త్వరలో")+'"><div class="signature-image-frame signature-placeholder-image"><span>7S</span><small>'+t("DISH IMAGE","వంటకం చిత్రం")+'</small></div><div class="signature-card-topline"><span class="signature-card-category">'+t("SIGNATURE SELECTION","ప్రత్యేక ఎంపిక")+'</span><span class="signature-card-mark">'+String(number).padStart(2,"0")+'</span></div><div class="signature-card-content"><h3>'+t("New signature dish","కొత్త ప్రత్యేక వంటకం")+'</h3><p class="signature-card-telugu" lang="te">'+t("Details will be added soon","వివరాలు త్వరలో జోడించబడతాయి")+'</p></div><div class="signature-card-bottom"><span class="signature-food-type">'+t("DETAILS PENDING","వివరాలు పెండింగ్‌లో")+'</span><span class="signature-price-unlisted">'+t("Coming soon","త్వరలో")+'</span></div></article>';
    });
    grid.innerHTML=real.concat(placeholders).join("");
    grid.querySelectorAll("[data-dish-photo]").forEach(img=>{
      const base="assets/dishes/"+img.dataset.dishPhoto,exts=["webp","jpg","jpeg","png"];let n=0;
      img.onerror=()=>{n++;if(n<exts.length)img.src=base+"."+exts[n];else img.classList.add("is-missing");};
      img.onload=()=>img.classList.add("is-loaded");img.src=base+"."+exts[0];
    });
  }
  const toggle=document.getElementById("navToggle"),nav=document.getElementById("siteNav");
  if(toggle&&nav)toggle.addEventListener("click",()=>{const opened=nav.classList.toggle("is-open");toggle.setAttribute("aria-expanded",String(opened));toggle.textContent=opened?"×":"☰";});
  document.addEventListener("restaurantlanguagechange",event=>{language=event.detail.language;render();});
  document.querySelectorAll("[data-year]").forEach(node=>node.textContent=String(new Date().getFullYear()));
  render();
})();