/* Fernandes homepage hero: drone video of Keizerstraat.
   - Every homepage view: the sign switches on (a still with the letters unlit flickers away), then the drone pulls back.
   - The headline is compact, so the building and its labels get the frame. Hovering the text block (mouse) or
     tabbing into it opens the full text; it closes again when the pointer or focus leaves.
   - The video is 14.4 s forward + 14.4 s backward (0-18 s of the flight at 1.25x), so it loops without a cut.
   - Labels follow the building (points tracked from the footage, 6 samples a second over the forward half).
   - Open / closed status in Suriname time; when closed it shows the roadside number.
   Reduced motion or Save-Data: a still of the wide shot, compact headline, labels, no video. */
(() => {
  const hero = document.querySelector('.hero[data-drone]');
  if (!hero) return;
  const V = '../assets/video/';
  const root = document.documentElement;
  const media = hero.querySelector('.hero__media');
  const video = media.querySelector('video');
  const off = media.querySelector('.hero__off');
  const layer = hero.querySelector('.hero__pins');
  const T = {"gac":[[-0.1639,0.3472],[-0.1635,0.3477],[-0.1633,0.3481],[-0.1628,0.3482],[-0.1624,0.3483],[-0.1621,0.3488],[-0.1619,0.3497],[-0.1617,0.3512],[-0.1615,0.3523],[-0.1613,0.353],[-0.1611,0.3536],[-0.1613,0.3544],[-0.1616,0.3551],[-0.1619,0.3559],[-0.1619,0.357],[-0.1611,0.3575],[-0.1586,0.3575],[-0.1545,0.358],[-0.1479,0.3583],[-0.1401,0.3586],[-0.1302,0.3595],[-0.12,0.3602],[-0.1078,0.3636],[-0.094,0.3677],[-0.0793,0.3719],[-0.0632,0.3759],[-0.0465,0.3798],[-0.0282,0.3828],[-0.0104,0.3829],[0.0074,0.3834],[0.0255,0.3838],[0.0429,0.3839],[0.0595,0.3856],[0.0762,0.3878],[0.0927,0.3896],[0.1075,0.3912],[0.1217,0.3927],[0.1353,0.3956],[0.1485,0.3992],[0.1615,0.4033],[0.1736,0.4061],[0.1851,0.4072],[0.1958,0.4075],[0.2061,0.4074],[0.2159,0.407],[0.2258,0.4068],[0.2353,0.4081],[0.2442,0.4089],[0.2526,0.4093],[0.2607,0.4095],[0.2684,0.4098],[0.2756,0.4101],[0.2826,0.4094],[0.2893,0.4086],[0.2955,0.408],[0.3013,0.4073],[0.3068,0.4064],[0.3121,0.4053],[0.3171,0.4037],[0.3218,0.4022],[0.3263,0.4008],[0.3307,0.3993],[0.3349,0.3975],[0.3389,0.3958],[0.3424,0.3942],[0.3459,0.3925],[0.3493,0.3909],[0.3525,0.3891],[0.3555,0.3871],[0.3585,0.3855],[0.3613,0.3836],[0.364,0.3821],[0.3667,0.3808],[0.3692,0.38],[0.3716,0.3791],[0.3739,0.3781],[0.3761,0.3773],[0.3783,0.3768],[0.3803,0.377],[0.3823,0.3769],[0.3841,0.3765],[0.386,0.3762],[0.3878,0.3766],[0.3895,0.377],[0.3911,0.3773],[0.3927,0.3773],[0.3942,0.3771]],"showroom":[[0.7625,0.8636],[0.7624,0.8636],[0.7623,0.8635],[0.7624,0.8632],[0.7626,0.863],[0.7624,0.8633],[0.7622,0.8643],[0.762,0.866],[0.7619,0.8672],[0.7618,0.868],[0.7616,0.8687],[0.7613,0.8694],[0.761,0.8702],[0.7608,0.8709],[0.7606,0.8721],[0.7604,0.8717],[0.7593,0.8697],[0.7572,0.8664],[0.7547,0.8611],[0.7508,0.854],[0.7465,0.8464],[0.7403,0.8368],[0.7322,0.8291],[0.7233,0.8211],[0.714,0.8118],[0.7055,0.8008],[0.6971,0.7862],[0.6885,0.7699],[0.6799,0.7518],[0.6711,0.7337],[0.6623,0.716],[0.6539,0.6989],[0.6458,0.6846],[0.638,0.6718],[0.6308,0.6597],[0.6242,0.6484],[0.6177,0.6378],[0.6116,0.6295],[0.606,0.6226],[0.6009,0.6172],[0.5961,0.6111],[0.5915,0.6038],[0.5872,0.5961],[0.5832,0.5885],[0.5793,0.5812],[0.576,0.5745],[0.573,0.5699],[0.5702,0.5651],[0.5677,0.5602],[0.5654,0.5553],[0.5632,0.551],[0.5611,0.5469],[0.5593,0.542],[0.5575,0.5369],[0.5556,0.5323],[0.5539,0.5277],[0.5521,0.5232],[0.5505,0.5186],[0.5488,0.5138],[0.5472,0.5091],[0.5456,0.5048],[0.5443,0.5005],[0.5431,0.4959],[0.5418,0.4916],[0.5404,0.4876],[0.5391,0.4835],[0.5379,0.4796],[0.5367,0.4758],[0.5357,0.4717],[0.5347,0.4681],[0.5338,0.4644],[0.5329,0.461],[0.532,0.4581],[0.5312,0.4556],[0.5304,0.4531],[0.5297,0.4505],[0.529,0.4483],[0.5282,0.4464],[0.5275,0.4452],[0.5268,0.4438],[0.5262,0.4421],[0.5256,0.4406],[0.525,0.4398],[0.5244,0.4391],[0.5238,0.4383],[0.5232,0.4371],[0.5227,0.4359]],"workshop":[[0.5487,-0.1546],[0.5485,-0.1538],[0.5483,-0.1532],[0.5484,-0.1531],[0.5486,-0.1528],[0.5486,-0.1518],[0.5486,-0.1502],[0.5485,-0.1479],[0.5487,-0.1462],[0.5487,-0.1451],[0.5485,-0.144],[0.5482,-0.143],[0.5478,-0.1424],[0.5476,-0.1417],[0.5474,-0.1404],[0.547,-0.1388],[0.5459,-0.1348],[0.5444,-0.1281],[0.5425,-0.1202],[0.5408,-0.1116],[0.5385,-0.1002],[0.5363,-0.0868],[0.5345,-0.07],[0.5315,-0.0463],[0.5294,-0.0274],[0.5281,-0.0101],[0.5291,-0.0011],[0.5297,0.0076],[0.5293,0.0161],[0.53,0.023],[0.5303,0.0304],[0.5304,0.0375],[0.5304,0.0454],[0.5301,0.0538],[0.5297,0.0617],[0.5293,0.0693],[0.5289,0.0768],[0.5286,0.085],[0.5283,0.0937],[0.5278,0.1023],[0.5272,0.1097],[0.5266,0.1156],[0.5262,0.1206],[0.5256,0.1252],[0.5254,0.1295],[0.5256,0.1336],[0.5258,0.1389],[0.5259,0.1437],[0.526,0.1481],[0.5263,0.1521],[0.5265,0.1562],[0.5265,0.1603],[0.5267,0.1635],[0.5269,0.1663],[0.5268,0.1695],[0.5265,0.1723],[0.5261,0.175],[0.5258,0.1774],[0.5254,0.1794],[0.5249,0.1813],[0.5244,0.1832],[0.5241,0.185],[0.5238,0.1862],[0.5235,0.1876],[0.523,0.1892],[0.5226,0.1906],[0.5222,0.1921],[0.5218,0.1933],[0.5214,0.1942],[0.5211,0.1955],[0.5208,0.1965],[0.5205,0.1977],[0.5202,0.1991],[0.5199,0.2009],[0.5196,0.2026],[0.5194,0.2041],[0.5191,0.2058],[0.5189,0.2076],[0.5186,0.2102],[0.5184,0.2123],[0.5181,0.2141],[0.5179,0.216],[0.5177,0.2184],[0.5174,0.2209],[0.5171,0.2231],[0.5168,0.225],[0.5165,0.2267]],"yard":[[1.299,0.4121],[1.2986,0.4122],[1.2979,0.4121],[1.2977,0.4118],[1.2976,0.4117],[1.2969,0.4125],[1.2963,0.4141],[1.2958,0.4164],[1.2956,0.4182],[1.2954,0.4193],[1.2952,0.4202],[1.2948,0.4209],[1.2946,0.4216],[1.2945,0.4221],[1.2946,0.4233],[1.2928,0.4236],[1.2868,0.4243],[1.2773,0.4254],[1.2664,0.4253],[1.251,0.4253],[1.2339,0.426],[1.2094,0.4283],[1.1837,0.4353],[1.1503,0.4448],[1.1195,0.452],[1.0916,0.4571],[1.0719,0.4564],[1.0537,0.4534],[1.0315,0.4492],[1.0133,0.4453],[0.9952,0.4417],[0.9774,0.4384],[0.9598,0.437],[0.943,0.4363],[0.9271,0.4355],[0.9117,0.4347],[0.8968,0.4339],[0.8823,0.4346],[0.8681,0.4361],[0.8548,0.4384],[0.8419,0.4399],[0.8297,0.4396],[0.818,0.4386],[0.807,0.4374],[0.7964,0.436],[0.7865,0.435],[0.7774,0.4354],[0.7687,0.4355],[0.7604,0.4352],[0.7526,0.4346],[0.7452,0.4343],[0.7382,0.434],[0.7316,0.4328],[0.7252,0.4313],[0.7188,0.43],[0.7127,0.4286],[0.7069,0.4271],[0.7012,0.4253],[0.6958,0.4232],[0.6906,0.4212],[0.6856,0.4193],[0.681,0.4173],[0.6765,0.4149],[0.6722,0.4127],[0.6678,0.4108],[0.6636,0.4087],[0.6597,0.4067],[0.656,0.4046],[0.6525,0.4023],[0.6491,0.4004],[0.6459,0.3982],[0.6428,0.3964],[0.6398,0.3949],[0.6369,0.3938],[0.6341,0.3926],[0.6315,0.3913],[0.629,0.3903],[0.6265,0.3895],[0.6241,0.3895],[0.6218,0.3891],[0.6195,0.3884],[0.6175,0.388],[0.6154,0.3881],[0.6133,0.3883],[0.6113,0.3884],[0.6094,0.3881],[0.6075,0.3877]],"trucks":[[1.2622,0.0358],[1.2617,0.0361],[1.2609,0.0363],[1.2606,0.0362],[1.2604,0.0363],[1.2598,0.0375],[1.2593,0.0394],[1.2589,0.0419],[1.2588,0.0439],[1.2585,0.0451],[1.2582,0.0462],[1.2577,0.047],[1.2575,0.0476],[1.2574,0.048],[1.2574,0.0493],[1.2553,0.0505],[1.2487,0.0542],[1.2386,0.06],[1.2266,0.0655],[1.2113,0.0724],[1.1938,0.0813],[1.1703,0.0944],[1.1474,0.1119],[1.1154,0.1361],[1.0878,0.1556],[1.0633,0.1722],[1.0496,0.1788],[1.037,0.1832],[1.0192,0.188],[1.007,0.1915],[0.9946,0.1953],[0.9823,0.1991],[0.9702,0.2045],[0.9583,0.21],[0.9469,0.2151],[0.9356,0.2202],[0.9244,0.2252],[0.9134,0.2311],[0.9023,0.2377],[0.8917,0.2446],[0.8814,0.2506],[0.8714,0.2548],[0.8617,0.2582],[0.8525,0.2613],[0.8436,0.2641],[0.8353,0.2669],[0.8274,0.271],[0.8198,0.2746],[0.8125,0.2778],[0.8056,0.2805],[0.7988,0.2834],[0.7923,0.2862],[0.7861,0.2881],[0.7801,0.2897],[0.7739,0.2915],[0.7679,0.2929],[0.7621,0.2942],[0.7564,0.2952],[0.7509,0.2957],[0.7456,0.2961],[0.7404,0.2967],[0.7355,0.2971],[0.7308,0.297],[0.7262,0.297],[0.7214,0.2973],[0.717,0.2974],[0.7127,0.2975],[0.7087,0.2974],[0.7047,0.2971],[0.7009,0.2971],[0.6973,0.2969],[0.6937,0.2969],[0.6903,0.2972],[0.687,0.2977],[0.6838,0.2983],[0.6808,0.2986],[0.6778,0.2991],[0.6749,0.2998],[0.672,0.3013],[0.6693,0.3023],[0.6666,0.303],[0.6641,0.3039],[0.6615,0.3053],[0.6591,0.3067],[0.6566,0.308],[0.6542,0.3089],[0.652,0.3097]]};
  const FPS = 6, HALF = 346 / 24, VW = 1920, VH = 1080;

  // ---------- open / closed (Keizerstraat, America/Paramaribo, UTC-3) ----------
  const status = hero.querySelector('.hero__status');
  if (status) {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Paramaribo', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map((x) => [x.type, x.value]));
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const day = days.indexOf(p.weekday), mins = (+p.hour) * 60 + (+p.minute);
    const H = (d) => (d >= 1 && d <= 5 ? [480, 990] : d === 6 ? [540, 780] : null);
    const fmt = (m) => Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0');
    const today = H(day);
    if (today && mins >= today[0] && mins < today[1]) {
      status.dataset.state = 'open';
      status.innerHTML = '<i></i>Open now · until ' + fmt(today[1]);
    } else {
      let d = day, when = '';
      if (today && mins < today[0]) when = 'today ' + fmt(today[0]);
      else for (let k = 1; k <= 7; k++) { d = (day + k) % 7; if (H(d)) { when = (k === 1 ? 'tomorrow' : names[d]) + ' ' + fmt(H(d)[0]); break; } }
      const night = mins >= 17 * 60 || mins < 5 * 60;
      const tel = night ? ['+5978912388', '891-2388'] : ['+5978918778', '891-8778'];
      status.dataset.state = 'closed';
      status.innerHTML = '<i></i>Closed · opens ' + when + '<a href="tel:' + tel[0] + '">24/7 roadside ' + tel[1] + '</a>';
    }
  }

  // ---------- labels ----------
  const pins = [...layer.querySelectorAll('.pin[data-pt]')].map((el) => ({ el, pt: T[el.dataset.pt], from: +(el.dataset.from || 0) }));
  const at = (pt, ft) => {
    const f = Math.max(0, Math.min(pt.length - 1, ft * FPS)), i = Math.floor(f), j = Math.min(pt.length - 1, i + 1), k = f - i;
    return [pt[i][0] + (pt[j][0] - pt[i][0]) * k, pt[i][1] + (pt[j][1] - pt[i][1]) * k];
  };
  const place = (ft) => {
    const r = media.getBoundingClientRect();
    const s = Math.max(r.width / VW, r.height / VH), dw = VW * s, dh = VH * s, ox = (r.width - dw) / 2, oy = (r.height - dh) / 2;
    const narrow = r.width < 760, compact = hero.classList.contains('is-compact');
    for (const p of pins) {
      const [nx, ny] = at(p.pt, ft);
      const x = ox + nx * dw, y = oy + ny * dh, fx = x / r.width, fy = y / r.height;
      const on = !narrow && ft >= p.from && fx > .03 && fx < .88 && fy > .12 && (compact
        ? fy < .6 && !(fx > .72 && fy > .5)                       // compact headline: only the bottom band is taken
        : (fx > .46 || fy < .36) && fy < .6);                     // large headline: keep clear of it
      p.el.classList.toggle('is-on', on);
      p.el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
    }
  };
  const compact = () => hero.classList.add('is-compact');

  // ---------- full text on hover / focus of the text block ----------
  const text = hero.querySelector('.hero__inner > div:first-child');
  if (text) {
    let tm = 0;
    const open = () => hero.classList.remove('is-compact');
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      text.addEventListener('pointerenter', () => { clearTimeout(tm); tm = setTimeout(open, 150); });
      text.addEventListener('pointerleave', () => { clearTimeout(tm); if (!text.contains(document.activeElement)) tm = setTimeout(compact, 250); });
    }
    text.addEventListener('focusin', () => { clearTimeout(tm); open(); });
    text.addEventListener('focusout', (e) => { if (!text.contains(e.relatedTarget)) { clearTimeout(tm); compact(); } });
  }

  // ---------- still mode ----------
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const save = navigator.connection && navigator.connection.saveData;
  if (reduce || save || !video.canPlayType('video/mp4')) {
    video.remove(); off.remove(); root.classList.remove('fah-intro');
    const img = new Image(); img.className = 'hero__still'; img.alt = ''; img.src = V + 'hero-end.jpg';
    media.prepend(img);
    compact(); place(HALF);
    addEventListener('resize', () => place(HALF));
    return;
  }

  // ---------- video ----------
  const wide = innerWidth >= 900;
  const av1 = video.canPlayType('video/mp4; codecs="av01.0.08M.08"') === 'probably';
  video.src = V + (wide ? (av1 ? 'hero-1080-av1.mp4' : 'hero-1080.mp4') : 'hero-720.mp4') + '?v=2';
  video.muted = true; video.loop = true; video.playsInline = true; video.preload = 'auto';

  // html.fah-intro is set in the head before first paint (sign unlit, headline waiting)
  const intro = root.classList.contains('fah-intro');
  const poster = video.dataset.poster;
  let started = false;
  const play = () => { const pr = video.play(); if (pr) pr.catch(() => {}); };
  const go = () => {
    if (started) return; started = true;
    if (!intro) { play(); return; }
    off.classList.add('is-lit');
    setTimeout(() => { play(); root.classList.remove('fah-intro'); }, 950);
    off.addEventListener('animationend', () => off.remove(), { once: true });
  };
  if (intro) {
    const lit = new Image(); lit.src = poster;
    Promise.all([lit.decode().catch(() => {}), off.decode ? off.decode().catch(() => {}) : null]).then(() => {
      video.poster = poster;
      video.addEventListener('canplay', go, { once: true });
      if (video.readyState >= 3) go();
      setTimeout(go, 2200);                    // slow network: switch the sign on anyway, the video follows
    });
    setTimeout(() => { if (!started) { root.classList.remove('fah-intro'); off.remove(); video.poster = poster; } }, 6000);
  } else {
    off.remove(); video.poster = poster;
    video.addEventListener('canplay', go, { once: true });
  }
  video.addEventListener('error', () => { root.classList.remove('fah-intro'); }, { once: true });

  // Follow the building; pause off screen.
  let visible = true, raf = 0;
  const loop = () => {
    const t = video.currentTime || 0;
    place(t <= HALF ? t : 2 * HALF - t);
    raf = visible ? requestAnimationFrame(loop) : 0;
  };
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) { if (started) play(); if (!raf) raf = requestAnimationFrame(loop); }
    else video.pause();
  }).observe(hero);
})();
