// قائمة الموبايل
const menu = document.querySelector('.menu');
const nav = document.querySelector('.nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// معرض الصور: تكبير وتنقل
const shots = [...document.querySelectorAll('.shot')];
const box = document.querySelector('dialog');
const big = box.querySelector('img');
let current = 0;
function show(i) {
  current = (i + shots.length) % shots.length;
  const img = shots[current].querySelector('img');
  big.src = img.src;
  big.alt = img.alt;
}
shots.forEach((s, i) => s.addEventListener('click', () => { show(i); box.showModal(); }));
box.querySelector('.prev').addEventListener('click', () => show(current - 1));
box.querySelector('.next-photo').addEventListener('click', () => show(current + 1));
box.querySelector('.close').addEventListener('click', () => box.close());
box.addEventListener('click', e => { if (e.target === box) box.close(); });
box.addEventListener('keydown', e => {
  const rtl = document.documentElement.dir === 'rtl' ? -1 : 1;
  if (e.key === 'ArrowRight') show(current + rtl);
  if (e.key === 'ArrowLeft') show(current - rtl);
});
