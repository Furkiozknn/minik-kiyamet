// Sekiz oyuncu profili simülasyonu: node test/profil-sim.mjs > test/sonuc/profil-<etiket>.txt
// Her profil oyunun kendi çekirdeğiyle, kendi hedefi, temposu, araç seçimi ve ayarlarıyla oynar.
import fs from 'node:fs';
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
new Function(html.match(/<script id="core">([\s\S]*?)<\/script>/)[1])();
const C = globalThis.Core, DT = C.DT;
const FEL = ['meteor', 'bomb', 'quake', 'flood', 'tornado', 'fire', 'lightning'];
const pickW = (r, w) => { let s = 0; for (const k in w) s += w[k]; let x = r() * s; for (const k in w) { x -= w[k]; if (x <= 0) return k; } return Object.keys(w)[0]; };
const radAt = (tool, f) => { const T = C.TOOLS[tool]; return T.rMin + (T.rMax - T.rMin) * f; };
const defF = tool => { const T = C.TOOLS[tool]; return (T.r - T.rMin) / (T.rMax - T.rMin); };

// konum seçiciler
const randomBuilding = (r, c, sim) => { for (let k = 0; k < 30; k++) { const i = Math.floor(r() * c.n); if (!sim.state[i]) return [c.x[i], c.z[i]]; } const i = Math.floor(r() * c.n); return [c.x[i], c.z[i]]; };
const denseSpot = (r, c, sim) => { let best = null, bn = -1; for (let k = 0; k < 12; k++) { const [x, z] = randomBuilding(r, c, sim); const L = sim.near(x, z, 90); let n = 0; for (const i of L) if (!sim.state[i]) n++; if (n > bn) { bn = n; best = [x, z]; } } return best; };
const seaSpot = (r, c) => { const x = (r() - 0.5) * c.H; return [x, c.coastZ(x) + 60 + r() * 80]; };

const PROFILES = [
  { id: 'sıradan', hedef: 'birkaç dakika rastgele yıkım', size: 'orta', dk: 8, gap: [6, 12], speed: 1,
    act: (r, c, s, t) => { const tool = pickW(r, { meteor: 3, bomb: 3, quake: 1, flood: 1, tornado: 2, fire: 2, lightning: 1 }); return [tool, ...randomBuilding(r, c, s), 0.6 + (r() - 0.5) * 0.3, defF(tool)]; } },
  { id: 'acemi', hedef: 'ne yapacağını anlamaya çalışıyor', size: 'orta', dk: 6, gap: [3, 8], speed: 1,
    act: (r, c, s, t) => { const tool = t < 180 ? 'meteor' : pickW(r, { meteor: 3, bomb: 2, quake: 1 }); return [tool, ...randomBuilding(r, c, s), 0.6, defF(tool)]; } },
  { id: 'hırslı', hedef: 'şehri en kısa sürede dümdüz etmek', size: 'orta', dk: 10, gap: [1.5, 2.5], speed: 2,
    act: (r, c, s, t) => { const tool = pickW(r, { meteor: 4, quake: 3, tornado: 2, bomb: 1 }); return [tool, ...denseSpot(r, c, s), 1.5, 1]; } },
  { id: 'hikâye', hedef: 'felaket senaryosu kurmak', size: 'orta', dk: 12, gap: [14, 20], speed: 1,
    act: (r, c, s, t, k) => { const seq = ['quake', 'fire', 'flood', 'tornado', 'lightning', 'repair']; const tool = seq[k % seq.length]; const [x, z] = k % seq.length === 0 ? denseSpot(r, c, s) : s.__last || randomBuilding(r, c, s); s.__last = [x, z]; return [tool, x + (r() - 0.5) * 60, z + (r() - 0.5) * 60, 0.8, defF(tool)]; } },
  { id: 'keşifçi', hedef: 'her aracı ve ayarı denemek', size: 'kucuk', dk: 12, gap: [5, 9], speed: 1, sizes: ['kucuk', 'orta', 'buyuk'],
    act: (r, c, s, t, k) => { const all = [...FEL, 'repair']; const tool = all[k % all.length]; const extreme = Math.floor(k / all.length) % 3; const f = extreme === 0 ? 0 : extreme === 1 ? 1 : defF(tool); const p = extreme === 0 ? 0.375 : extreme === 1 ? 1.5 : 1; const at = k % 5 === 4 && tool === 'meteor' ? seaSpot(r, c) : randomBuilding(r, c, s); return [tool, ...at, p, f]; } },
  { id: 'yoğun', hedef: 'en büyük şehir, en yüksek güç, 3× zaman', size: 'buyuk', dk: 10, gap: [0.8, 1.2], speed: 3,
    act: (r, c, s, t) => { const tool = pickW(r, { meteor: 2, quake: 2, tornado: 2, fire: 2, flood: 1, bomb: 1 }); return [tool, ...randomBuilding(r, c, s), 1.5, 1]; } },
  { id: 'telefon', hedef: 'otobüste kısa oturum, küçük şehir', size: 'kucuk', dk: 4, gap: [5, 10], speed: 1,
    act: (r, c, s, t) => { const tool = pickW(r, { meteor: 2, bomb: 2, tornado: 1, fire: 1 }); return [tool, ...randomBuilding(r, c, s), 0.6, defF(tool) * 0.8]; } },
  { id: 'yayıncı', hedef: 'izleyiciye gösterişli zincirleme anlar', size: 'orta', dk: 10, gap: [3, 5], speed: 1,
    act: (r, c, s, t, k) => { const chain = ['meteor', 'tornado', 'lightning', 'fire', 'quake', 'meteor', 'flood']; const tool = chain[k % chain.length]; if (k % chain.length === 0 || !s.__spot) s.__spot = denseSpot(r, c, s); const [x, z] = s.__spot; return [tool, x + (r() - 0.5) * 80, z + (r() - 0.5) * 80, 1.2, 0.7]; } },
];

