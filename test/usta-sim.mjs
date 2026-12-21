// Görevleri bilerek kovalayan oyuncu, ilk 10 görev bittikten sonra 8 usta görevine ne kadar sürede ulaşır?
// (harcama-sim.mjs'nin devamı; aynı düşünme + izleme süresi: her eylemden sonra 8 sn). node test/usta-sim.mjs
import fs from 'node:fs';
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
new Function(html.match(/<script id="core">([\s\S]*?)<\/script>/)[1])();
const C = globalThis.Core, DT = C.DT, T = C.TOOLS;
const rf = (k, f) => T[k].rMin + (T[k].rMax - T[k].rMin) * f;
let city = C.makeCity(11, 'orta'), sim = new C.Sim(city, 1);
const tr = new C.Tracker(C.CHALLENGES.map(g => g.id)); tr.attach(sim);
let clock = 0; const at = {}, tries = {};
const run = sec => { for (let s = 0; s < sec / DT; s++) { sim.step(); tr.consume(sim.events); sim.events.length = 0; clock += DT; for (const id of tr.fresh.splice(0)) at[id] = Math.round(clock); } };
const r = C.mulberry32(7);
const dense = (type) => { let best = 0, bn = -1; for (let k = 0; k < 25; k++) { const i = Math.floor(r() * city.n); if (sim.state[i] || (type !== undefined && city.type[i] !== type)) continue; const L = sim.near(city.x[i], city.z[i], 90); let n = 0; for (const j of L) if (!sim.state[j]) n++; if (n > bn) { bn = n; best = i; } } return [city.x[best], city.z[best]]; };
const act = (tool, [x, z], p, f, wait = 8) => { tr.onApply(sim.apply(tool, x, z, p, rf(tool, f))); run(wait); };
const order = ['u-gok200', 'u-hor60', 'u-yan100', 'u-atesh', 'u-dep60', 'u-hepsi', 'u-buyuk', 'u-dirilis'];
for (let n = 0; n < 400; n++) {
  const id = order.find(g => !tr.done.has(g)); if (!id) break;
  tries[id] = (tries[id] || 0) + 1;
  if (id === 'u-gok200') act('meteor', dense(), 1.5, 1);
  else if (id === 'u-hor60') act('tornado', dense(), 1.5, 1, 14);
  else if (id === 'u-yan100') act('fire', dense(C.HOUSE), 1.5, 1, 12);
  else if (id === 'u-atesh') { const s = dense(C.HOUSE); act('fire', s, 1.5, 0.6, 3); act('tornado', s, 1.5, 0.6, 10); }
  else if (id === 'u-dep60') act('quake', dense(), 1.5, 1, 14);
  else if (id === 'u-hepsi') { for (const t of ['meteor', 'bomb', 'quake', 'flood', 'tornado', 'fire', 'lightning', 'volcano']) if (!tr.tools.has(t)) act(t, dense(), 1, 0.5, 4); }
  else if (id === 'u-buyuk') { if (city.n < 5000) { city = C.makeCity(12, 'buyuk'); sim = new C.Sim(city, 2); tr.attach(sim); run(4); } act('meteor', dense(), 1.5, 1, 3); }
  else if (id === 'u-dirilis') { let b = -1; for (let i = 0; i < city.n; i++) if (sim.state[i]) { b = i; break; } act('repair', [city.x[b], city.z[b]], 1.5, 1, 2); }
}
const all = order.every(g => tr.done.has(g));
console.log(JSON.stringify({ hepsiSn: all ? Math.max(...Object.values(at)) : null, usta: order.filter(g => tr.done.has(g)).length + '/' + order.length, sn: at, deneme: tries }));
