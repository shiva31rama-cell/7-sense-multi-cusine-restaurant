(() => {
  "use strict";
  const grid = document.getElementById("specialPageGrid");
  if (!grid) return;
  const groups = window.RESTAURANT_MENU || [];
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[char]);
  const slug = (value) => String(value).toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const signatures = groups.flatMap((group) => group.items
    .filter((entry) => entry.includes("special"))
    .map((entry) => ({
      groupId:group.id, category:group.en, categoryTe:group.te,
      name:entry[0], telugu:entry[1], price:entry[2], type:entry[3]
    })));

  grid.innerHTML = signatures.map((item, index) => {
    const type = item.type === "veg" ? "VEG · వెజ్" : item.type === "nonveg"
      ? "NON-VEG · నాన్ వెజ్" : "VEG / NON-VEG";
    const amount = item.price === "—" ? "—" : "₹" + escapeHtml(item.price);
    return `<article class="special-page-card" id="signature-${slug(item.name)}">
      <div class="special-page-photo">
        <img data-category-image="${escapeHtml(item.groupId)}" alt="" loading="lazy">
        <div class="photo-placeholder"><span>7S</span><small>7 SENSES SIGNATURE</small></div>
        <span class="special-card-number">${String(index+1).padStart(2,"0")}</span>
      </div>
      <div class="special-page-copy">
        <span class="signature-ribbon-inline">✦ CHEF'S SIGNATURE</span>
        <h2 lang="en">${escapeHtml(item.name)}</h2>
        <p class="special-page-telugu" lang="te">${escapeHtml(item.telugu)}</p>
        <div class="special-page-meta"><span>${escapeHtml(item.category)}<small lang="te">${escapeHtml(item.categoryTe)}</small><small>${type}</small></span><strong>${amount}</strong></div>
      </div>
    </article>`;
  }).join("");

  grid.querySelectorAll("[data-category-image]").forEach((image) => {
    const id = image.dataset.categoryImage;
    const extensions = ["webp","jpg","jpeg","png"];
    let index = 0;
    image.onerror = () => {
      index++;
      if (index < extensions.length) image.src = "assets/categories/" + id + "." + extensions[index];
      else image.classList.add("is-missing");
    };
    image.onload = () => image.classList.add("is-loaded");
    image.src = "assets/categories/" + id + "." + extensions[index];
  });

  const navToggle = document.getElementById("navToggle");
  const nav = document.getElementById("siteNav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const opened = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(opened));
      navToggle.textContent = opened ? "×" : "☰";
    });
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded","false");
      navToggle.textContent = "☰";
    }));
  }
  document.querySelectorAll("[data-year]").forEach((node) => node.textContent = String(new Date().getFullYear()));
})();