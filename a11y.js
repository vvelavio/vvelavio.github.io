// Кнопка доступности: крупный текст, контраст, без анимации, подчёркнутые ссылки
(() => {
const ru = document.documentElement.lang === 'ru', root = document.documentElement;
const L = ru ? ['Версия для слабовидящих и доступность','Крупный текст','Высокий контраст','Выключить анимацию','Подчеркнуть ссылки','Сбросить']
             : ['Accessibility options','Larger text','High contrast','Stop animations','Underline links','Reset'];
const keys = ['big','contrast','still','links'];
const box = document.createElement('div'); box.id = 'a11y';
box.innerHTML = `<button id="a11y-btn" aria-label="${L[0]}" title="${L[0]}" aria-expanded="false" aria-controls="a11y-menu"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4" r="2"/><path d="M4 8l8 2 8-2M12 10v5l-4 7M12 15l4 7" /></svg></button>
<div id="a11y-menu" hidden>${keys.map((k,i)=>`<button data-k="${k}" aria-pressed="false">${L[i+1]}</button>`).join('')}<button data-say="1">${ru?'🔊 Озвучить страницу':'🔊 Read page aloud'}</button><button data-say="0">${ru?'Остановить озвучку':'Stop reading'}</button><button data-k="">${L[5]}</button></div>`;
document.body.prepend(box);
const btn = box.querySelector('#a11y-btn'), menu = box.querySelector('#a11y-menu');
let on = [];
try { on = JSON.parse(localStorage.getItem('a11y')) || []; } catch {}
const resize = big => {
  const els = [...document.querySelectorAll('main :is(h1,h2,h3,p,li,th,td,a,button,strong,figcaption), footer span, header a, dialog :is(h3,p,label,input,textarea,button)')];
  els.forEach(el => el.style.fontSize = '');
  if (!big) return;
  const sizes = els.map(el => parseFloat(getComputedStyle(el).fontSize));
  els.forEach((el,i) => el.style.fontSize = sizes[i]*1.3 + 'px');
};
// Озвучивание страницы голосом устройства
const synth = window.speechSynthesis;
const say = () => {
  if (!synth) return alert(ru ? 'Браузер не поддерживает озвучивание' : 'This browser cannot read aloud');
  synth.cancel();
  (document.querySelector('main').innerText.match(/[^.!?\n]+[.!?]?/g) || []).filter(t => t.trim()).forEach(t => {
    const u = new SpeechSynthesisUtterance(t);
    u.lang = ru ? 'ru-RU' : 'en-US'; u.rate = .95; synth.speak(u);
  });
};
addEventListener('pagehide', () => synth && synth.cancel());
const apply = () => {
  resize(on.includes('big'));
  keys.forEach(k => { root.classList.toggle('a-'+k, on.includes(k)); box.querySelector(`[data-k="${k}"]`).setAttribute('aria-pressed', on.includes(k)); });
  try { localStorage.setItem('a11y', JSON.stringify(on)); } catch {}
};
const open = v => { menu.hidden = !v; btn.setAttribute('aria-expanded', v); };
btn.onclick = () => open(menu.hidden);
menu.onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.say) return b.dataset.say === '1' ? say() : synth && synth.cancel();
  const k = b.dataset.k;
  on = !k ? [] : on.includes(k) ? on.filter(x => x !== k) : [...on, k];
  apply();
};
addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { open(false); btn.focus(); } });
addEventListener('pointerdown', e => box.contains(e.target) || open(false));
apply();
})();
