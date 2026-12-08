(() => {
  const grid = document.getElementById('specialPageGrid');
  const nav = document.getElementById('nav');
  const menu = window.RESTAURANT_MENU || [];
  if (!grid) return;

  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  })[char]);

  const signatures = menu.flatMap(group => group.items.map(item => ({
    name:item[0], telugu:item[1], price:item[2], type:item[3], flags:item.slice(4), category:group.en
  }))).filter(item => item.flags.includes('special'));

  grid.innerHTML = signatures.map(item => {
    const tag = item.type === 'veg' ? 'VEG · వెజ్' : item.type === 'nonveg' ? 'NON-VEG · నాన్ వెజ్' : 'VEG / NON-VEG · వెజ్ / నాన్ వెజ్';
    const amount = item.price === '—' ? '—' : '₹' + escapeHtml(item.price);
    return '<article class="special-page-card">' +
      '<span class="special-tag">✦ CHEF SPECIAL · చెఫ్ ప్రత్యేకం</span>' +
      '<h3 lang="en">' + escapeHtml(item.name) + '</h3>' +
      '<p class="special-te" lang="te">' + escapeHtml(item.telugu) + '</p>' +
      '<div class="special-page-meta"><span>' + escapeHtml(item.category) + '<br>' + tag + '</span><strong>' + amount + '</strong></div>' +
    '</article>';
  }).join('');

  document.getElementById('year').textContent = new Date().getFullYear();
  const toggle = document.getElementById('menuToggle');
  if (toggle && nav) toggle.addEventListener('click', () => nav.classList.toggle('open'));
  if (nav) nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));
})();