(() => {
  "use strict";
  const grid = document.getElementById("specialPageGrid");
  if (!grid) return;
  const groups = window.RESTAURANT_MENU || [];
  let language = document.documentElement.lang === "te" ? "te" : "en";
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[char]);
  const items = groups.flatMap((group) => group.items
    .filter((entry) => entry.includes("special"))
    .map((entry) => ({
      category:group.en, categoryTe:group.te,
      name:entry[0], telugu:entry[1], price:entry[2], type:entry[3]
    })));
  const text = (en, te) => language === "te" ? te : en;
  const slug = (value) => String(value).toLowerCase()
    .normalize("NFD").replace(/[\\u0300-\\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  function foodType(type) {
    if (type === "veg") return text("VEGETARIAN", "శాకాహారం");
    if (type === "nonveg") return text("NON-VEGETARIAN", "మాంసాహారం");
    return text("VEG / NON-VEG", "శాకాహారం / మాంసాహారం");
  }
  function render() {
    const count = document.getElementById("signatureCount");
    if (count) count.textContent = String(items.length).padStart(2, "0");
    grid.innerHTML = items.map((item, index) => {
      const price = item.price === "—"
        ? '<span class="signature-price-unlisted">' + text("Not listed", "ధర లేదు") + '</span>'
        : '<strong>₹' + escapeHtml(item.price) + '</strong>';
      return `
        <article class="signature-editorial-card" id="signature-${slug(item.name)}">
          <div class="signature-card-topline">
            <span class="signature-index">${String(index + 1).padStart(2, "0")}</span>
            <span class="signature-card-category">${escapeHtml(item.category)}</span>
            <span class="signature-card-mark" aria-hidden="true">7S</span>
          </div>
          <div class="signature-card-content">
            <p class="signature-card-kicker">${text("A 7 SENSES SIGNATURE", "7 సెన్సెస్ ప్రత్యేకత")}</p>
            <h3 lang="en">${escapeHtml(item.name)}</h3>
            <p class="signature-card-telugu" lang="te">${escapeHtml(item.telugu)}</p>
          </div>
          <div class="signature-card-bottom">
            <div class="signature-card-details">
              <span class="signature-food-type">${foodType(item.type)}</span>
              <span class="signature-card-category-te" lang="te">${escapeHtml(item.categoryTe)}</span>
            </div>
            <div class="signature-card-price">${price}</div>
          </div>
        </article>`;
    }).join("");
  }
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("siteNav");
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
      toggle.setAttribute("aria-label", "Open navigation");
      toggle.textContent = "☰";
    }));
  }
  document.addEventListener("restaurantlanguagechange", (event) => {
    language = event.detail.language;
    render();
  });
  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });
  render();
})();