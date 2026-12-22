// Kıyamet Siparişleri ulaşılabilir mi? Rastgele plan deneyen oyuncu her siparişi kaç denemede çözer: node test/siparis-sim.mjs [ilk] [son] [deneme]
import fs from 'node:fs';
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
new Function(html.match(/<script id="core">([\s\S]*?)<\/script>/)[1])();
const C = globalThis.Core, [a, b, N] = [1, 24, 60].map((d, i) => parseInt(process.argv[2 + i] || d, 10));
export function dene(n, city, R) {
  const o = C.makeOrder(n, city), s = new C.Sim(city, city.seed), run = new C.OrderRun(o, s), T = o.target, atak = o.tools[0], rr = (t, f) => C.TOOLS[t].rMin + (C.TOOLS[t].rMax - C.TOOLS[t].rMin) * f;
  let guard = 0, idle = 0;
  while (!run.sonuc && guard++ < 30 * 260) {
    const busy = s.fx.length || !run.sakin();
    if (run.used < o.hak && (!busy || (o.tools[1] === 'flood' && run.hedef >= o.need * 0.8 && s.burning.length && !s.fx.length)) && ++idle > 20) {
      idle = 0; let t = atak, x, z, r, pw = 0;
      if (run.hedef >= o.need && o.tools[1] === 'repair' && run.kayip) { t = 'repair'; const g = o.safe.slice().sort((p, q) => q.ids.filter(i => s.state[i]).length - p.ids.filter(i => s.state[i]).length)[0]; x = g.x; z = g.z; r = g.r; }
      else if (o.tools[1] === 'flood' && s.burning.length && (run.hedef >= o.need * 0.8 || (atak === 'fire' && run.used))) { t = 'flood'; pw = 0.25 + R() * 0.2; x = T.x; z = T.z; r = T.r * (1.1 + R() * 0.5); } // hafif su: söndürür ama yıkmaz
      else { const L = T.ids.filter(i => !s.state[i]), i = L[Math.floor(R() * L.length)]; const q = 0.75 * R(); x = T.x + (city.x[i] - T.x) * q; z = T.z + (city.z[i] - T.z) * q; r = Math.max(C.TOOLS[t].rMin, Math.min(C.TOOLS[t].rMax, T.r * (0.45 + R() * 0.75))); if (t === 'tornado') r = rr(t, 0.3 + R() * 0.6); if (t === 'quake') r = T.r * (1.2 + R() * 0.8); }
      if (run.canApply(t)) run.onApply(s.apply(t, x, z, pw || 0.4 + R() * 1.1, r));
    }
    s.step(); s.events.length = 0; if (guard % 6 === 0) run.tick();
  }
  return run;
}
if (process.argv[1].endsWith('siparis-sim.mjs')) for (let n = a; n <= b; n++) {
  const q = C.sipSehir(n), city = C.makeCity(q.seed, q.size), o = C.makeOrder(n, city), R = C.mulberry32(n * 77); let win = 0, y3 = 0, ilk = 0, top = 0, t = 0;
  if (!o) { console.log(n, 'SİPARİŞ YOK'); continue; }
  for (let k = 1; k <= N; k++) { const r = dene(n, city, R); t += r.sim.t; if (r.sonuc && r.sonuc.ok) { win++; if (!ilk) ilk = k; if (r.sonuc.yildiz === 3) y3++; top = Math.max(top, r.sonuc.yildiz); } }
  console.log(`${n}. ${o.ad} ${q.size} hedef ${o.need}/${o.target.ids.length} korunan ${o.safe.length} alan ${o.safeN} bina kayıp≤${o.maxLoss} hak ${o.hak}: kazanma %${Math.round(100 * win / N)}, ilk ${ilk || '-'}. deneme, en iyi yıldız ${top}, 3 yıldız ${y3}, ort ${(t / N).toFixed(0)} sn`);
}
