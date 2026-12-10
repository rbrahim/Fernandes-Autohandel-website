/* About / Service pages: opening hours, roadside number of the moment, timeline arrows, booking form. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Local time in Paramaribo (UTC-3, no daylight saving), whatever the visitor's own timezone is.
  const srNow = () => {
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'America/Paramaribo', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
    const get = (t) => parts.find((p) => p.type === t).value;
    return { day: get('weekday'), mins: (+get('hour') % 24) * 60 + +get('minute') };
  };

  /* ---------- showroom / workshop open now? (Mon–Fri 8:00–16:30, Sat 9:00–13:00) ---------- */
  const HOURS = { Mon: [480, 990], Tue: [480, 990], Wed: [480, 990], Thu: [480, 990], Fri: [480, 990], Sat: [540, 780] };
  const openState = () => {
    const { day, mins } = srNow();
    const h = HOURS[day];
    const open = !!h && mins >= h[0] && mins < h[1];
    $$('[data-open-now]').forEach((el) => {
      el.classList.toggle('is-open', open);
      el.textContent = open ? 'Open now' : 'Closed now';
    });
  };

  /* ---------- roadside: day number 05:00–17:00, night number 17:00–05:00 ---------- */
  const roadside = () => {
    const { mins } = srNow();
    const day = mins >= 300 && mins < 1020;
    $$('[data-rs]').forEach((el) => el.classList.toggle('is-now', (el.dataset.rs === 'day') === day));
  };

  openState(); roadside();
  setInterval(() => { openState(); roadside(); }, 60000);

  /* ---------- timeline: slow auto-scroll + arrows ---------- */
  const tl = $('.tl');
  let pauseTimeline = () => {};
  if (tl) {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const SPEED = 30;                       // px per second: calm enough to read along
    let pos = 0, last = 0, visible = false, hold = 0, raf = 0, returning = false;
    const max = () => tl.scrollWidth - tl.clientWidth;
    const pause = (ms) => { hold = performance.now() + ms; tl.style.scrollSnapType = ''; };
    pauseTimeline = pause;
    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const dt = last ? Math.min(now - last, 1000) : 0;   // time-based, so a throttled frame rate keeps the same speed
      last = now;
      if (!visible || now < hold || returning || max() <= 0) return;
      tl.style.scrollSnapType = 'none';     // snapping would fight a slow continuous scroll
      if (Math.abs(tl.scrollLeft - pos) > 2) pos = tl.scrollLeft;   // the visitor moved it: continue from there
      pos += SPEED * dt / 1000;
      if (pos >= max()) {
        pos = max(); tl.scrollLeft = pos;
        returning = true;                   // rest on 2026, then glide back to the beginning
        setTimeout(() => {
          tl.style.scrollSnapType = '';
          tl.scrollTo({ left: 0, behavior: 'smooth' });
          setTimeout(() => { pos = 0; returning = false; hold = performance.now() + 2500; }, 1400);
        }, 2500);
        return;
      }
      tl.scrollLeft = pos;
    };
    if (!reduce) {
      new IntersectionObserver((es) => { visible = es[0].isIntersecting; }, { threshold: 0.4 }).observe(tl);
      ['pointerenter', 'focusin', 'touchstart'].forEach((ev) => tl.addEventListener(ev, () => pause(1e9), { passive: true }));
      ['pointerleave', 'focusout', 'touchend'].forEach((ev) => tl.addEventListener(ev, () => pause(2000), { passive: true }));
      tl.addEventListener('wheel', () => pause(4000), { passive: true });
      hold = performance.now() + 1500;      // let the block settle before it starts moving
      raf = requestAnimationFrame(tick);
    }
  }
  $$('[data-tl-dir]').forEach((b) => b.addEventListener('click', () => {
    if (!tl) return;
    pauseTimeline(6000);
    const w = tl.firstElementChild ? tl.firstElementChild.getBoundingClientRect().width + 12 : 300;
    tl.scrollBy({ left: w * 2 * +b.dataset.tlDir, behavior: 'smooth' });
  }));

  /* ---------- booking form: brand -> model, demo submit ---------- */
  const form = $('#book-form');
  if (form) {
    const brand = $('#b-brand'), model = $('#b-model');
    const models = (window.FAH_MODELS || []);
    const fill = () => {
      const list = models.filter((m) => m.brand === brand.value);
      model.innerHTML = '<option value="">Choose a model</option>' +
        list.map((m) => `<option>${m.name}</option>`).join('') + '<option>Other / older model</option>';
      model.disabled = !brand.value || brand.value === 'Other';
      if (brand.value === 'Other') model.innerHTML = '<option>Other brand</option>';
    };
    brand.addEventListener('change', fill);
    // deep link from a model page: service.html?model=hr-v
    const want = new URLSearchParams(location.search).get('model');
    const m = want && models.find((x) => x.id === want);
    if (m) { brand.value = m.brand; fill(); model.value = m.name; }
    else fill();
    const d = $('#b-date');
    if (d) d.min = new Date().toISOString().slice(0, 10);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const missing = $$('[required]', form).filter((i) => !i.value.trim());
      $$('[aria-invalid]', form).forEach((i) => i.removeAttribute('aria-invalid'));
      missing.forEach((i) => i.setAttribute('aria-invalid', 'true'));
      if (missing.length) { missing[0].focus(); return; }
      // HTML phase: open the visitor's mail app with the request filled in, addressed to the KCC.
      // In the CMS build this becomes a server-side form that mails the KCC directly.
      const to = form.dataset.mailto || 'KCC@Fernandes.sr';
      const lines = [...new FormData(form).entries()].filter(([, v]) => String(v).trim())
        .map(([k, v]) => `${(form.querySelector(`[name="${k}"]`)?.closest('label')?.firstChild?.textContent || k).trim()}: ${v}`);
      const subject = 'Service appointment request' + (brand.value ? ` · ${brand.value} ${model.value || ''}`.trimEnd() : '');
      location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
      form.classList.add('sent');
    });
  }

  /* ---------- generic demo forms (rental, lease): validate, show the thank-you, never send ---------- */
  $$('form[data-demo]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    $$('[aria-invalid]', f).forEach((i) => i.removeAttribute('aria-invalid'));
    const missing = $$('[required]', f).filter((i) => !i.value.trim());
    missing.forEach((i) => i.setAttribute('aria-invalid', 'true'));
    if (missing.length) { missing[0].focus(); return; }
    f.classList.add('sent');
  }));

  /* ---------- rental: fleet, rate table and calculator (data: FAH_RENTAL) ---------- */
  const R = window.FAH_RENTAL;
  const usd = (n) => 'USD ' + n.toLocaleString('en-US');
  if (R) {
    const IMG = document.body.dataset.img || '../assets/img/';
    const catName = (id) => R.categories.find((c) => c.id === id).name;
    const lowest = (id) => Math.min(...R.fleet.filter((v) => v.cat === id).map((v) => v.month));

    // category tiles
    const tiles = $('#rent-cats');
    if (tiles) tiles.innerHTML = R.categories.map((c) => `<a href="#reserve" data-rent="${c.id}"><img src="${IMG + c.img}" alt="" style="object-position:${c.pos}"><span class="from-price">from ${usd(lowest(c.id))} / day</span><b>${c.name}</b><span>${c.blurb}</span></a>`).join('');

    // rate table
    const table = $('#rent-rates');
    if (table) table.innerHTML = '<thead><tr><th>Category</th><th>Vehicle</th><th class="num">Weekly basis</th><th class="num">Monthly basis</th></tr></thead><tbody>' +
      R.fleet.map((v) => `<tr><td>${catName(v.cat)}</td><td>${v.name}</td><td class="num">${usd(v.week)}</td><td class="num">${usd(v.month)}</td></tr>`).join('') + '</tbody>';

    // calculator
    const rVeh = $('#r-vehicle'), rFrom = $('#r-from'), rTo = $('#r-to'), out = $('#r-out');
    if (rVeh && rFrom && rTo && out) {
      rVeh.innerHTML = '<option value="">Choose a vehicle</option>' + R.categories.map((c) => `<optgroup label="${c.name}">` +
        R.fleet.map((v, i) => v.cat === c.id ? `<option value="${i}">${v.name}</option>` : '').join('') + '</optgroup>').join('');
      const today = new Date().toISOString().slice(0, 10);
      rFrom.min = today; rTo.min = today;
      const calc = () => {
        if (rFrom.value) rTo.min = rFrom.value;
        const v = R.fleet[rVeh.value];
        const n = rFrom.value && rTo.value ? Math.round((new Date(rTo.value) - new Date(rFrom.value)) / 864e5) : 0;
        if (!v || !rFrom.value || !rTo.value) { out.innerHTML = '<p class="days-out">Choose a vehicle and your dates to see the price.</p>'; return; }
        if (n < 1) { out.innerHTML = '<p class="days-out">The return date must be after the pick-up date.</p>'; return; }
        const monthly = n >= R.monthFrom;
        const rate = monthly ? v.month : v.week;
        out.innerHTML = `<div><small>${n} ${n === 1 ? 'day' : 'days'} · ${usd(rate)} per day</small><div class="big">${usd(rate * n)}</div></div>
          <dl><dt>Rate</dt><dd>${monthly ? 'Monthly basis' : 'Weekly basis'}</dd><dt>Deposit</dt><dd>${usd(R.deposit)}</dd><dt>Included</dt><dd>${(R.kmPerDay * n).toLocaleString('en-US')} km</dd></dl>`;
      };
      [rVeh, rFrom, rTo].forEach((i) => i.addEventListener('input', calc));
      calc();
      // a category tile pre-selects the first vehicle of that category
      $$('[data-rent]').forEach((a) => a.addEventListener('click', () => { const i = R.fleet.findIndex((v) => v.cat === a.dataset.rent); if (i >= 0) { rVeh.value = String(i); calc(); } }));
    }
  }

  /* ---------- lease request: model list from the catalogue, per brand ---------- */
  const lModel = $('#l-model');
  if (lModel) {
    const models = window.FAH_MODELS || [];
    const group = (label, list) => `<optgroup label="${label}">` + list.map((m) => `<option>${m.brand} ${m.name}</option>`).join('') + '</optgroup>';
    lModel.innerHTML = '<option value="">Choose a model</option>' +
      ['Honda', 'GAC', 'Isuzu'].map((b) => group(b, models.filter((m) => m.world === 'vehicles' && m.brand === b))).join('') +
      group('Trucks', models.filter((m) => m.world === 'trucks')) + '<option>Not sure yet, advise me</option>';
  }
})();
