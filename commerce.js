(() => {
"use strict";
const KEY="7senses-cart-v1",ext=["webp","jpg","jpeg","png"];
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const t=(en,te)=>document.documentElement.lang==="te"?te:en;
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||"[]").filter(x=>x&&x.id&&Number(x.qty)>0);}catch{return[];}};
let cart=read(),current=null;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(cart));}catch{}renderCart();};
const describe=(name,category)=>{
 const n=name.toLowerCase(),c=category.toLowerCase();
 if(/soup/.test(n)||/soup/.test(c))return "A warm, savoury soup course, suited to begin a meal. Its flavour follows the style named on the menu.";
 if(/salad/.test(n)||/salad/.test(c))return "A refreshing salad-style preparation, offering a lighter start or accompaniment to the meal.";
 if(/biryani|pulao|pulav|palav|annam/.test(n))return "A rice-based speciality prepared in the style indicated by its name, with a fragrant, savoury profile.";
 if(/curry|masala|gravy/.test(n)||/curry/.test(c))return "A curry-style preparation with a seasoned gravy, intended to be enjoyed with rice or Indian breads.";
 if(/pizza/.test(n))return "A baked pizza featuring the topping combination named on the menu, served as a shareable main or snack.";
 if(/pasta|spaghetti|penne|fusilli|macaroni/.test(n))return "An Italian-style pasta preparation, finished in the sauce or style stated in the dish name.";
 if(/kebab|kabab|tikka|tandoori|potlam/.test(n))return "A savoury speciality prepared in the style named on the menu, suited to enjoy as a starter or centrepiece.";
 if(/shake|juice|lassi|mojito|coffee|tea|drink/.test(n)||/beverage/.test(c))return "A refreshing beverage selection from the restaurant menu.";
 if(/ice cream|gulab|dessert|sweet|payasam|brownie/.test(n)||/dessert/.test(c))return "A sweet finish to the meal, selected from the restaurant's dessert menu.";
 if(/fried rice|noodles|manchurian|65|fry|popcorn|wings|finger|rings|fries/.test(n)||/starter|appetizer/.test(c))return "A savoury, flavour-forward preparation from the restaurant's starter selection.";
 if(/thali|meal|platter/.test(n))return "A composed meal or platter designed around the dishes described by its menu name.";
 return "A restaurant-style preparation from the "+category+" selection, presented in the style indicated by its name.";
};
document.body.insertAdjacentHTML("beforeend",`
<button class="cart-fab" id="cartFab" type="button" aria-haspopup="dialog" aria-controls="cartDialog"><span aria-hidden="true"><svg viewBox="0 0 24 24" width="19" height="19"><path d="M4 5h2l2.1 10.1a2 2 0 0 0 2 1.6h7.5a2 2 0 0 0 1.9-1.4L21 9H7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10" cy="20" r="1.2" fill="currentColor"/><circle cx="18" cy="20" r="1.2" fill="currentColor"/></svg></span><span>${t("Cart","కార్ట్")}</span><b id="cartCount">0</b></button>
<dialog class="food-dialog" id="foodDialog" aria-labelledby="foodDialogTitle">
 <form method="dialog" class="dialog-close-row"><button class="dialog-close" aria-label="Close details">×</button></form>
 <div class="food-dialog-scroll"><div class="food-dialog-image"><img id="foodDialogImage" alt="" hidden><img class="food-dialog-brand" src="assets/7-senses-official-transparent.webp" alt="7 Senses Multi Cuisine Restaurant"><span class="food-dialog-image-fallback">7 SENSES</span></div>
 <div class="food-dialog-content"><div class="food-dialog-category"><span class="food-category-mark" aria-hidden="true">7S</span><span id="foodDialogCategory"></span></div><h2 id="foodDialogTitle"></h2><p class="food-dialog-telugu" id="foodDialogTelugu" lang="te"></p><p class="food-dialog-description" id="foodDialogDescription"></p><div class="food-dialog-bottom"><strong id="foodDialogPrice"></strong><button type="button" class="dialog-add" id="foodDialogAdd">+ ${t("Add to cart","కార్ట్‌కు జోడించండి")}</button></div></div></div>
</dialog>
<dialog class="cart-dialog" id="cartDialog" aria-labelledby="cartTitle"><div class="cart-dialog-head"><div><p class="eyebrow">7 SENSES · YOUR SELECTION</p><h2 id="cartTitle">${t("Your cart","మీ కార్ట్")}</h2></div><button class="dialog-close" id="cartClose" type="button" aria-label="Close cart">×</button></div><div class="cart-lines" id="cartLines"></div><div class="cart-dialog-foot"><p>${t("Prices are shown as printed. Confirm variants and availability with the restaurant.","ముద్రిత మెనూలో ఉన్న ధరలే చూపబడతాయి. వేరియంట్లు మరియు లభ్యతను రెస్టారెంట్‌తో నిర్ధారించండి.")}</p><a class="cart-whatsapp" id="cartWhatsApp" href="https://wa.me/919542511117?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20my%207%20Senses%20menu%20selection." target="_blank" rel="noopener noreferrer">${t("Enquire on WhatsApp","వాట్సాప్‌లో విచారించండి")} ↗</a></div></dialog>`);
const foodDialog=document.getElementById("foodDialog"),cartDialog=document.getElementById("cartDialog");
function loadImage(image,slug){
 image.hidden=true;image.closest(".food-dialog-image").classList.remove("has-photo");
 image.onload=()=>{image.hidden=false;image.closest(".food-dialog-image").classList.add("has-photo");};
 image.onerror=()=>{const next=Number(image.dataset.try||0)+1;image.dataset.try=String(next);if(next<ext.length)image.src="assets/dishes/"+slug+"."+ext[next];};
 image.dataset.try="0";image.src="assets/dishes/"+slug+"."+ext[0];
}
function openDish(button){
 current={id:button.dataset.dishId,name:button.dataset.dishName,telugu:button.dataset.dishTe,price:button.dataset.dishPrice,type:button.dataset.dishType,category:button.dataset.dishCategory,categoryTe:button.dataset.dishCategoryTe,image:button.dataset.dishImage};
 document.getElementById("foodDialogTitle").textContent=current.name;
 document.getElementById("foodDialogTelugu").textContent=current.telugu||"";
 document.getElementById("foodDialogCategory").textContent=current.category+" · "+(current.categoryTe||"");
 document.getElementById("foodDialogDescription").textContent=describe(current.name,current.category);
 document.getElementById("foodDialogPrice").textContent=current.price==="—"?t("Price not listed","ధర ఇవ్వలేదు"):"₹"+current.price;
 loadImage(document.getElementById("foodDialogImage"),current.image||"");
 if(!foodDialog.open)foodDialog.showModal();
}
function add(item){const found=cart.find(x=>x.id===item.id);if(found)found.qty++;else cart.push({...item,qty:1});save();}
function renderCart(){
 document.getElementById("cartCount").textContent=String(cart.reduce((n,x)=>n+x.qty,0));
 const lines=document.getElementById("cartLines");
 const wa=document.getElementById("cartWhatsApp");
 if(wa){const summary=cart.map(x=>x.name+" x "+x.qty+" ("+x.price+")").join(", ");wa.href="https://wa.me/919542511117?text="+encodeURIComponent("Hello 7 Senses, I would like to enquire about these menu selections: "+summary);}
 if(!cart.length){lines.innerHTML='<div class="cart-empty"><span>＋</span><h3>'+t("Your cart is empty","మీ కార్ట్ ఖాళీగా ఉంది")+'</h3><p>'+t("Add dishes using the + buttons in the menu.","మెనూలో + బటన్ ద్వారా వంటకాలను జోడించండి.")+'</p></div>';return;}
 lines.innerHTML=cart.map(item=>'<article class="cart-line"><div class="cart-line-copy"><strong>'+esc(item.name)+'</strong><small lang="te">'+esc(item.telugu||"")+'</small><span>'+esc(item.category)+' · '+(item.price==="—"?t("Price not listed","ధర లేదు"):"₹"+esc(item.price))+'</span></div><div class="cart-quantity"><button type="button" data-cart-minus="'+esc(item.id)+'" aria-label="Decrease quantity">−</button><b>'+item.qty+'</b><button type="button" data-cart-plus="'+esc(item.id)+'" aria-label="Increase quantity">+</button></div></article>').join("");
}
document.addEventListener("click",event=>{
 const open=event.target.closest("[data-open-dish]");if(open){openDish(open);return;}
 const addBtn=event.target.closest("[data-cart-add]");if(addBtn){event.preventDefault();add({id:addBtn.dataset.dishId,name:addBtn.dataset.dishName,telugu:addBtn.dataset.dishTe,price:addBtn.dataset.dishPrice,type:addBtn.dataset.dishType,category:addBtn.dataset.dishCategory});addBtn.classList.add("is-added");addBtn.textContent="✓";setTimeout(()=>{addBtn.classList.remove("is-added");addBtn.textContent="+";},700);return;}
 const plus=event.target.closest("[data-cart-plus]"),minus=event.target.closest("[data-cart-minus]");
 if(plus){const item=cart.find(x=>x.id===plus.dataset.cartPlus);if(item)item.qty++;save();}
 if(minus){const item=cart.find(x=>x.id===minus.dataset.cartMinus);if(item)item.qty--;cart=cart.filter(x=>x.qty>0);save();}
});
document.getElementById("foodDialogAdd").addEventListener("click",()=>{if(current){add(current);foodDialog.close();}});
document.getElementById("cartFab").addEventListener("click",()=>{renderCart();cartDialog.showModal();});
document.getElementById("cartClose").addEventListener("click",()=>cartDialog.close());
foodDialog.addEventListener("click",e=>{if(e.target===foodDialog)foodDialog.close();});
cartDialog.addEventListener("click",e=>{if(e.target===cartDialog)cartDialog.close();});
renderCart();
window.SevenSensesCart={getItems:()=>cart.map(x=>({...x})),clear:()=>{cart=[];save();}};
})();