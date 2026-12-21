// Varsayımsal harcama senaryosu (_ortak\DEGERLENDIRME.md 2b) için ölçüm: bedava oynayan, görevleri bilerek kovalayan
// bir oyuncu 10 görevin hepsine ne kadar sürede ulaşır? (Oyunda satılacak bir şey yok; bkz. _ortak\DEGERLENDIRME.md 2b.)
// node test/harcama-sim.mjs
import fs from 'node:fs';
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
new Function(html.match(/<script id="core">([\s\S]*?)<\/script>/)[1])();
const C = globalThis.Core, DT = C.DT;
const city = C.makeCity(11, 'orta'), T = C.TOOLS;
const rf = (k, f) => T[k].rMin + (T[k].rMax - T[k].rMin) * f;
let tall = 0, house = 0, hd = 1e9; for (let i = 0; i < city.n; i++) { if (city.h[i] > city.h[tall]) tall = i; const d = Math.hypot(city.x[i] - city.cx, city.z[i] - city.cz); if (city.type[i] === C.HOUSE && d < hd) { hd = d; house = i; } }
const X = i => [city.x[i], city.z[i]];
// her görev için oyuncunun yapacağı eylem (varsayılan %60 güç = 1, gerektiğinde en yüksek güç = 1,5)
const PLAN = {
  ilk: () => ['meteor', ...X(tall), 1, rf('meteor', 0.3)],
  gok25: () => ['meteor', ...X(tall), 1.5, rf('meteor', 0.5)],
  dep30: () => ['quake', ...X(tall), 1.5, rf('quake', 0.5)],
  hor15: () => ['tornado', ...X(tall), 1.5, rf('tornado', 1)],
  yan40: () => ['fire', ...X(house), 1.5, rf('fire', 1)],
  son10: () => ['flood', ...X(house), 1.5, rf('flood', 0.6)],
  tsu: () => ['meteor', 40, city.coastZ(40) + 40, 1.5, rf('meteor', 0.4)],
  kule: () => { let b = -1; for (let i = 0; i < city.n; i++) if (!sim.state[i] && (b < 0 || city.h[i] > city.h[b])) b = i; return ['lightning', ...X(b), 1, rf('lightning', 0.3)]; },
  yari: (k) => { const i = (k * 613) % city.n; return ['meteor', ...X(i), 1.5, rf('meteor', 1)]; },
  onar: () => ['repair', ...X(tall), 1.5, rf('repair', 1)],
};
const sim = new C.Sim(city, 1), tr = new C.Tracker([]); tr.attach(sim);
const at = {}; let k = 0, tries = {};
const run = sec => { for (let s = 0; s < sec / DT; s++) { sim.step(); tr.consume(sim.events); sim.events.length = 0; for (const id of tr.fresh.splice(0)) at[id] = +(sim.t - 1).toFixed(0); } };
for (let n = 0; n < 200 && tr.done.size < C.CHALLENGES.length; n++) {
  const next = C.CHALLENGES.find(g => !tr.done.has(g.id) && !(g.id === 'yari' && !['gok25', 'dep30', 'hor15', 'yan40', 'son10', 'tsu', 'kule'].every(x => tr.done.has(x))) && !(g.id === 'onar' && !tr.done.has('yari')));
  if (!next) break;
  tries[next.id] = (tries[next.id] || 0) + 1;
  const [tool, x, z, p, r] = PLAN[next.id](k++);
  tr.onApply(sim.apply(tool, x, z, p, r));
  run(next.id === 'yari' ? 3 : 8); // düşünme + izleme süresi
}
console.log(JSON.stringify({ hepsiSn: tr.done.size === C.CHALLENGES.length ? Math.max(...Object.values(at)) : null, gorev: tr.done.size + '/' + C.CHALLENGES.length, eylem: k, sn: at, deneme: tries }));
