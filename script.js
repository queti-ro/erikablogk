// Menú móvil
const menu = document.getElementById('menu'), burger = document.querySelector('.burger');
burger.onclick = () => burger.setAttribute('aria-expanded', menu.classList.toggle('open'));
menu.addEventListener('click', e => e.target.closest('a') && menu.classList.remove('open'));

// Carrusel de portada
const slides = [...document.querySelectorAll('.slides img')]; let s = 0;
setInterval(() => {
  slides[s].classList.remove('on'); s = (s + 1) % slides.length;
  slides[s].classList.add('on');
}, 5000);

// Aparición de imágenes y títulos
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .2 });
document.querySelectorAll('.fx,.reveal').forEach(el => io.observe(el));

// Menú activo según sección
const links = [...menu.querySelectorAll('a')];
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle('act', a.hash === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('section[id]').forEach(sec => spy.observe(sec));

// Ver más / Ver menos
document.querySelectorAll('.more').forEach(btn => btn.onclick = () => {
  const body = btn.previousElementSibling;
  const open = body.classList.toggle('collapsed') === false;
  body.style.maxHeight = open ? body.scrollHeight + 'px' : '';
  btn.textContent = open ? 'Ver menos' : 'Ver más';
  btn.setAttribute('aria-expanded', open);
});

// Newsletter
const dlg = document.getElementById('news'), form = document.getElementById('newsForm');
document.querySelectorAll('[data-open-news]').forEach(b => b.onclick = () => dlg.showModal());
document.getElementById('closeNews').onclick = () => dlg.close();
form.addEventListener('submit', e => {
  e.preventDefault(); form.querySelector('.ok').hidden = false; form.reset();
  setTimeout(() => { dlg.close(); form.querySelector('.ok').hidden = true; }, 1800);
});
