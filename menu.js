(() => {
  "use strict";
  const groups=window.RESTAURANT_MENU||[];
  const $=id=>document.getElementById(id);
  const search=$("menuSearch"),rail=$("catRail"),host=$("menuGroups");
  const sticky=$("menuTools"),header=document.querySelector(".site-header");
  const count=$("resultCount"),clear=$("clearSearch"),empty=$("emptyState");
  const suggestions=$("searchSuggestions");
  let activeFilter="all",activeId="",scrollFrame=0;
  let language=document.documentElement.lang==="te"?"te":"en";
  const t=(en,te)=>language==="te"?te:en;
  const escapeHtml=value=>String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const slug=value=>String(value).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
  const items=groups.flatMap((group,groupIndex)=>group.items.map((entry,itemIndex)=>({
    group,groupIndex,itemIndex,name:entry[0],telugu:entry[1],price:entry[2],type:entry[3],
    spicy:entry.slice(4).includes("spicy"),special:entry.includes("special"),
    domId:"dish-"+group.id+"-"+slug(entry[0])+"-"+itemIndex
  })));
  const categoryExt=["webp","jpg","jpeg","png"];
  const categoryPaths=id=>categoryExt.map(ext=>"assets/categories/"+id+"."+ext);

  function bindCategoryPhoto(image){
    const paths=categoryPaths(image.dataset.categoryImage);let i=0;
    image.onerror=()=>{i++;if(i<paths.length)image.src=paths[i];else image.classList.add("is-missing");};
    image.onload=()=>image.classList.add("is-loaded");
    image.src=paths[i];
  }
  function bindDishPhoto(image){
    const name=image.dataset.suggestionImage,category=image.dataset.categoryId;
    const paths=["webp","jpg","jpeg","png"].map(ext=>"assets/dishes/"+name+"."+ext).concat(categoryPaths(category));
    let i=0;
    image.onerror=()=>{i++;if(i<paths.length)image.src=paths[i];else image.classList.add("is-missing");};
    image.onload=()=>image.classList.add("is-loaded");
    image.src=paths[i];
  }
  const tokens=query=>query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  const searchable=item=>[item.name,item.telugu,item.group.en,item.group.te].join(" ").toLocaleLowerCase();
  function matches(item,query){
    const words=tokens(query),text=searchable(item);
    if(words.length&&!words.every(word=>text.includes(word)))return false;
    if(activeFilter==="veg"&&!["veg","both"].includes(item.type))return false;
    if(activeFilter==="nonveg"&&!["nonveg","both"].includes(item.type))return false;
    if(activeFilter==="spicy"&&!item.spicy)return false;
    return true;
  }
  function foodMark(type){
    if(type==="both")return '<span class="food-kind">VEG / NON-VEG</span>';
    if(type==="unmarked")return '<span class="food-kind">BEVERAGE</span>';
    return '<span class="food-dot '+(type==="nonveg"?"nonveg":"veg")+'" aria-label="'+type+'"></span>';
  }
  const priceLabel=value=>value==="—"?"—":"₹"+escapeHtml(value);
  function updateFilterButtons(){
    document.querySelectorAll(".filter-chip").forEach(button=>{
      const selected=button.dataset.filter===activeFilter;
      button.classList.toggle("active",selected);
      button.setAttribute("aria-pressed",String(selected));
    });
  }
  function renderRail(visibleGroups){
    rail.innerHTML=visibleGroups.map(({group})=>'<button type="button" class="category-chip'+(group.id===activeId?" is-active":"")+'" data-category-id="'+escapeHtml(group.id)+'" aria-current="'+(group.id===activeId?"location":"false")+'"><span lang="en">'+escapeHtml(group.en)+'</span><small lang="te">'+escapeHtml(group.te)+'</small></button>').join("");
  }
  function renderItem(item){
    const tags=(item.special?'<span class="item-tag special">CHEF SPECIAL · చెఫ్ ప్రత్యేకం</span>':"")+(item.spicy?'<span class="item-tag spicy">♨ SPICY · కారం</span>':"");
    const attrs=' data-dish-id="'+escapeHtml(item.domId)+'" data-dish-name="'+escapeHtml(item.name)+'" data-dish-te="'+escapeHtml(item.telugu)+'" data-dish-price="'+escapeHtml(item.price)+'" data-dish-type="'+escapeHtml(item.type)+'" data-dish-category="'+escapeHtml(item.group.en)+'" data-dish-category-te="'+escapeHtml(item.group.te)+'" data-dish-image="'+escapeHtml(slug(item.name))+'"';
    return '<article class="menu-item" role="listitem" id="'+escapeHtml(item.domId)+'"><button type="button" class="menu-item-open" data-open-dish'+attrs+' aria-label="'+escapeHtml(t("View details for ","వివరాలు చూడండి: ")+item.name)+'"><div class="menu-item-top"><div class="menu-item-name-wrap">'+foodMark(item.type)+'<h3 lang="en">'+escapeHtml(item.name)+'</h3></div><strong class="menu-price">'+priceLabel(item.price)+'</strong></div><p class="menu-item-telugu" lang="te">'+escapeHtml(item.telugu)+'</p>'+(tags?'<div class="menu-item-tags">'+tags+'</div>':"")+'</button><button type="button" class="add-to-cart" data-cart-add'+attrs+' aria-label="'+escapeHtml(t("Add ","జోడించండి ")+item.name+" "+t("to cart","కార్ట్‌కు"))+'">+</button></article>';
  }
  function splitInTwo(rows){
    const mid=Math.ceil(rows.length/2);
    return [rows.slice(0,mid),rows.slice(mid)].filter(column=>column.length);
  }
  function renderMenu(){
    const query=search.value;
    const visible=groups.map(group=>({group,rows:items.filter(item=>item.group.id===group.id&&matches(item,query))})).filter(entry=>entry.rows.length);
    const total=visible.reduce((sum,entry)=>sum+entry.rows.length,0);
    count.textContent=total+(total===1?t(" dish"," వంటకం"):t(" dishes"," వంటకాలు"))+" · "+visible.length+t(" categories"," కేటగిరీలు");
    clear.hidden=!query;empty.hidden=total!==0;host.hidden=total===0;
    if(visible.length&&!visible.some(entry=>entry.group.id===activeId))activeId=visible[0].group.id;
    renderRail(visible);
    host.innerHTML=visible.map(({group,rows},index)=>{
      const columns=splitInTwo(rows).map((column,columnIndex)=>'<div class="menu-item-column" role="list" aria-label="'+t("Menu items column ","మెనూ అంశాల కాలమ్ ")+(columnIndex+1)+'">'+column.map(renderItem).join("")+'</div>').join("");
      return '<section class="menu-category" id="category-'+escapeHtml(group.id)+'" data-menu-category="'+escapeHtml(group.id)+'"><header class="menu-category-head"><div class="menu-category-image"><img data-category-image="'+escapeHtml(group.id)+'" alt="" loading="lazy"><span class="category-image-fallback">7S</span></div><div class="menu-category-heading"><p class="eyebrow">7 SENSES · MULTI CUISINE</p><h2 lang="en">'+escapeHtml(group.en)+'</h2><p class="menu-category-te" lang="te">'+escapeHtml(group.te)+'</p>'+(group.note?'<small class="menu-category-note">'+escapeHtml(group.note)+'</small>':"")+'</div><span class="menu-category-count">'+String(index+1).padStart(2,"0")+'<small>'+rows.length+' '+t("ITEMS","వంటకాలు")+'</small></span></header><div class="menu-item-columns" role="list">'+columns+'</div></section>';
    }).join("");
    host.querySelectorAll("[data-category-image]").forEach(bindCategoryPhoto);
    requestAnimationFrame(updateActiveCategory);
  }
  function hideSuggestions(){
    suggestions.hidden=true;
    search.setAttribute("aria-expanded","false");
  }
  function renderSuggestions(){
    const query=search.value.trim(),words=tokens(query);
    if(!words.length){hideSuggestions();return;}
    const found=items.filter(item=>words.every(word=>searchable(item).includes(word))).sort((a,b)=>{
      const q=query.toLocaleLowerCase(),aName=a.name.toLocaleLowerCase(),bName=b.name.toLocaleLowerCase();
      const score=name=>name===q?0:name.startsWith(q)?1:name.includes(q)?2:3;
      return score(aName)-score(bName)||a.groupIndex-b.groupIndex||a.itemIndex-b.itemIndex;
    }).slice(0,6);
    const groupIds=new Set(found.map(item=>item.group.id));
    const matchingCategories=groups.filter(group=>{
      const name=(group.en+" "+group.te).toLocaleLowerCase();
      return words.every(word=>name.includes(word))||groupIds.has(group.id);
    }).slice(0,4);
    if(!found.length&&!matchingCategories.length){
      suggestions.innerHTML='<div class="suggestion-empty">'+t("No suggestions found. Try another dish or category.","సూచనలు లభించలేదు. మరో వంటకం లేదా కేటగిరీతో ప్రయత్నించండి.")+'</div>';
    }else{
      let html="";
      if(matchingCategories.length){
        html+='<div class="suggestion-group"><p class="suggestion-heading">'+t("CATEGORIES","కేటగిరీలు")+'</p>';
        html+=matchingCategories.map(group=>'<button type="button" class="suggestion-row" data-suggestion-category="'+escapeHtml(group.id)+'" role="option"><span class="suggestion-thumb"><img data-category-image="'+escapeHtml(group.id)+'" alt="" loading="lazy"><span class="suggestion-fallback">7S</span></span><span class="suggestion-copy"><strong>'+escapeHtml(group.en)+'</strong><small lang="te">'+escapeHtml(group.te)+'</small></span><span class="suggestion-kind">'+t("Category","కేటగిరీ")+'</span></button>').join("");
        html+="</div>";
      }
      if(found.length){
        html+='<div class="suggestion-group"><p class="suggestion-heading">'+t("DISHES","వంటకాలు")+'</p>';
        html+=found.map(item=>'<button type="button" class="suggestion-row" data-suggestion-item="'+escapeHtml(item.domId)+'" role="option"><span class="suggestion-thumb"><img data-suggestion-image="'+escapeHtml(slug(item.name))+'" data-category-id="'+escapeHtml(item.group.id)+'" alt="" loading="lazy"><span class="suggestion-fallback">7S</span></span><span class="suggestion-copy"><strong>'+escapeHtml(item.name)+'</strong><small lang="te">'+escapeHtml(item.telugu)+'</small><small class="suggestion-category">'+escapeHtml(item.group.en)+'</small></span><strong class="suggestion-price">'+priceLabel(item.price)+'</strong></button>').join("");
        html+="</div>";
      }
      suggestions.innerHTML=html;
    }
    suggestions.hidden=false;search.setAttribute("aria-expanded","true");
    suggestions.querySelectorAll("[data-category-image]").forEach(bindCategoryPhoto);
    suggestions.querySelectorAll("[data-suggestion-image]").forEach(bindDishPhoto);
  }
  function updateChipPosition(id){
    const chip=rail.querySelector('[data-category-id="'+CSS.escape(id)+'"]');if(!chip)return;
    const railRect=rail.getBoundingClientRect(),chipRect=chip.getBoundingClientRect();
    const left=rail.scrollLeft+(chipRect.left-railRect.left)-(rail.clientWidth-chip.clientWidth)/2;
    rail.scrollTo({left:Math.max(0,left),behavior:"smooth"});
  }
  function updateActiveCategory(){
    const sections=Array.from(host.querySelectorAll("[data-menu-category]"));if(!sections.length)return;
    const offset=(header?.getBoundingClientRect().height||68)+(sticky?.getBoundingClientRect().height||124)+12;
    let current=sections[0].dataset.menuCategory;
    for(const section of sections){if(section.getBoundingClientRect().top<=offset)current=section.dataset.menuCategory;else break;}
    if(current!==activeId){
      activeId=current;
      rail.querySelectorAll(".category-chip").forEach(chip=>{
        const selected=chip.dataset.categoryId===current;
        chip.classList.toggle("is-active",selected);
        chip.setAttribute("aria-current",selected?"location":"false");
      });
      updateChipPosition(current);
    }
  }
  function queueActiveUpdate(){
    if(scrollFrame)return;
    scrollFrame=requestAnimationFrame(()=>{scrollFrame=0;updateActiveCategory();});
  }
  function goToCategory(id){
    const section=$("category-"+id);if(!section)return;
    activeId=id;
    rail.querySelectorAll(".category-chip").forEach(chip=>{
      const selected=chip.dataset.categoryId===id;
      chip.classList.toggle("is-active",selected);
      chip.setAttribute("aria-current",selected?"location":"false");
    });
    updateChipPosition(id);
    const offset=(header?.getBoundingClientRect().height||68)+(sticky?.getBoundingClientRect().height||124)+10;
    window.scrollTo({top:section.getBoundingClientRect().top+window.scrollY-offset,behavior:"smooth"});
  }
  function goToDish(item){
    search.value=item.name;activeFilter="all";updateFilterButtons();hideSuggestions();renderMenu();
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      const target=$(item.domId);if(!target)return;
      const offset=(header?.getBoundingClientRect().height||68)+(sticky?.getBoundingClientRect().height||124)+8;
      window.scrollTo({top:target.getBoundingClientRect().top+window.scrollY-offset,behavior:"smooth"});
      target.classList.add("is-search-match");
      window.setTimeout(()=>target.classList.remove("is-search-match"),1800);
    }));
  }
  rail.addEventListener("click",event=>{
    const chip=event.target.closest("[data-category-id]");if(!chip)return;
    const id=chip.dataset.categoryId;
    if(!document.getElementById("category-"+id)){search.value="";activeFilter="all";updateFilterButtons();renderMenu();}
    hideSuggestions();goToCategory(id);
  });
  suggestions.addEventListener("click",event=>{
    const category=event.target.closest("[data-suggestion-category]");
    if(category){search.value="";activeFilter="all";updateFilterButtons();hideSuggestions();renderMenu();goToCategory(category.dataset.suggestionCategory);return;}
    const dish=event.target.closest("[data-suggestion-item]");
    if(dish){const item=items.find(entry=>entry.domId===dish.dataset.suggestionItem);if(item)goToDish(item);}
  });
  document.querySelector(".menu-filters").addEventListener("click",event=>{
    const button=event.target.closest("[data-filter]");if(!button)return;
    activeFilter=button.dataset.filter;updateFilterButtons();renderMenu();renderSuggestions();
  });
  search.addEventListener("input",()=>{renderMenu();renderSuggestions();});
  search.addEventListener("focus",renderSuggestions);
  search.addEventListener("keydown",event=>{
    if(event.key==="Escape")hideSuggestions();
    if(event.key==="ArrowDown"&&!suggestions.hidden){
      const first=suggestions.querySelector("button");
      if(first){event.preventDefault();first.focus();}
    }
  });
  suggestions.addEventListener("keydown",event=>{
    if(event.key==="Escape"){hideSuggestions();search.focus();}
  });
  document.addEventListener("click",event=>{
    if(!event.target.closest(".menu-search-wrap"))hideSuggestions();
  });
  clear.addEventListener("click",()=>{search.value="";renderMenu();hideSuggestions();search.focus();});
  $("resetFilters").addEventListener("click",()=>{search.value="";activeFilter="all";updateFilterButtons();renderMenu();hideSuggestions();});
  const navToggle=$("navToggle"),nav=$("siteNav");
  if(navToggle&&nav){
    navToggle.addEventListener("click",()=>{
      const opened=nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded",String(opened));
      navToggle.textContent=opened?"×":"☰";
    });
    nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
      nav.classList.remove("is-open");navToggle.setAttribute("aria-expanded","false");navToggle.textContent="☰";
    }));
  }
  document.addEventListener("restaurantlanguagechange",event=>{
    language=event.detail.language;
    search.placeholder=t("Search dishes in English or Telugu…","ఇంగ్లీష్ లేదా తెలుగులో వంటకాలను వెతకండి…");
    search.setAttribute("aria-label",search.placeholder);
    clear.setAttribute("aria-label",t("Clear search","వెతుకులాటను తొలగించండి"));
    renderMenu();renderSuggestions();
  });
  document.querySelectorAll("[data-year]").forEach(node=>node.textContent=String(new Date().getFullYear()));
  window.addEventListener("scroll",queueActiveUpdate,{passive:true});
  window.addEventListener("resize",queueActiveUpdate);
  renderMenu();
  if(window.location.hash.startsWith("#category-")){
    const id=decodeURIComponent(window.location.hash.slice("#category-".length));
    requestAnimationFrame(()=>requestAnimationFrame(()=>goToCategory(id)));
  }else queueActiveUpdate();
})();