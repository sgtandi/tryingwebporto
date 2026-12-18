// Live clocks: any <time data-clock="Area/City">
const clocks = [...document.querySelectorAll('[data-clock]')].map((el) => ({
  el,
  fmt: new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: el.dataset.clock }),
}));
const tick = () => clocks.forEach(({ el, fmt }) => { el.textContent = fmt.format(new Date()); });
tick();
setInterval(tick, 15000);

// Case-study images sit in square frames; click one to see it full size.
document.querySelectorAll('main.case figure img').forEach((img) => {
  img.addEventListener('click', () => window.open(img.currentSrc || img.src, '_blank', 'noopener'));
});

// Menu: the black square opens the white card; Escape or a click outside closes it.
const menuBtn = document.querySelector('.site__menu');
const menu = document.getElementById('menu');
if (menuBtn && menu) {
  const set = (open) => {
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  menuBtn.addEventListener('click', () => set(menu.hidden));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { set(false); menuBtn.focus(); } });
  document.addEventListener('click', (e) => { if (!menu.hidden && !e.target.closest('.site__brand')) set(false); });
}

// Home strip: one panel open at a time. Click a closed panel to open it, the open one to visit.
const strip = document.querySelector('.strip');
if (strip) {
  const items = [...strip.querySelectorAll('.strip__item')];
  const title = document.querySelector('.home__title a');
  const count = document.querySelector('.pager output');
  const kind = document.querySelector('.home__kind');
  let cur = 0;
  const show = (i) => {
    cur = (i + items.length) % items.length;
    const it = items[cur];
    items.forEach((x) => { x.classList.toggle('on', x === it); x.setAttribute('aria-current', x === it ? 'true' : 'false'); });
    title.classList.add('swap');
    setTimeout(() => { title.textContent = it.dataset.name; title.href = it.dataset.href; title.classList.remove('swap'); }, 180);
    count.textContent = `${String(cur + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
    kind.textContent = it.dataset.kind;
  };
  items.forEach((it, i) => it.addEventListener('click', () => {
    if (i === cur) location.href = it.dataset.href; else show(i);
  }));
  document.querySelector('.pager [data-step="-1"]').addEventListener('click', () => show(cur - 1));
  document.querySelector('.pager [data-step="1"]').addEventListener('click', () => show(cur + 1));
  document.addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea') || !document.getElementById('menu').hidden) return;
    if (e.key === 'ArrowRight') show(cur + 1);
    if (e.key === 'ArrowLeft') show(cur - 1);
  });
}
