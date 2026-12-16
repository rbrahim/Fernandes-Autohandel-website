/* Location cards: the drone still of the Keizerstraat facade turns into the short drone loop
   while the pointer is on the card. Mouse only; no video for touch, reduced motion or Save-Data. */
(() => {
  const boxes = document.querySelectorAll('[data-hover-video]');
  if (!boxes.length) return;
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (navigator.connection && navigator.connection.saveData) return;
  boxes.forEach((box) => {
    const card = box.closest('.loc') || box;
    let v = null, t = 0;
    card.addEventListener('pointerenter', () => {
      clearTimeout(t);
      if (!v) {
        v = document.createElement('video');
        v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'auto';
        v.setAttribute('aria-hidden', 'true');
        v.src = box.dataset.hoverVideo;
        box.appendChild(v);
      }
      const pr = v.play();
      const on = () => box.classList.add('is-playing');
      if (pr) pr.then(on).catch(() => {}); else on();
    });
    card.addEventListener('pointerleave', () => {
      box.classList.remove('is-playing');
      t = setTimeout(() => v && v.pause(), 500);
    });
  });
})();
