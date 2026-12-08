(() => {
  "use strict";
  const groups = window.RESTAURANT_MENU || [];
  const $ = (id) => document.getElementById(id);
  const search = $("menuSearch");
  const rail = $("catRail");
  const host = $("menuGroups");
  const sticky = $("menuTools");
  const header = document.querySelector(".site-header");
  const count = $("resultCount");
  const clear = $("clearSearch");
  const empty = $("emptyState");
  let activeFilter = "all";
  let activeId = "";
  let scrollFrame = 0;

  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[char]);
  const slug = (value) => String(value).toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const flatten = groups.flatMap((group, groupIndex) => group.items.map((entry, itemIndex) => ({
    group, groupIndex, itemIndex, name:entry[0], telugu:entry[1], price:entry[2],
    type:entry[3], spicy:entry.slice(4).includes("spicy"), special:entry.includes("special")
  })));

  function bindCategoryPhoto(image) {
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

  function matches(item, query) {
    const q = query.trim().toLocaleLowerCase();
    const text = [item.name, item.telugu, item.group.en, item.group.te].join(" ").toLocaleLowerCase();
    if (q && !text.includes(q)) return false;
    if (activeFilter === "veg" && !["veg", "both"].includes(item.type)) return false;
    if (activeFilter === "nonveg" && !["nonveg", "both"].includes(item.type)) return false;
    if (activeFilter === "spicy" && !item.spicy) return false;
    return true;
  }

  function foodMark(type) {
    if (type === "both") return '<span class="food-kind food-kind-both">VEG / NON-VEG</span>';
    if (type === "unmarked") return '<span class="food-kind food-kind-drink">BEVERAGE</span>';
    return '<span class="food-dot ' + (type === "nonveg" ? "nonveg" : "veg") + '" aria-label="' + type + '"></span>';
  }

  function priceLabel(value) {
    return value === "—" ? "—" : "₹" + escapeHtml(value);
  }

  function categoryRail(visibleGroups) {
    rail.innerHTML = visibleGroups.map((group) => `
      <button type="button" class="category-chip${group.id === activeId ? " is-active" : ""}"
        data-category-id="${escapeHtml(group.id)}" aria-current="${group.id === activeId ? "location" : "false"}">
        <span lang="en">${escapeHtml(group.en)}</span><small lang="te">${escapeHtml(group.te)}</small>
      </button>`).join("");
  }

  function renderItem(item) {
    const tags = (item.special ? '<span class="item-tag special">CHEF SPECIAL · చెఫ్ ప్రత్యేకం</span>' : "") +
      (item.spicy ? '<span class="item-tag spicy">♨ SPICY · కారం</span>' : "");
    return `<article class="menu-item">
      <div class="menu-item-top">
        <div class="menu-item-name-wrap">
          ${foodMark(item.type)}
          <h3 lang="en">${escapeHtml(item.name)}</h3>
        </div>
        <strong class="menu-price">${priceLabel(item.price)}</strong>
      </div>
      <p class="menu-item-telugu" lang="te">${escapeHtml(item.telugu)}</p>
      ${tags ? '<div class="menu-item-tags">' + tags + '</div>' : ""}
    </article>`;
  }

  function splitInTwo(rows) {
    const midpoint = Math.ceil(rows.length / 2);
    return [rows.slice(0, midpoint), rows.slice(midpoint)].filter((column) => column.length);
  }

  function renderMenu() {
    const query = search.value;
    const shownByGroup = groups.map((group) => ({
      group,
      rows: flatten.filter((item) => item.group.id === group.id && matches(item, query))
    })).filter((entry) => entry.rows.length > 0);

    const visibleTotal = shownByGroup.reduce((sum, entry) => sum + entry.rows.length, 0);
    count.textContent = visibleTotal + (visibleTotal === 1 ? " dish" : " dishes") +
      " · " + shownByGroup.length + " categories";
    clear.hidden = !query;
    empty.hidden = visibleTotal !== 0;
    host.hidden = visibleTotal === 0;

    if (shownByGroup.length && !shownByGroup.some((entry) => entry.group.id === activeId)) {
      activeId = shownByGroup[0].group.id;
    }

    categoryRail(shownByGroup);
    host.innerHTML = shownByGroup.map(({group, rows}, index) => {
      const columns = splitInTwo(rows);
      const colHtml = columns.map((column, colIndex) =>
        '<div class="menu-item-column" role="list" aria-label="Menu items column ' + (colIndex + 1) + '">' +
        column.map(renderItem).join("") + '</div>'
      ).join("");
      return `<section class="menu-category" id="category-${escapeHtml(group.id)}" data-menu-category="${escapeHtml(group.id)}">
        <header class="menu-category-head">
          <div class="menu-category-image">
            <img data-category-image="${escapeHtml(group.id)}" alt="" loading="lazy">
            <span class="category-image-fallback">7S</span>
          </div>
          <div class="menu-category-heading">
            <p class="eyebrow">7 SENSES · MULTI CUISINE</p>
            <h2 lang="en">${escapeHtml(group.en)}</h2>
            <p class="menu-category-te" lang="te">${escapeHtml(group.te)}</p>
            ${group.note ? '<small class="menu-category-note">' + escapeHtml(group.note) + '</small>' : ""}
          </div>
          <span class="menu-category-count">${String(index + 1).padStart(2,"0")}<small>${rows.length} ITEMS</small></span>
        </header>
        <div class="menu-item-columns" role="list">${colHtml}</div>
      </section>`;
    }).join("");

    host.querySelectorAll("[data-category-image]").forEach(bindCategoryPhoto);
    requestAnimationFrame(updateActiveCategory);
  }

  function updateChipPosition(id) {
    const chip = rail.querySelector('[data-category-id="' + CSS.escape(id) + '"]');
    if (!chip) return;
    const target = Math.max(0, chip.offsetLeft - rail.clientWidth / 2 + chip.clientWidth / 2);
    rail.scrollTo({left:target, behavior:"smooth"});
  }

  function updateActiveCategory() {
    const visibleSections = Array.from(host.querySelectorAll("[data-menu-category]"));
    if (!visibleSections.length) return;
    const topOffset = (header?.getBoundingClientRect().height || 68) +
      (sticky?.getBoundingClientRect().height || 124) + 12;
    let current = visibleSections[0].dataset.menuCategory;
    for (const section of visibleSections) {
      if (section.getBoundingClientRect().top <= topOffset) current = section.dataset.menuCategory;
      else break;
    }
    if (current !== activeId) {
      activeId = current;
      rail.querySelectorAll(".category-chip").forEach((chip) => {
        const selected = chip.dataset.categoryId === current;
        chip.classList.toggle("is-active", selected);
        if (selected) chip.setAttribute("aria-current","location");
        else chip.setAttribute("aria-current","false");
      });
      updateChipPosition(current);
    }
  }

  function queueActiveUpdate() {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = 0;
      updateActiveCategory();
    });
  }

  function goToCategory(id) {
    const section = document.getElementById("category-" + id);
    if (!section) return;
    activeId = id;
    rail.querySelectorAll(".category-chip").forEach((chip) => {
      const selected = chip.dataset.categoryId === id;
      chip.classList.toggle("is-active", selected);
      chip.setAttribute("aria-current", selected ? "location" : "false");
    });
    updateChipPosition(id);
    const offset = (header?.getBoundingClientRect().height || 68) +
      (sticky?.getBoundingClientRect().height || 124) + 12;
    window.scrollTo({top:section.getBoundingClientRect().top + window.scrollY - offset, behavior:"smooth"});
  }

  rail.addEventListener("click", (event) => {
    const chip = event.target.closest("[data-category-id]");
    if (!chip) return;
    const id = chip.dataset.categoryId;
    if (!document.getElementById("category-" + id)) {
      search.value = "";
      activeFilter = "all";
      document.querySelectorAll(".filter-chip").forEach((button) => {
        const active = button.dataset.filter === "all";
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
      });
      renderMenu();
    }
    goToCategory(id);
  });

  document.querySelector(".menu-filters").addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter-chip").forEach((chip) => {
      const active = chip === button;
      chip.classList.toggle("active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
    renderMenu();
  });

  search.addEventListener("input", renderMenu);
  clear.addEventListener("click", () => { search.value = ""; renderMenu(); search.focus(); });
  $("resetFilters").addEventListener("click", () => {
    search.value = "";
    activeFilter = "all";
    document.querySelectorAll(".filter-chip").forEach((chip) => {
      const active = chip.dataset.filter === "all";
      chip.classList.toggle("active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
    renderMenu();
  });

  const navToggle = $("navToggle");
  const nav = $("siteNav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const opened = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(opened));
      navToggle.textContent = opened ? "×" : "☰";
    });
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.textContent = "☰";
    }));
  }

  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });
  window.addEventListener("scroll", queueActiveUpdate, {passive:true});
  window.addEventListener("resize", queueActiveUpdate);
  renderMenu();

  if (window.location.hash.startsWith("#category-")) {
    const targetId = decodeURIComponent(window.location.hash.slice("#category-".length));
    requestAnimationFrame(() => requestAnimationFrame(() => goToCategory(targetId)));
  } else {
    queueActiveUpdate();
  }
})();