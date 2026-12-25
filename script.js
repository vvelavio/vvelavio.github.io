// Всё управление эффектами
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);

// Вспышка: при загрузке фото и при наведении
const flash = $('.flash'), photo = $('.hero>img');
const fire = () => flash.classList.add('on');
flash.addEventListener('animationend', () => flash.classList.remove('on'));
photo.complete ? fire() : photo.addEventListener('load', fire);
$('.hero').addEventListener('mouseenter', fire);

// Бургер-меню
const nav = $('nav'), burger = $('#burger');
const menu = open => { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.onclick = () => menu(!nav.classList.contains('open'));
nav.onclick = () => menu(false);

// Боковая форма: <dialog> сам держит фокус и закрывается по Escape
const dlg = $('dialog');
$$('[data-open]').forEach(b => b.onclick = () => dlg.showModal());
$('.close').onclick = () => dlg.close();
dlg.querySelector('form').onsubmit = e => {
  e.preventDefault();
  const f = new FormData(e.target);
  // Статический сайт: открываем почтовую программу с готовым письмом
  location.href = 'mailto:vvelavio@gmail.com?subject=' + encodeURIComponent('Welavio: ' + f.get('name')) +
    '&body=' + encodeURIComponent(f.get('message') + '\n\n' + f.get('email'));
};

// Лента: колесо мыши прокручивает вбок, пока есть куда
const feed = $('.feed');
feed.addEventListener('wheel', e => {
  if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
  const max = feed.scrollWidth - feed.clientWidth;
  if ((e.deltaY > 0 && feed.scrollLeft < max - 1) || (e.deltaY < 0 && feed.scrollLeft > 0)) {
    e.preventDefault(); feed.scrollLeft += e.deltaY;
  }
}, { passive: false });

// Появление секций
document.documentElement.classList.add('js');
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: .1 });
$$('.rv').forEach(el => io.observe(el));

// Курсор-кольцо с плавным следованием (lerp)
const cur = $('#cur'); let x = -99, y = -99, cx = -99, cy = -99;
addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; cur.classList.toggle('big', !!e.target.closest('a,button')); });
(function loop() { cx += (x - cx) * .18; cy += (y - cy) * .18; cur.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();

// Вспышка: по касанию на телефоне и при возврате на страницу
if (flash) {
  $('.hero').addEventListener('pointerdown', e => e.target.closest('button') || fire());
  addEventListener('pageshow', e => e.persisted && fire());
}
// Клик по подложке закрывает форму
if (dlg) dlg.addEventListener('mousedown', e => {
  const r = dlg.getBoundingClientRect();
  if (e.target === dlg && (e.clientX < r.left || e.clientY < r.top)) dlg.close();
});