for (const P of PROFILES) {
  const r = C.mulberry32(P.id.length * 131 + P.dk);
  let size = P.size, city = C.makeCity(1000 + P.id.length, size), sim = new C.Sim(city, 5);
  const tracker = C.Tracker ? new C.Tracker() : null;
  if (tracker) tracker.attach(sim);
  const total = P.dk * 60;
  let t = 0, next = 1, k = 0, wasted = 0, resets = 0, t50 = null, t90 = null, collapses = 0, booms = 0, peakFx = 0, peakBurn = 0, maxPct = 0, repairs = 0, simMs = 0, tsunami = 0;
  const tools = new Set(), sizes = new Set([size]), wastedBy = {};
  while (t < total) {
    if (t >= next) {
      if (P.sizes && k > 0 && k % 12 === 0) { size = P.sizes[(k / 12) % P.sizes.length]; city = C.makeCity(2000 + k, size); sim = new C.Sim(city, k); if (tracker) tracker.attach(sim); sizes.add(size); }
      const [tool, x, z, p, f] = P.act(r, city, sim, t, k);
            const e = sim.apply(tool, x, z, p, radAt(tool, Math.max(0, Math.min(1, f))));
      tools.add(tool); k++; if (tool === 'repair') repairs++;
      if (tracker) tracker.onApply(e);
      // "boşa tıklama": 3 sn içinde hiçbir binaya etkisi olmayan eylem
      // etkinin süresi kadar (en çok 10 sn) bekle; bu sürede binalarda hiçbir değişiklik yoksa eylem boşa gitmiştir
      const d0 = Float32Array.from(sim.dmg), s0 = sim.state.slice(); let g = 0; const t0 = performance.now();
      for (; g < 300; g++) { sim.step(); for (const v of sim.events) { if (v.t === 'collapse') collapses++; if (v.t === 'boom') booms++; if (v.t === 'tsunami') tsunami++; } if (tracker) tracker.consume(sim.events); sim.events.length = 0; sim.dirty.length = 0; sim.flag.fill(0); if (g >= 60 && !sim.fx.some(v => v === e)) break; }
      simMs += performance.now() - t0; t += (g + 1) * DT;
      let ch = 0; for (let i = 0; i < city.n; i++) if (sim.dmg[i] - d0[i] > 0.02 || sim.state[i] !== s0[i]) ch++;
      if (tool !== 'repair' && ch === 0) { wasted++; wastedBy[tool] = (wastedBy[tool] || 0) + 1; }
      next = t + (P.gap[0] + r() * (P.gap[1] - P.gap[0])) / P.speed;
    } else { const t0 = performance.now(); sim.step(); simMs += performance.now() - t0; t += DT; }
    for (const v of sim.events) { if (v.t === 'collapse') collapses++; if (v.t === 'boom') booms++; if (v.t === 'tsunami') tsunami++; }
    if (tracker) tracker.consume(sim.events);
    sim.events.length = 0; sim.dirty.length = 0; sim.flag.fill(0);
    peakFx = Math.max(peakFx, sim.fx.length); peakBurn = Math.max(peakBurn, sim.burning.length);
    const pct = 100 * sim.destroyed / city.n; maxPct = Math.max(maxPct, pct);
    if (t50 === null && pct >= 50) t50 = t; if (t90 === null && pct >= 90) t90 = t;
    if (pct >= 92) { city = C.makeCity(3000 + resets, size); sim = new C.Sim(city, resets + 9); if (tracker) tracker.attach(sim); resets++; }
  }
  const out = {
    hedef: P.hedef, boyut: [...sizes].join('/'), dk: P.dk, eylem: k, eylemDk: +(k / P.dk).toFixed(1), arac: tools.size,
    yikimDk: Math.round(collapses / P.dk), patlama: booms, enCokEfekt: peakFx, enCokYanan: peakBurn, enYuksekYikim: +maxPct.toFixed(1),
    t50: t50 === null ? '-' : Math.round(t50), t90: t90 === null ? '-' : Math.round(t90), sifirlama: resets, bosaTik: Math.round(100 * wasted / Math.max(1, k)), bosaArac: JSON.stringify(wastedBy).replace(/"/g, ''), onarim: repairs,
    benzetimMsSn: +(simMs / total).toFixed(2), tsunami, gorev: tracker ? C.CHALLENGES.filter(g => tracker.done.has(g.id)).length + '/' + C.CHALLENGES.length + (C.USTA ? ' usta ' + C.USTA.filter(g => tracker.done.has(g.id)).length + '/' + C.USTA.length : '') : 'yok',
  };
  console.log(P.id + ': ' + JSON.stringify(out));
}
