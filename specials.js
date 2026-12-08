(() => {
  "use strict";
  const grid=document.getElementById("specialPageGrid");if(!grid)return;
  const groups=window.RESTAURANT_MENU||[];
  let language=document.documentElement.lang==="te"?"te":"en";
  const esc=value=>String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const slug=value=>String(value).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
  const items=groups.flatMap(group=>group.items.filter(entry=>entry.includes("special")).map(entry=>({groupId:group.id,category:group.en,categoryTe:group.te,name:entry[0],telugu:entry[1],price:entry[2],type:entry[3]})));
  const t=(en,te)=>language==="te"?te:en;
  function render(){
    grid.innerHTML=items.slice(0,15).map((item,index)=>{
      const type=item.type==="veg"?"VEG · వెజ్":item.type==="nonveg"?"NON-VEG · నాన్ వెజ్":"VEG / NON-VEG";
      const price=item.price==="—"?"—":"₹"+esc(item.price);
      return '<article class="special-page-card" id="signature-'+slug(item.name)+'"><div class="special-page-photo"><img data-category-image="'+esc(item.groupId)+'" alt="'+esc(item.name)+'" loading="lazy"><div class="photo-placeholder"><span>7S</span><small>7 SENSES SIGNATURE</small></div><span class="special-card-number">'+String(index+1).padStart(2,"0")+'</span></div><div class="special-page-copy"><span class="signature-ribbon-inline">'+t("✦ CHEF’S SIGNATURE","✦ చెఫ్ ప్రత్యేకం")+'</span><h2 lang="en">'+esc(item.name)+'</h2><p class="special-page-telugu" lang="te">'+esc(item.telugu)+'</p><div class="special-page-meta"><span>'+esc(item.category)+'<small lang="te">'+esc(item.categoryTe)+'</small><small>'+type+'</small></span><strong>'+price+'</strong></div></div></article>';
    }).join("");
    grid.querySelectorAll("[data-category-image]").forEach(image=>{
      const id=image.dataset.categoryImage,ext=["webp","jpg","jpeg","png"];let i=0;
      image.onerror=()=>{i++;if(i<ext.length)image.src="assets/categories/"+id+"."+ext[i];else image.classList.add("is-missing");};
      image.onload=()=>image.classList.add("is-loaded");image.src="assets/categories/"+id+"."+ext[i];
    });
  }
  const toggle=document.getElementById("navToggle"),nav=document.getElementById("siteNav");
  if(toggle&&nav){
    toggle.addEventListener("click",()=>{const open=nav.classList.toggle("is-open");toggle.setAttribute("aria-expanded",String(open));toggle.textContent=open?"×":"☰";});
    nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("is-open");toggle.setAttribute("aria-expanded","false");toggle.textContent="☰";}));
  }
  document.addEventListener("restaurantlanguagechange",event=>{language=event.detail.language;render();});
  document.querySelectorAll("[data-year]").forEach(node=>node.textContent=String(new Date().getFullYear()));
  render();
})();