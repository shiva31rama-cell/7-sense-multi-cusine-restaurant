(() => {
  const groups = window.RESTAURANT_MENU || [];
  const $ = (id) => document.getElementById(id);
  let language = 'en';
  let activeFilter = 'all';
  let activeCategory = 'all';
  let toastTimer;

  const nav = $('nav');
  const menuToggle = $('menuToggle');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.textContent = isOpen ? '×' : '☰';
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.textContent = '☰';
    }));
  }

  const copy = {
    en: {
      heroTitle: 'Relish the<br><em>Taste of India.</em>',
      heroText: 'A menu made for every craving — from familiar favourites to signature flavours from across India.',
      viewMenu: 'View Full Menu', chefSpecials: 'Explore Chef Specials',
      heroCaption: 'Good food. Warm hospitality. Seven senses.',
      specialTitle: "Chef's <em>Specials</em>",
      specialIntro: "A selection of the restaurant's signature dishes.",
      menuTitle: 'Explore the <em>Menu</em>',
      menuIntro: 'Browse every section in the original printed-menu sequence.',
      search: 'Search in English or Telugu…',
      all: 'All items', veg: 'Veg', nonveg: 'Non-Veg', spicy: 'Spicy',
      categoryLabel: 'BROWSE CATEGORIES',
      allCategories: 'All categories',
      orderNote: 'Original printed-menu order preserved',
      noResults: 'No matching dishes',
      noResultsText: 'Try another dish name or clear the filters.',
      reset: 'Reset filters',
      reviewTitle: 'Enjoyed your visit?',
      reviewText: 'Share your experience with us on Google.',
      reviewButton: 'Write a Google Review',
      reviewHelp: 'The restaurant’s official Google review link will be connected here.',
      termsTitle: 'Terms & <em>Conditions</em>',
      terms: [
        'All prices are in local currency and inclusive of applicable taxes unless stated otherwise.',
        'Please inform our staff about any food allergies or dietary restriction before ordering.',
        'Orders once placed cannot be cancelled or modified.',
        'Outside food and beverages are not allowed inside the hotel premises.',
        'Service may take time during peak hours; we appreciate your patience.',
        'The hotel is not responsible for any loss of personal belongings.',
        'Management reserves the right to refuse service to anyone if necessary.',
        'Images shown in the menu are for reference only; actual presentation may vary.',
        'A service charge may be applicable as per hotel policy. Please check your bill carefully before making payment.'
      ],
      count: 'items', chefBadge: 'CHEF SPECIAL', spicyBadge: 'SPICY'
    },
    te: {
      heroTitle: 'భారతీయ రుచులను<br><em>ఆస్వాదించండి.</em>',
      heroText: 'మీ ప్రతి రుచికి సరిపోయే వంటకాలు — భారతదేశంలోని ప్రత్యేక రుచులతో.',
      viewMenu: 'పూర్తి మెనూ చూడండి', chefSpecials: 'చెఫ్ ప్రత్యేకాలు',
      heroCaption: 'మంచి భోజనం. ఆత్మీయ ఆతిథ్యం. సెవెన్ సెన్సెస్.',
      specialTitle: 'చెఫ్ <em>ప్రత్యేకాలు</em>',
      specialIntro: 'రెస్టారెంట్ ప్రత్యేక వంటకాల ఎంపిక.',
      menuTitle: 'మా <em>మెనూ</em> చూడండి',
      menuIntro: 'ముద్రించిన మెనూలో ఉన్న అసలు క్రమంలో అన్ని విభాగాలను చూడండి.',
      search: 'ఇంగ్లీష్ లేదా తెలుగులో వెతకండి…',
      all: 'అన్ని వంటకాలు', veg: 'శాకాహారం', nonveg: 'మాంసాహారం', spicy: 'కారం',
      categoryLabel: 'కేటగిరీలను చూడండి',
      allCategories: 'అన్ని కేటగిరీలు',
      orderNote: 'ముద్రించిన మెనూ క్రమం అలాగే ఉంచబడింది',
      noResults: 'వంటకాలు కనిపించలేదు',
      noResultsText: 'మరో పేరుతో వెతకండి లేదా ఫిల్టర్లను తొలగించండి.',
      reset: 'ఫిల్టర్లను రీసెట్ చేయండి',
      reviewTitle: 'మీ సందర్శన నచ్చిందా?',
      reviewText: 'Googleలో మీ అనుభవాన్ని పంచుకోండి.',
      reviewButton: 'Google రివ్యూ రాయండి',
      reviewHelp: 'రెస్టారెంట్ అధికారిక Google రివ్యూ లింక్‌ను ఇక్కడ అనుసంధానిస్తాము.',
      termsTitle: 'నిబంధనలు & <em>షరతులు</em>',
      terms: [
        'ప్రత్యేకంగా పేర్కొనకపోతే అన్ని ధరలు వర్తించే పన్నులతో సహా ఉంటాయి.',
        'ఆహార అలర్జీలు లేదా ఆహార పరిమితుల గురించి ఆర్డర్ చేసే ముందు సిబ్బందికి తెలియజేయండి.',
        'ఆర్డర్ చేసిన తర్వాత రద్దు చేయడం లేదా మార్చడం సాధ్యం కాదు.',
        'హోటల్ ప్రాంగణంలో బయటి ఆహారం మరియు పానీయాలు అనుమతించబడవు.',
        'రద్దీ సమయాల్లో సేవకు సమయం పట్టవచ్చు; దయచేసి సహకరించండి.',
        'వ్యక్తిగత వస్తువుల నష్టానికి హోటల్ బాధ్యత వహించదు.',
        'అవసరమైతే సేవను నిరాకరించే హక్కు యాజమాన్యానికి ఉంది.',
        'మెనూలోని చిత్రాలు సూచన కోసం మాత్రమే; వడ్డింపు మారవచ్చు.',
        'హోటల్ విధానం ప్రకారం సర్వీస్ ఛార్జ్ వర్తించవచ్చు. చెల్లించే ముందు బిల్లును పరిశీలించండి.'
      ],
      count: 'వంటకాలు', chefBadge: 'చెఫ్ ప్రత్యేకం', spicyBadge: 'కారం'
    }
  };

  const featuredNames = [
    '7th Sense Special Kabab',
    '7th Special Starter',
    '7th Sense Spl Veg Curry',
    '7th Sense Special Curry',
    '7th Sense Special Mixed Potlam Biryani',
    'Seven Sense Special Shake'
  ];

  const items = groups.flatMap((group, groupIndex) =>
    group.items.map((entry, itemIndex) => ({
      group, groupIndex, itemIndex,
      name: entry[0], telugu: entry[1], price: entry[2], type: entry[3],
      spicy: entry[4] === 'spicy' || entry[5] === 'spicy',
      special: entry.includes('special')
    }))
  );

  function showToast(message) {
    $('toast').textContent = message;
    $('toast').classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $('toast').classList.remove('show'), 3600);
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, character => ({
      '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
    })[character]);
  }

  function foodMark(type) {
    if (type === 'both') return '<span class="food-label">VEG / NON-VEG · వెజ్ / నాన్ వెజ్</span>';
    if (type === 'unmarked') return '<span class="food-label">BEVERAGE · పానీయం</span>';
    return '<span class="food-dot ' + (type === 'nonveg' ? 'nonveg' : 'veg') + '" aria-label="' + type + '"></span>';
  }

  function priceLabel(value) {
    return value === '—' ? '—' : '₹' + escapeHtml(value);
  }

  function renderSpecials() {
    const selected = items.filter(item => featuredNames.includes(item.name));
    $('specialGrid').innerHTML = selected.map(item => {
      const foodType = item.type === 'veg' ? 'VEG · వెజ్' : item.type === 'nonveg' ? 'NON-VEG · నాన్ వెజ్' : 'VEG / NON-VEG';
      return '<article class="special-card">' +
        '<div class="special-top"><span class="special-tag">✦ ' + copy[language].chefBadge + '</span><span class="special-type">' + foodType + '</span></div>' +
        '<div class="special-name-pair"><h3 lang="en">' + escapeHtml(item.name) + '</h3><p lang="te">' + escapeHtml(item.telugu) + '</p></div>' +
        '<div class="special-bottom"><span><small>' + escapeHtml(item.group.en) + '</small><small class="special-category-te" lang="te">' + escapeHtml(item.group.te) + '</small></span><strong>' + priceLabel(item.price) + '</strong></div>' +
      '</article>';
    }).join('');
  }

  function renderCategoryGallery() {
    const host = $('categoryGalleryGrid');
    if (!host) return;
    host.innerHTML = groups.map((group, index) => {
      return '<a class="category-tile" href="#category-' + group.id + '" data-gallery-category="' + group.id + '">' +
        '<div class="category-photo-frame">' +
          '<img class="category-photo" data-category-image="' + group.id + '" alt="' + escapeHtml(group.en) + ' category photograph" loading="lazy">' +
          '<div class="category-placeholder"><span class="placeholder-mark">✦</span><small>ADD CATEGORY IMAGE</small><code>' + group.id + '.webp / .jpg / .png</code></div>' +
        '</div>' +
        '<div class="category-tile-copy"><span class="category-tile-number">' + String(index + 1).padStart(2, '0') + '</span>' +
          '<div><h3 lang="en">' + escapeHtml(group.en) + '</h3><p lang="te">' + escapeHtml(group.te) + '</p></div>' +
          '<span class="category-tile-arrow" aria-hidden="true">↗</span>' +
        '</div>' +
      '</a>';
    }).join('');

    const extensions = ['webp', 'jpg', 'jpeg', 'png'];
    host.querySelectorAll('[data-category-image]').forEach(image => {
      const categoryId = image.dataset.categoryImage;
      let extensionIndex = 0;
      image.onerror = () => {
        extensionIndex += 1;
        if (extensionIndex < extensions.length) {
          image.src = 'assets/categories/' + categoryId + '.' + extensions[extensionIndex];
        } else {
          image.classList.add('missing');
        }
      };
      image.onload = () => image.classList.add('loaded');
      image.src = 'assets/categories/' + categoryId + '.' + extensions[extensionIndex];
    });
  }

  function renderCategories() {
    const allButton = '<button class="category-pill ' + (activeCategory === 'all' ? 'active' : '') + '" data-category="all"><span lang="en">All categories</span><span lang="te">అన్ని కేటగిరీలు</span></button>';
    const categoryButtons = groups.map(group =>
      '<button class="category-pill ' + (activeCategory === group.id ? 'active' : '') + '" data-category="' + group.id + '">' +
      '<span lang="en">' + escapeHtml(group.en) + '</span><span lang="te">' + escapeHtml(group.te) + '</span></button>'
    ).join('');
    $('catRail').innerHTML = allButton + categoryButtons;
  }

  function matches(item, query) {
    const term = query.trim().toLocaleLowerCase();
    const searchMatch = !term ||
      item.name.toLocaleLowerCase().includes(term) ||
      item.telugu.toLocaleLowerCase().includes(term) ||
      item.group.en.toLocaleLowerCase().includes(term) ||
      item.group.te.toLocaleLowerCase().includes(term);

    let foodMatch = true;
    if (activeFilter === 'veg') foodMatch = item.type === 'veg' || item.type === 'both';
    if (activeFilter === 'nonveg') foodMatch = item.type === 'nonveg' || item.type === 'both';
    if (activeFilter === 'spicy') foodMatch = item.spicy;
    return searchMatch && foodMatch;
  }

  function renderMenu() {
    const query = $('searchInput').value;
    const visible = items.filter(item =>
      (activeCategory === 'all' || item.group.id === activeCategory) && matches(item, query)
    );
    const grouped = new Map();
    visible.forEach(item => {
      if (!grouped.has(item.group.id)) grouped.set(item.group.id, []);
      grouped.get(item.group.id).push(item);
    });

    $('menuGroups').innerHTML = groups.map((group, index) => {
      const rows = grouped.get(group.id) || [];
      if (!rows.length) return '';
      const renderedRows = rows.map(item => {
        const tags = (item.special ? '<span class="item-tag special">' + copy[language].chefBadge + ' · చెఫ్ ప్రత్యేకం</span>' : '') +
          (item.spicy ? '<span class="item-tag spicy">♨ ' + copy[language].spicyBadge + ' · కారం</span>' : '');
        return '<article class="menu-row">' +
          '<div class="row-main">' +
            '<div class="row-bilingual"><span class="row-name-en" lang="en">' + escapeHtml(item.name) + '</span><span class="row-name-te" lang="te">' + escapeHtml(item.telugu) + '</span></div>' +
            '<div class="row-meta">' + foodMark(item.type) + (tags ? '<span class="row-tags">' + tags + '</span>' : '') + '</div>' +
          '</div>' +
          '<strong class="price">' + priceLabel(item.price) + '</strong>' +
        '</article>';
      }).join('');

      return '<section class="menu-group" id="category-' + group.id + '">' +
        '<header class="group-heading"><div class="group-title-pair"><h3 lang="en">' + escapeHtml(group.en) + '</h3><p lang="te">' + escapeHtml(group.te) + '</p>' +
        (group.note ? '<small class="group-note">' + escapeHtml(group.note) + '</small>' : '') +
        '</div><span class="group-num">' + String(index + 1).padStart(2, '0') + '</span></header>' +
        '<div class="rows">' + renderedRows + '</div></section>';
    }).join('');

    $('resultCount').textContent = visible.length + ' ' + copy[language].count;
    $('emptyState').hidden = visible.length > 0;
    $('menuGroups').hidden = visible.length === 0;
    $('clearSearch').classList.toggle('show', query.length > 0);
    renderCategories();
  }

  function renderTerms() {
    $('termsGrid').innerHTML = copy[language].terms.map((english, index) => {
      const teluguTerms = copy.te.terms[index];
      const icon = ['₹','◇','▤','⊘','◷','▣','♙','▧','☷'][index];
      return '<div class="term"><i>' + icon + '</i><div class="term-bilingual"><span lang="en">' + escapeHtml(english) + '</span><span lang="te">' + escapeHtml(teluguTerms) + '</span></div></div>';
    }).join('');
  }

  function applyLanguage() {
    const text = copy[language];
    document.documentElement.classList.toggle('telugu-mode', language === 'te');
    document.documentElement.lang = language;
    $('langLabel').textContent = language === 'en' ? 'తెలుగు' : 'English';
    $('viewTop').textContent = language === 'en' ? 'View Menu' : 'మెనూ చూడండి';
    $('heroTitle').innerHTML = text.heroTitle;
    $('heroText').textContent = text.heroText;
    $('viewMenu').textContent = text.viewMenu;
    $('viewSpecial').textContent = text.chefSpecials;
    $('heroCaption').textContent = text.heroCaption;
    $('specialHeading').innerHTML = text.specialTitle;
    $('specialIntro').textContent = text.specialIntro;
    $('menuHeading').innerHTML = text.menuTitle;
    $('menuIntro').textContent = text.menuIntro;
    $('searchInput').placeholder = text.search;
    $('allFilter').textContent = text.all;
    $('vegFilter').textContent = '◧ ' + text.veg;
    $('nonvegFilter').textContent = '◩ ' + text.nonveg;
    $('spicyFilter').textContent = '♨ ' + text.spicy;
    $('catLabel').textContent = text.categoryLabel;
    $('orderNote').textContent = text.orderNote;
    $('emptyTitle').textContent = text.noResults;
    $('emptyText').textContent = text.noResultsText;
    $('resetFilters').textContent = text.reset;
    $('reviewTitle').textContent = text.reviewTitle;
    $('reviewText').textContent = text.reviewText;
    $('reviewButton').innerHTML = escapeHtml(text.reviewButton) + ' <span>↗</span>';
    $('reviewHelp').textContent = text.reviewHelp;
    $('termsHeading').innerHTML = text.termsTitle;
    renderTerms();
    renderSpecials();
    renderCategoryGallery();
    renderMenu();
  }

  $('languageToggle').addEventListener('click', () => {
    language = language === 'en' ? 'te' : 'en';
    applyLanguage();
  });

  $('searchInput').addEventListener('input', renderMenu);
  $('clearSearch').addEventListener('click', () => {
    $('searchInput').value = '';
    renderMenu();
    $('searchInput').focus();
  });

  document.querySelector('.filters').addEventListener('click', event => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;
    activeFilter = button.dataset.filter;
    document.querySelectorAll('.filters button').forEach(item =>
      item.classList.toggle('chosen', item === button)
    );
    renderMenu();
  });

  $('categoryGalleryGrid').addEventListener('click', event => {
    const card = event.target.closest('[data-gallery-category]');
    if (!card) return;
    const groupId = card.dataset.galleryCategory;
    activeCategory = groupId;
    activeFilter = 'all';
    $('searchInput').value = '';
    document.querySelectorAll('.filters button').forEach(button =>
      button.classList.toggle('chosen', button.dataset.filter === 'all')
    );
    renderMenu();
    const section = $('category-' + groupId);
    if (section) section.scrollIntoView({behavior:'smooth', block:'start'});
  });

  $('catRail').addEventListener('click', event => {
    const button = event.target.closest('[data-category]');
    if (!button) return;
    activeCategory = button.dataset.category;
    renderMenu();
    if (activeCategory !== 'all') {
      const section = $('category-' + activeCategory);
      if (section) section.scrollIntoView({behavior:'smooth', block:'start'});
    } else {
      $('menu').scrollIntoView({behavior:'smooth', block:'start'});
    }
  });

  $('resetFilters').addEventListener('click', () => {
    activeFilter = 'all';
    activeCategory = 'all';
    $('searchInput').value = '';
    document.querySelectorAll('.filters button').forEach(item =>
      item.classList.toggle('chosen', item.dataset.filter === 'all')
    );
    renderMenu();
  });

  $('reviewButton').addEventListener('click', () => {
    showToast(language === 'en'
      ? 'The restaurant’s official Google review link has not been supplied yet.'
      : 'రెస్టారెంట్ అధికారిక Google రివ్యూ లింక్ ఇంకా అందలేదు.');
  });

  $('menuToggle').addEventListener('click', () => $('nav').classList.toggle('open'));
  document.querySelectorAll('#nav a').forEach(link =>
    link.addEventListener('click', () => $('nav').classList.remove('open'))
  );
  $('year').textContent = new Date().getFullYear();
  applyLanguage();
})();