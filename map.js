// Карта командировок. Точки и страны считаются по одним и тем же координатам.
(() => {
const ru = document.documentElement.lang === 'ru';
// [долгота, широта, RU, EN, сдвиг подписи x, y]
const C = {
  g:[23.83,53.68,'Гродно','Grodno',0,0], mi:[27.57,53.9,'Минск','Minsk',14,0], vi:[25.28,54.69,'Вильнюс','Vilnius',0,-38],
  wa:[21.01,52.23,'Варшава','Warsaw',0,0], be:[13.4,52.52,'Берлин','Berlin',0,0], pa:[2.35,48.86,'Париж','Paris',0,0], lo:[-0.13,51.5,'Лондон','London',0,0],
  ny:[-74,40.71,'Нью-Йорк, США','New York, USA',0,0], du:[55.27,25.2,'Дубай, ОАЭ','Dubai, UAE',0,0], to:[139.69,35.69,'Токио, Япония','Tokyo, Japan',0,0]
};
// Где стоит подпись каждой точки [x, y]; от точки к ней идёт линия
const P = { be:[455,30], wa:[560,22], vi:[640,45], g:[645,80], mi:[642,115], lo:[420,70], pa:[425,120], ny:[294,160], du:[665,205], to:[888,175] };
const project = (lon,lat) => [(lon+180)*1000/360, (85-lat)*1000/360];
const order = ['g','mi','vi','wa','be','pa','lo','du','to','ny']; // порядок появления
const svg = document.querySelector('#world'), box = svg.parentElement;
svg.setAttribute('viewBox', '165 5 785 335');
const [gx,gy] = project(C.g[0], C.g[1]);
const arcsSvg = ['du','to','ny'].map(k => {
  const [x,y] = project(C[k][0], C[k][1]);
  return `<path class="arc" pathLength="1" style="--d:${order.indexOf(k)*.45}s" d="M${gx} ${gy}Q${(gx+x)/2} ${Math.max(15, Math.min(gy,y)-70)} ${x} ${y}"/>`;
}).join('');
svg.innerHTML = '<defs><pattern id="dots" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.15" fill="#77776f"/></pattern></defs><path class="land"/>' + arcsSvg +
  order.map((k,i) => {
    const c = C[k], [x,y] = project(c[0], c[1]), [lx,ly] = P[k];
    return `<g class="pin" style="--d:${i*.45}s"><line x1="${x}" y1="${y}" x2="${lx}" y2="${ly-4}"/><circle class="ring" cx="${x}" cy="${y}" r="3"/><circle cx="${x}" cy="${y}" r="3"/><text x="${lx}" y="${ly}">${(ru?c[2]:c[3]).split(',')[0]}</text></g>`;
  }).join('');
fetch('https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json').then(r => r.json()).then(t => {
  const {scale:s, translate:tr} = t.transform;
  const arcs = t.arcs.map(a => { let x=0, y=0; return a.map(([dx,dy]) => [(x+=dx)*s[0]+tr[0], (y+=dy)*s[1]+tr[1]]); });
  const ring = r => 'M' + r.flatMap(i => i<0 ? [...arcs[~i]].reverse() : arcs[i]).map(q => project(...q).map(n => n.toFixed(1))).join('L') + 'Z';
  svg.querySelector('.land').setAttribute('d', t.objects.countries.geometries
    .flatMap(g => g.type==='Polygon' ? g.arcs : g.type==='MultiPolygon' ? g.arcs.flat() : []).map(ring).join(''));
}).catch(() => {});
// Запуск анимации, когда карта появилась на экране; на телефоне центрируем Европу
new IntersectionObserver((es,o) => {
  if (!es[0].isIntersecting) return;
  box.scrollLeft = box.scrollWidth * (gx-165)/785 - box.clientWidth/2;
  svg.classList.add('go'); o.disconnect();
}, {threshold:.3}).observe(box);
})();
