/*
 * Light / dark mode. Loaded in <head> (not deferred) so the right theme is set before the first paint.
 * Order: the visitor's own choice (localStorage) > the device setting > light.
 * <html data-theme="light|dark"> drives f-light.css (white menu) and f-theme.css (dark pages).
 */
(function () {
  const KEY = 'fah-theme';
  const root = document.documentElement;
  const media = matchMedia('(prefers-color-scheme: dark)');
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  const apply = (theme) => {
    root.dataset.theme = theme;
    document.querySelectorAll('[data-theme-toggle]').forEach((b) => {
      b.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      b.setAttribute('aria-pressed', String(theme === 'dark'));
    });
  };
  apply(saved || (media.matches ? 'dark' : 'light'));
  media.addEventListener('change', (e) => { if (!saved) apply(e.matches ? 'dark' : 'light'); });

  const bind = () => {
    apply(root.dataset.theme);
    document.querySelectorAll('[data-theme-toggle]').forEach((b) => b.addEventListener('click', () => {
      saved = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(KEY, saved); } catch (e) {}
      root.classList.add('theme-anim');
      apply(saved);
      setTimeout(() => root.classList.remove('theme-anim'), 500);
    }));
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();
})();
