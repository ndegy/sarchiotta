// S'Archiotta — interazioni del sito statico (nessuna dipendenza)
const WA = '393288612950';
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

// header: transparent over the hero, solid after it; mobile menu
const nav = document.querySelector('.nav');
const toggle = document.querySelector('.nav__toggle');
const hero = document.querySelector('.hero');
const mbar = document.querySelector('.mbar');
const onScroll = () => {
  const past = scrollY > (hero ? hero.offsetHeight - 120 : 40);
  nav.classList.toggle('is-solid', scrollY > 40);
  if (mbar) mbar.classList.toggle('is-on', past);
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();
// the phone bar steps aside while the booking form is on screen
const bookSec = document.querySelector('#prenota');
if (mbar && bookSec && 'IntersectionObserver' in window) {
  new IntersectionObserver(([e]) => mbar.classList.toggle('is-away', e.isIntersecting), { threshold: 0.15 }).observe(bookSec);
}
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
});
nav.querySelectorAll('.nav__links a').forEach((a) => a.addEventListener('click', () => {
  nav.classList.remove('is-open');
  toggle.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}));

// reveal on scroll: text fades up, photographs open like a curtain
if (!reduced && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('.rv, .rv-img').forEach((el) => io.observe(el));
} else {
  document.querySelectorAll('.rv, .rv-img').forEach((el) => el.classList.add('is-in'));
}

// gentle parallax on the booking band photograph
const par = document.querySelector('[data-parallax]');
if (par && !reduced) {
  const host = par.parentElement;
  let ticking = false;
  const move = () => {
    const r = host.getBoundingClientRect();
    const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
    par.style.transform = `translate3d(0, ${(p * -60).toFixed(1)}px, 0)`;
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(move); } }, { passive: true });
  move();
}

// gallery: filters and lightbox
const gallery = document.querySelector('.gallery');
const filters = document.querySelectorAll('.filters button');
filters.forEach((b) => b.addEventListener('click', () => {
  filters.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  const f = b.dataset.filter;
  gallery.querySelectorAll('figure').forEach((fig) => {
    const show = f === 'all' || fig.dataset.cat === f;
    fig.hidden = !show;
    fig.classList.remove('is-in');
    if (show && !reduced) { void fig.offsetWidth; fig.classList.add('is-in'); }
  });
}));

const lb = document.querySelector('.lb');
const lbImg = lb.querySelector('.lb__img');
const lbCount = lb.querySelector('.lb__count');
const lbAlt = lb.querySelector('.lb__alt');
let items = [], idx = 0;
const show = (i) => {
  idx = (i + items.length) % items.length;
  const btn = items[idx];
  const img = btn.querySelector('img');
  lbImg.src = btn.dataset.full;
  lbImg.alt = img.alt;
  lbAlt.textContent = img.alt;
  lbCount.textContent = `${idx + 1} / ${items.length}`;
  lbImg.style.animation = 'none'; void lbImg.offsetWidth; lbImg.style.animation = '';
};
gallery.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-full]');
  if (!btn) return;
  items = [...gallery.querySelectorAll('figure:not([hidden]) button[data-full]')];
  show(items.indexOf(btn));
  lb.showModal();
});
lb.querySelector('.lb__prev').addEventListener('click', () => show(idx - 1));
lb.querySelector('.lb__next').addEventListener('click', () => show(idx + 1));
lb.querySelector('.lb__close').addEventListener('click', () => lb.close());
lb.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') show(idx - 1);
  if (e.key === 'ArrowRight') show(idx + 1);
});
lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
let x0 = null;
lb.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
lb.addEventListener('touchend', (e) => {
  if (x0 === null) return;
  const dx = e.changedTouches[0].clientX - x0;
  if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
  x0 = null;
});

// booking form: composes the request and opens WhatsApp with it
const form = document.querySelector('#form-prenota');
const fmt = (v) => v ? new Date(v + 'T12:00:00').toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
const today = new Date().toISOString().slice(0, 10);
form.arrivo.min = today;
form.arrivo.addEventListener('change', () => { form.partenza.min = form.arrivo.value; });
form.addEventListener('submit', (e) => {
  e.preventDefault();
  let bad = null;
  form.querySelectorAll('.field__err').forEach((p) => { p.hidden = true; });
  form.querySelectorAll('[aria-invalid]').forEach((i) => i.removeAttribute('aria-invalid'));
  const fail = (input, msg) => {
    const err = document.getElementById(input.getAttribute('aria-describedby'));
    err.textContent = msg; err.hidden = false;
    input.setAttribute('aria-invalid', 'true');
    bad = bad || input;
  };
  if (!form.nome.value.trim()) fail(form.nome, 'Scrivi il tuo nome.');
  if (!form.arrivo.value) fail(form.arrivo, 'Scegli il giorno di arrivo.');
  if (!form.partenza.value) fail(form.partenza, 'Scegli il giorno di partenza.');
  else if (form.arrivo.value && form.partenza.value <= form.arrivo.value) fail(form.partenza, 'La partenza deve essere dopo l’arrivo.');
  if (bad) { bad.focus(); return; }
  const lines = [
    `Ciao, sono ${form.nome.value.trim()} e vorrei prenotare al B&B S'Archiotta.`,
    `Arrivo: ${fmt(form.arrivo.value)}`,
    `Partenza: ${fmt(form.partenza.value)}`,
    `Ospiti: ${form.ospiti.value}`,
    `Camera: ${form.camera.value}`,
  ];
  if (form.note.value.trim()) lines.push(`Note: ${form.note.value.trim()}`);
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
});

document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

// "Prenota questa camera" preselects the room in the form
document.querySelectorAll('[data-room]').forEach((a) => a.addEventListener('click', () => {
  form.camera.value = a.dataset.room;
}));

// two-click map: the Google iframe is created only when the visitor asks for it
document.querySelectorAll('[data-map-load]').forEach((btn) => btn.addEventListener('click', () => {
  const box = btn.closest('[data-map-src]');
  const f = document.createElement('iframe');
  f.title = 'Mappa Google: San Nicolò, Buggerru';
  f.src = box.dataset.mapSrc;
  f.allowFullscreen = true;
  f.referrerPolicy = 'no-referrer-when-downgrade';
  box.replaceChildren(f);
  f.focus();
}));
