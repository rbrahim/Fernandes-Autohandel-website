/*
 * Logo animation: the pick-up drives once over the arc on the first page of a visit,
 * and again when the mouse moves over the logo. Off for prefers-reduced-motion.
 * The logo is split into a base (arc + text, car removed) and the car, both cut from the original PNG.
 */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const IMG = document.body.dataset.img || '../assets/img/';
  const NS = 'http://www.w3.org/2000/svg';
  // arc centre line in logo pixels (267 x 146), left to right
  const P = [12,59.4,14,58.19,16,56.99,18,55.82,20,54.66,22,53.52,24,52.4,26,51.31,28,50.23,30,49.17,32,48.12,34,47.1,36,46.1,38,45.12,40,44.15,42,43.2,44,42.28,46,41.37,48,40.48,50,39.6,52,38.75,54,37.92,56,37.1,58,36.3,60,35.52,62,34.76,64,34.02,66,33.29,68,32.59,70,31.9,72,31.22,74,30.57,76,29.94,78,29.32,80,28.72,82,28.14,84,27.57,86,27.02,88,26.5,90,25.98,92,25.49,94,25.01,96,24.55,98,24.11,100,23.68,102,23.27,104,22.88,106,22.51,108,22.15,110,21.81,112,21.49,114,21.18,116,20.89,118,20.61,120,20.36,122,20.12,124,19.89,126,19.68,128,19.49,130,19.32,132,19.16,134,19.02,136,18.89,138,18.78,140,18.68,142,18.61,144,18.54,146,18.5,148,18.46,150,18.45,152,18.45,154,18.47,156,18.5,158,18.54,160,18.61,162,18.69,164,18.78,166,18.89,168,19.01,170,19.15,172,19.3,174,19.47,176,19.66,178,19.86,180,20.07,182,20.3,184,20.54,186,20.8,188,21.07,190,21.36,192,21.66,194,21.98,196,22.31,198,22.65,200,23.01,202,23.39,204,23.78,206,24.18,208,24.59,210,25.02,212,25.47,214,25.93,216,26.4,218,26.88,220,27.38,222,27.9,224,28.42,226,28.96,228,29.52,230,30.08,232,30.67,234,31.26,236,31.87,238,32.49,240,33.12,242,33.77,244,34.43,246,35.1,248,35.79,250,36.48,252,37.2,254,37.92,256,38.66].reduce((a, v, i, s) => (i % 2 ? a : a.concat([[v, s[i + 1]]])), []);
  const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const at = (s) => {
    let i = 1; while (i < P.length - 1 && L[i] < s) i++;
    const t = (s - L[i - 1]) / (L[i] - L[i - 1]), a = P[i - 1], b = P[i];
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI];
  };
  const S0 = (() => { let i = 0; while (P[i][0] < 40.0) i++; return L[i]; })();   // where the car is parked
  const THETA0 = at(S0)[2];
  const place = (car, s) => { const [x, y, r] = at(s); car.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${(r - THETA0).toFixed(2)})`); };

  const build = (img, tag) => {
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 267 146'); svg.setAttribute('class', img.className + ' logo-svg');
    svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', img.alt);
    svg.innerHTML = `<image href="${IMG}brand/anim/${tag}-base.png" width="267" height="146"/>` +
      `<g class="logo-car"><image href="${IMG}brand/anim/${tag}-car.png" x="-32.0" y="-31.15" width="65" height="37"/></g>`;
    img.replaceWith(svg);
    const car = svg.querySelector('.logo-car'); place(car, S0);
    return car;
  };

  const init = () => {
    const link = document.querySelector('.nav__logo'); if (!link) return;
    const cars = [];
    link.querySelectorAll('img').forEach((img) => cars.push(build(img, img.classList.contains('logo-on-dark') ? 'white' : 'colour')));
    let running = false;
    // A lap: up and over the top, a little way down the right side while fading out,
    // then in again from the left end of the arc, back up to where it is parked.
    const sAt = (x) => { let i = 0; while (i < P.length - 1 && P[i][0] < x) i++; return L[i]; };
    const S_OUT = sAt(212);            // just past the top: gone before the slope gets steep
    const FADE_FROM = sAt(170);
    const S_IN = sAt(14);              // left end of the arc
    const easeIn = (t) => t * t * (3 - 2 * t) * .35 + t * .65;     // gentle start, keeps rolling
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);                 // rolls to a stop
    const drive = () => {
      if (running) return; running = true;
      const D1 = 1900, GAP = 350, D2 = 1200, t0 = performance.now();
      const step = (now) => {
        const e = now - t0;
        let s, op;
        if (e < D1) {                                   // over the top and away
          s = S0 + (S_OUT - S0) * easeIn(e / D1);
          op = s < FADE_FROM ? 1 : 1 - (s - FADE_FROM) / (S_OUT - FADE_FROM);
        } else if (e < D1 + GAP) {                      // a short moment without a car
          s = S_IN; op = 0;
        } else {                                        // back in from the left
          const t = Math.min((e - D1 - GAP) / D2, 1);
          s = S_IN + (S0 - S_IN) * easeOut(t);
          op = Math.min(1, t / .35);
          if (t >= 1) { cars.forEach((c) => { place(c, S0); c.style.opacity = 1; }); running = false; return; }
        }
        cars.forEach((c) => { place(c, s); c.style.opacity = Math.max(0, op); });
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    link.addEventListener('pointerenter', drive);
    // once per visit, a moment after the first page has loaded
    try { if (!sessionStorage.getItem('fah-logo-drive')) { sessionStorage.setItem('fah-logo-drive', '1'); setTimeout(drive, 1400); } } catch (e) { /* private mode */ }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
