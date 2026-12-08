(() => {
  "use strict";
  const KEY="7senses-language",button=document.getElementById("languageToggle");
  let current="en";
  try{current=localStorage.getItem(KEY)==="te"?"te":"en";}catch{}
  function apply(language,persist=true){
    current=language==="te"?"te":"en";
    document.documentElement.lang=current;
    document.querySelectorAll("[data-en][data-te]").forEach(el=>{el.textContent=el.dataset[current];});
    if(button){
      const next=button.querySelector("[data-next-language]");
      if(next)next.textContent=current==="en"?"తెలుగు":"English";
      button.setAttribute("aria-label",current==="en"?"Switch language to Telugu":"Switch language to English");
      button.setAttribute("aria-pressed",String(current==="te"));
    }
    if(persist){try{localStorage.setItem(KEY,current);}catch{}}
    document.dispatchEvent(new CustomEvent("restaurantlanguagechange",{detail:{language:current}}));
  }
  window.RestaurantLanguage={get:()=>current,set:language=>apply(language)};
  if(button)button.addEventListener("click",()=>apply(current==="en"?"te":"en"));
  apply(current,false);
})();