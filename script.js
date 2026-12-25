/* ---------- Кастомный курсор ---------- */
const cursorEl = document.querySelector('.custom-cursor');
if (cursorEl && matchMedia('(min-width: 768px)').matches) {
  let mouseX = 0, mouseY = 0, curX = 0, curY = 0;
  const ease = 0.15;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX - cursorEl.offsetWidth / 2;
    mouseY = e.clientY - cursorEl.offsetHeight / 2;
  });

  function loop() {
    curX += (mouseX - curX) * ease;
    curY += (mouseY - curY) * ease;
    cursorEl.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
    requestAnimationFrame(loop);
  }
  loop();

  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => cursorEl.classList.add('is-hover'));
    el.addEventListener('mouseleave', () => cursorEl.classList.remove('is-hover'));
  });
}

/* ---------- Бургер-меню ---------- */
const toggle = document.querySelector('.menu-toggle');
const menu = document.getElementById(toggle?.getAttribute('aria-controls'));

function setOpen(open) {
  toggle.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('is-open', open);
}

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
}

/* ---------- Диалог ---------- */
const dialog = document.getElementById('contact-dialog');
if (dialog) {
  const closeBtn = dialog.querySelector('.close-dialog');

  document.querySelectorAll('.open-contact').forEach(btn => {
    btn.addEventListener('click', () => dialog.showModal());
  });

  document.querySelectorAll('.contact-icon').forEach(icon => {
    icon.addEventListener('click', (e) => {
      if (icon.getAttribute('href')?.startsWith('mailto:')) return;
      e.preventDefault();
      dialog.showModal();
    });
  });

  closeBtn?.addEventListener('click', () => dialog.close());

  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
}

/* ---------- Вспышка с камеры + наклон ---------- */
const stage = document.getElementById('cameraStage');
const cam = document.getElementById('cameraImg');
const flash = document.getElementById('cameraFlash');

function fireFlash() {
  if (!flash) return;
  flash.classList.add('is-firing');
  stage.classList.add('is-firing');
  setTimeout(() => {
    flash.classList.remove('is-firing');
    stage.classList.remove('is-firing');
  }, 80);
}

window.addEventListener('load', () => {
  setTimeout(fireFlash, 300);
});

if (stage && cam) {
  stage.addEventListener('mousemove', (e) => {
    const rect = stage.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    cam.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 18}deg)`;
  });

  stage.addEventListener('mouseleave', () => {
    cam.style.transform = '';
  });
}

if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  if (flash) flash.remove();
  if (cam) cam.style.transition = 'none';
}