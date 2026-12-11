(() => {
  "use strict";
  const groups = window.RESTAURANT_MENU || [];
  const $ = (id) => document.getElementById(id);
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[char]);
  const slug = (value) => String(value).toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  const toggle = $("navToggle");
  const nav = $("siteNav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const opened = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(opened));
      toggle.setAttribute("aria-label", opened ? "Close navigation" : "Open navigation");
      toggle.textContent = opened ? "×" : "☰";
    });
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "☰";
    }));
  }

  const specialItems = groups.flatMap((group) => group.items
    .filter((entry) => entry.includes("special"))
    .map((entry) => ({
      groupId: group.id, category: group.en, name: entry[0], telugu: entry[1],
      price: entry[2], type: entry[3], spicy: entry.slice(4).includes("spicy")
    })));

  function bindPhoto(image) {
    const categoryId = image.dataset.categoryImage;
    const extensions = ["webp", "jpg", "jpeg", "png"];
    let index = 0;
    image.onerror = () => {
      index += 1;
      if (index < extensions.length) image.src = "assets/categories/" + categoryId + "." + extensions[index];
      else image.classList.add("is-missing");
    };
    image.onload = () => image.classList.add("is-loaded");
    image.src = "assets/categories/" + categoryId + "." + extensions[index];
  }

  function renderSignaturePreview() {
    const host = $("signaturePreview");
    if (!host) return;
    const chosen = specialItems.slice(0, 3);
    host.innerHTML = chosen.map((item, index) => {
      const id = "signature-" + slug(item.name);
      const type = item.type === "veg" ? "VEGETARIAN" : item.type === "nonveg" ? "NON-VEGETARIAN" : "VEG / NON-VEG";
      const price = item.price === "—" ? "NOT LISTED" : "₹" + escapeHtml(item.price);
      return `<a class="signature-card signature-preview-editorial" href="specials.html#${id}">
        <div class="signature-preview-topline"><span>${String(index + 1).padStart(2, "0")}</span><span>7 SENSES · SIGNATURE</span></div>
        <div class="signature-preview-copy">
          <p class="signature-preview-kicker">A HOUSE SIGNATURE</p>
          <h3 lang="en">${escapeHtml(item.name)}</h3>
          <p lang="te">${escapeHtml(item.telugu)}</p>
        </div>
        <div class="signature-preview-bottom"><span>${type}</span><strong>${price}</strong></div>
      </a>`;
    }).join("");
  }

  function renderCategoryPreview() {
    const host = $("categoryPreviewGrid");
    if (!host) return;
    host.innerHTML = groups.map((group, index) => `
      <a class="category-preview-card" href="menu.html#category-${encodeURIComponent(group.id)}">
        <div class="category-preview-photo">
          <img data-category-image="${escapeHtml(group.id)}" alt="" loading="lazy">
          <div class="photo-placeholder"><span>${String(index + 1).padStart(2,"0")}</span><small>CATEGORY IMAGE</small></div>
        </div>
        <div class="category-preview-copy">
          <span class="category-number">${String(index + 1).padStart(2,"0")}</span>
          <div><h3 lang="en">${escapeHtml(group.en)}</h3><p lang="te">${escapeHtml(group.te)}</p></div>
          <b aria-hidden="true">↗</b>
        </div>
      </a>`).join("");
    host.querySelectorAll("[data-category-image]").forEach(bindPhoto);
  }

  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });
  renderSignaturePreview();
  renderCategoryPreview();
})();