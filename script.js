const menu = document.getElementById('menu');
const nav = document.getElementById('nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// One open item per accordion (also covers browsers without <details name>)
document.querySelectorAll('.acc').forEach(group => {
  const items = group.querySelectorAll('details');
  items.forEach(item => item.addEventListener('toggle', () => {
    if (item.open) items.forEach(other => { if (other !== item) other.open = false; });
  }));
});

document.querySelectorAll('[data-open]').forEach(button =>
  button.addEventListener('click', () => document.getElementById(button.dataset.open).showModal()));

// Feature accordion drives the preview panel
const features = [...document.querySelectorAll('#features details')];
const previews = document.querySelectorAll('.preview');
features.forEach((item, i) => item.addEventListener('toggle', () => {
  if (item.open) previews.forEach((panel, j) => { panel.hidden = i !== j; });
}));

// Dashboard sample period switch
const tabs = document.querySelectorAll('.tabs button');
tabs.forEach(tab => tab.addEventListener('click', () => {
  tabs.forEach(t => t.setAttribute('aria-pressed', String(t === tab)));
  document.querySelectorAll('.big[data-m]').forEach(el => {
    const value = Number(tab.dataset.p === 'month' ? el.dataset.m : el.dataset.q);
    el.textContent = '₹ ' + value.toLocaleString('en-IN');
  });
}));

// Header shadow and current section in navigation
const links = [...nav.querySelectorAll('a:not(.btn)')];
function onScroll() {
  document.querySelector('header').classList.toggle('scrolled', scrollY > 10);
  links.forEach(link => {
    const box = document.querySelector(link.hash).getBoundingClientRect();
    link.classList.toggle('current', box.top <= 120 && box.bottom > 120);
  });
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();
