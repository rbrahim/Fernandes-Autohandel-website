/*
 * Shared nav (version 2): builds the Vehicles menu from FAH_MODELS and handles open/close.
 * The menu shows one row per brand; inside a brand the models are grouped by category
 * (Sedan, Compact SUV, SUV, ...). Trucks have their own menu (data-mega="trucks") and page (trucks.html).
 * Page settings on <body>:
 *   data-home="index.html"     where homepage anchors live ("" = this page)
 *   data-img="../assets/img/"  image base path
 */
(function () {
  const MODELS = window.FAH_MODELS || [];
  const WORLDS = window.FAH_WORLDS || {};
  const BRANDS = window.FAH_BRANDS || {};
  const TYPE_ORDER = window.FAH_TYPE_ORDER || [];
  const body = document.body;
  const HOME = body.dataset.home || '';
  const IMG = body.dataset.img || '../assets/img/';
  const touch = matchMedia('(hover: none)').matches;

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const price = (m) => (m.from ? 'USD ' + m.from.toLocaleString('en-US') : 'Price on request');
  const href = (m) => m.page || (m.world === 'trucks' ? 'trucks.html#' + m.id : (BRANDS[m.brand] ? BRANDS[m.brand].page : HOME + '#vehicles'));
  const home = (anchor) => HOME + anchor;
  const byType = (a, b) => TYPE_ORDER.indexOf(a.type) - TYPE_ORDER.indexOf(b.type);
  // every vehicle now has its own model page, so the ★ marker is only shown for vehicles without one
  const star = (m) => (m.page || m.world === 'trucks' ? '' : '<i class="mstar" title="No model page yet" aria-label="(no model page yet)">★</i>');
  window.FAH = Object.assign(window.FAH || {}, { esc, price, href, IMG, MODELS, WORLDS, BRANDS, TYPE_ORDER, byType });

  const card = (m) => `<a class="mcard${m.studio ? ' mcard--studio' : ''}" href="${href(m)}" data-model="${m.id}"><span class="mcard__img"><img src="${IMG + (m.studio || m.img)}" alt="" loading="lazy" style="object-position:${m.studio ? 'center' : m.pos}"></span><b>${esc(m.name)}${star(m)}</b><span class="mcard__price">${esc(price(m))}</span></a>`;

  const vehiclesHTML = () => {
    const rows = WORLDS.vehicles.groups.map((brand) => {
      const items = MODELS.filter((m) => m.world === 'vehicles' && m.brand === brand).sort(byType);
      const types = [...new Set(items.map((m) => m.type))];
      const b = BRANDS[brand];
      const head = `<a class="mcard-row__head" href="${b.page}"><img src="${IMG + b.logo}" alt=""><b>${esc(brand)}</b><span>All ${items.length} models →</span></a>`;
      const groups = types.map((t) => `<div class="mtype"><span class="mtype__label">${esc(t)}</span><div class="mtype__list">${items.filter((m) => m.type === t).map(card).join('')}</div></div>`).join('');
      return `<div class="mcard-row">${head}<div class="mcard-row__list">${groups}</div></div>`;
    }).join('');
    const links = `<a class="mega__link" href="${home('#vehicles')}">All vehicles <span>→</span></a>` +
      `<a class="mega__link" href="compare.html">Compare models <span>⇄</span></a>` +
      `<a class="mega__link" href="used.html">Used cars <span>→</span></a>` +
      `<a class="mega__link" href="trucks.html">Trucks · Truck Center <span>→</span></a>` +
      `<a class="mega__link mega__link--accent" href="${home('#contact')}">Book a test drive <span>↗</span></a>`;
    const legend = '<p class="mega__legend">Every model has its own page</p>';
    return `<div class="mcards">${rows}</div><div class="mega__side"><span class="mono mega__side-label">More</span>${links}${legend}</div>`;
  };

  const TRUCK_ORDER = ['p-series', 'n-series', 'q-series', 'f-series'];
  const trucksHTML = () => {
    const items = MODELS.filter((m) => m.world === 'trucks').sort((a, b) => TRUCK_ORDER.indexOf(a.id) - TRUCK_ORDER.indexOf(b.id));
    const types = [...new Set(items.map((m) => m.type))];
    const b = BRANDS.Isuzu;
    const head = `<a class="mcard-row__head" href="trucks.html#series"><img src="${IMG + b.logo}" alt=""><b>Isuzu Trucks</b><span>All ${items.length} series →</span></a>`;
    const groups = types.map((t) => `<div class="mtype"><span class="mtype__label">${esc(t)}</span><div class="mtype__list">${items.filter((m) => m.type === t).map(card).join('')}</div></div>`).join('');
    const center = `<a class="mcard-row__head mtc" href="trucks.html#center"><b>Fernandes Truck Center</b><span>Martin Luther Kingweg Br290 (ARDAC Complex), Wanica</span><span>(+597) 889-8885 · 888-7945</span><span>Sales · Service · Parts →</span></a>`;
    const links = `<a class="mega__link" href="trucks.html">All trucks <span>→</span></a>` +
      `<a class="mega__link" href="trucks.html#center">Truck Center <span>→</span></a>` +
      `<a class="mega__link" href="service.html#book">Truck service <span>→</span></a>` +
      `<a class="mega__link" href="lease.html#business">Lease your fleet <span>→</span></a>` +
      `<a class="mega__link mega__link--accent" href="trucks.html#request">Request information <span>↗</span></a>`;
    return `<div class="mcards"><div class="mcard-row">${head}<div class="mcard-row__list">${groups}</div></div><div class="mcard-row mcard-row--tc">${center}</div></div><div class="mega__side"><span class="mono mega__side-label">Trucks</span>${links}<p class="mega__legend">Prices and brochures on request</p></div>`;
  };
  // About us menu: the About page sections, with Careers as its own group
  const tile = (href, img, title, sub) => `<a class="mcard mcard--tile" href="${href}"><span class="mcard__img"><img src="${IMG + img}" alt="" width="480" height="300" loading="lazy" decoding="async"></span><b>${title}</b><span class="mcard__price">${sub}</span></a>`;
  const aboutHTML = () => {
    const about = [
      tile('about.html#story', 'menu/story.jpg', 'Our story', 'Since 1953'),
      tile('about.html#values', 'menu/values.jpg', 'Mission &amp; values', 'What we stand for'),
      tile('about.html#quality', 'menu/quality.jpg', 'Quality', 'ISO 9001:2015'),
      tile('about.html#community', 'menu/community.jpg', 'Community', 'Schools, sport, social'),
      tile('about.html#visit', 'menu/visit.jpg', 'Visit us', 'Keizerstraat &amp; Wanica'),
      tile('contact.html', 'menu/contact.jpg', 'Contact', 'KCC (+597) 475046')].join('');
    const careers = [
      tile('careers.html#vacancies', 'menu/vacancies.jpg', 'Vacancies', 'Workshop, sales, parts'),
      tile('careers.html#why', 'menu/why.jpg', 'Why Fernandes', 'Training &amp; growth'),
      tile('careers.html#open-application', 'menu/team.jpg', 'Open application', 'FAH.HRM@Fernandes.sr')].join('');
    const row = (href, title, sub, list) => `<div class="mcard-row"><a class="mcard-row__head" href="${href}"><b>${title}</b><span>${sub} →</span></a><div class="mcard-row__list"><div class="mtype"><div class="mtype__list">${list}</div></div></div></div>`;
    const links = `<a class="mega__link" href="about.html">About Fernandes <span>→</span></a>` +
      `<a class="mega__link" href="careers.html">Careers <span>→</span></a>` +
      `<a class="mega__link" href="contact.html">Contact <span>→</span></a>` +
      `<a class="mega__link mega__link--accent" href="tel:+597475046">Call (+597) 475046 <span>☎</span></a>`;
    return `<div class="mcards">${row('about.html', 'About us', 'Fernandes Autohandel', about)}${row('careers.html', 'Careers', 'All vacancies', careers)}</div><div class="mega__side"><span class="mono mega__side-label">Fernandes</span>${links}<p class="mega__legend">Part of the FernandesGroup</p></div>`;
  };
  // Service menu: workshop, roadside, parts and truck service
  const WA = '<svg class="wa-ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="#25D366" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z"/><path fill="#fff" d="M8.6 7.2c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.5.7c-.1.2-.2.3 0 .6.4.7 1 1.4 1.6 1.9.7.6 1.3.9 1.6 1 .3.1.4.1.6-.1l.7-.9c.2-.2.4-.2.6-.1l1.8.9c.3.1.4.2.4.4 0 .3 0 1.1-.5 1.6-.5.6-1.4.9-2 .9-.7 0-1.6-.2-3.3-1.2-1.9-1.1-3.1-3.1-3.4-3.6-.3-.5-.9-1.6-.9-2.7s.5-1.7.7-2z"/></svg>';
  const serviceHTML = () => {
    const tiles = [
      tile('service.html#book', 'menu/book.jpg', 'Book an appointment', 'Maintenance &amp; repair'),
      tile('service.html#how', 'menu/how.jpg', 'How it works', 'From booking to pick-up'),
      tile('service.html#parts', 'menu/parts.jpg', 'Parts', 'Original parts &amp; Bosch'),
      tile('service.html#fleet', 'menu/fleet.jpg', 'Trucks &amp; fleet', 'Truck Center, Wanica')].join('');
    const roadside = `<a class="mcard-row__head mtc mtc--alert" href="service.html#roadside"><b>24/7 Roadside assistance</b><span>891-8778 · 05:00 – 17:00</span><span>891-2388 · 17:00 – 05:00</span><span>For vehicles bought at Fernandes →</span></a>`;
    const wa = `<a class="mcard-row__head mtc" href="https://wa.me/5978427943" target="_blank" rel="noopener"><b class="wa-line">${WA}WhatsApp service</b><span>842-7943</span><span>Questions about your car</span><span>Send a message →</span></a>`;
    const links = `<a class="mega__link" href="service.html">Service overview <span>→</span></a>` +
      `<a class="mega__link" href="contact.html">All contact details <span>→</span></a>` +
      `<a class="mega__link" href="tel:+597475046">KCC (+597) 475046 <span>☎</span></a>` +
      `<a class="mega__link" href="mailto:KCC@Fernandes.sr">KCC@Fernandes.sr <span>✉</span></a>` +
      `<a class="mega__link mega__link--accent" href="service.html#book">Book an appointment <span>↗</span></a>`;
    return `<div class="mcards"><div class="mcard-row"><a class="mcard-row__head" href="service.html"><b>Service</b><span>Workshop · Parts →</span></a><div class="mcard-row__list"><div class="mtype"><div class="mtype__list">${tiles}</div></div></div></div><div class="mcard-row mcard-row--tc mtc-pair">${roadside}${wa}</div></div><div class="mega__side"><span class="mono mega__side-label">Customer Contact Centre</span>${links}<p class="mega__legend">Mon – Fri 8:00 – 16:30 · Sat 9:00 – 13:00</p></div>`;
  };
  const MENUS = { vehicles: vehiclesHTML, trucks: trucksHTML, about: aboutHTML, service: serviceHTML };
  window.FAH.waIcon = WA;

  const init = () => {
    const megas = {};
    document.querySelectorAll('[data-mega]').forEach((el) => { el.innerHTML = (MENUS[el.dataset.mega] || vehiclesHTML)(); el.classList.add('mega--cards'); megas[el.dataset.mega] = el; });
    const triggers = [...document.querySelectorAll('.nav__item[data-menu]')];
    let closeTimer;
    const openMega = (w) => {
      clearTimeout(closeTimer);
      Object.entries(megas).forEach(([k, el]) => el.classList.toggle('open', k === w));
      triggers.forEach((t) => t.setAttribute('aria-expanded', String(t.dataset.menu === w)));
    };
    const closeMega = () => openMega(null);
    const closeSoon = () => { clearTimeout(closeTimer); closeTimer = setTimeout(closeMega, 220); };
    // The menu items are real links (Vehicles, Trucks, About us, Service).
    // Mouse: hover opens the dropdown, a click goes to the page.
    // Touch / small screens: the first tap opens the dropdown, a second tap goes to the page.
    // Keyboard: Enter follows the link, Arrow down or Space opens the dropdown.
    const tapToOpen = () => touch || innerWidth <= 1100;
    triggers.forEach((t) => {
      t.addEventListener('click', (e) => {
        if (!tapToOpen()) { closeMega(); return; }
        if (t.getAttribute('aria-expanded') === 'true') return;      // second tap: follow the link
        e.preventDefault();
        if (innerWidth <= 1100) body.classList.remove('menu-open');   // mobile: the sheet replaces the menu panel
        openMega(t.dataset.menu);
      });
      t.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === ' ') { e.preventDefault(); openMega(t.dataset.menu); const first = megas[t.dataset.menu] && megas[t.dataset.menu].querySelector('a'); if (first) first.focus(); }
      });
      if (!touch) { t.addEventListener('pointerenter', () => openMega(t.dataset.menu)); t.addEventListener('pointerleave', closeSoon); }
    });
    Object.values(megas).forEach((el) => {
      el.addEventListener('pointerenter', () => clearTimeout(closeTimer));
      el.addEventListener('pointerleave', closeSoon);
      el.addEventListener('click', (e) => { if (e.target.closest('a')) { closeMega(); body.classList.remove('menu-open'); } });
    });
    addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMega(); });
    addEventListener('scroll', () => { if (!document.querySelector('.mega.open:hover')) closeMega(); }, { passive: true });
    const toggle = document.querySelector('[data-menu-toggle]');
    if (toggle) toggle.addEventListener('click', closeMega);

    // WhatsApp numbers written as plain text ("WhatsApp 891-9554") become links with the WhatsApp icon
    document.querySelectorAll('dd').forEach((dd) => {
      const m = dd.textContent.trim().match(/^WhatsApp (\d{3})-(\d{4})$/);
      if (m) dd.innerHTML = `<a class="wa-link" href="https://wa.me/597${m[1]}${m[2]}" target="_blank" rel="noopener">${WA}${m[1]}-${m[2]}</a>`;
    });
    document.querySelectorAll('a[href^="https://wa.me/"] > [aria-hidden="true"], a.btn[href^="https://wa.me/"] > i').forEach((i) => { if (i.textContent.trim() === '↗') i.innerHTML = WA; });

    // About is no longer in the top bar: link it from the footer line of every page.
    document.querySelectorAll('.legal').forEach((l) => {
      if (l.querySelector('[data-about]')) return;
      const s = document.createElement('span');
      s.innerHTML = '<a data-about href="about.html">About us →</a> · <a href="careers.html">Careers</a>';
      l.insertBefore(s, l.children[1] || null);
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
