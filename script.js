// Mobile menu toggle
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('open'); burger.setAttribute('aria-expanded', false);
}));

// Scroll reveal
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); }
}), { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Active nav highlighting
const links = [...menu.querySelectorAll('a')];
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));

// Back-to-top button
const toTop = document.getElementById('top');
window.addEventListener('scroll', () => { toTop.hidden = window.scrollY < 500; });
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Contact form validation (no email is sent; see note in the page)
const form = document.getElementById('form');
form.addEventListener('submit', e => {
  e.preventDefault();
  let ok = true;
  ['name', 'email', 'subject', 'message'].forEach(id => {
    const f = document.getElementById(id), err = document.getElementById('e-' + id);
    let msg = '';
    if (!f.value.trim()) msg = 'This field is required.';
    else if (id === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value)) msg = 'Enter a valid email address.';
    err.textContent = msg; f.setAttribute('aria-invalid', !!msg);
    if (msg) ok = false;
  });
  if (ok) {
    const v = id => document.getElementById(id).value.trim();
    const body = encodeURIComponent(v('message') + '\n\nFrom: ' + v('name') + ' (' + v('email') + ')');
    window.location.href = 'mailto:boomishaperumal@gmail.com?subject=' + encodeURIComponent(v('subject')) + '&body=' + body;
    document.getElementById('status').textContent = 'Opening your email app with the message filled in.';
    form.reset();
  }
});

document.getElementById('year').textContent = new Date().getFullYear();

// Project screenshots: show the image only if the file exists, so no broken images ever appear
document.querySelectorAll('[data-shot]').forEach(box => {
  const img = new Image();
  img.alt = 'Screenshot of ' + box.closest('.card').querySelector('h3').textContent;
  img.onload = () => { box.textContent = ''; box.appendChild(img); box.classList.add('has'); };
  img.src = box.dataset.shot;
});
