// Çekirdek testleri: node test/core.test.mjs
import fs from 'node:fs';
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
new Function(html.match(/<script id="core">([\s\S]*?)<\/script>/)[1])();
const C = globalThis.Core;
let fails = 0; const t0 = Date.now();
const ok = (c, m) => { if (!c) { fails++; console.log('HATA: ' + m); } };

// 1) Şehir üretimi: boyutlar, çakışma yok, suda bina yok, belirlenimci
for (const size of ['kucuk', 'orta', 'buyuk']) {
  const counts = [];
  for (const seed of [1, 2, 3, 42, 777]) {
    const c = C.makeCity(seed, size); counts.push(c.n);
    let wet = 0, over = 0, out = [];
    for (let i = 0; i < c.n; i++) {
      const x = c.x[i], z = c.z[i], w = c.w[i] / 2, d = c.d[i] / 2;
      if (c.isWater(x, z) || c.isWater(x - w, z - d) || c.isWater(x + w, z + d)) wet++;
      if (!(w > 0.5 && d > 0.5 && c.h[i] > 2 && c.h[i] < 200)) over++;
      out.length = 0; c.query(x, z, 30, out);
      for (const j of out) if (j > i && Math.abs(c.x[j] - x) < w + c.w[j] / 2 - 0.01 && Math.abs(c.z[j] - z) < d + c.d[j] / 2 - 0.01) over++;
    }
    ok(wet === 0, `${size}/${seed}: suda ${wet} bina`); ok(over === 0, `${size}/${seed}: ${over} çakışan ya da bozuk bina`);
    let seg = 0; for (const v of c.segH) seg += v; for (const v of c.segV) seg += v;
    ok(seg > c.N * c.N * 0.8, `${size}/${seed}: yol az (${seg})`);
  }
  console.log(`${size}: bina sayısı ${counts.join(' ')}`);
}
const a = C.makeCity(5, 'orta'), b = C.makeCity(5, 'orta');
ok(a.n === b.n && a.x.every((v, i) => v === b.x[i]) && a.h.every((v, i) => v === b.h[i]), 'şehir üretimi belirlenimci değil');
// sorgu doğruluğu
{ const out = []; a.query(0, 0, 120, out); let brute = 0; for (let i = 0; i < a.n; i++) if (Math.hypot(a.x[i], a.z[i]) <= 120) brute++; ok(out.length === brute, `uzamsal sorgu yanlış ${out.length}/${brute}`); }

// 2) Her araç bir şey yapıyor
const city = C.makeCity(11, 'orta');
const center = (() => { let best = 0, bh = 0; for (let i = 0; i < city.n; i++) if (city.h[i] > bh) { bh = city.h[i]; best = i; } return best; })();
const cx = city.x[center], cz = city.z[center];
const run = (sim, sec) => { for (let k = 0; k < sec * 30; k++) sim.step(); };
const res = {};
for (const tool of ['meteor', 'bomb', 'quake', 'flood', 'tornado', 'fire', 'lightning']) {
  const s = new C.Sim(city, 3); s.apply(tool, cx, cz, 1, C.TOOLS[tool].r); run(s, tool === 'fire' ? 40 : 20);
  const st = s.stats(); res[tool] = st;
  ok(st.destroyed > 0 || st.damaged > 0, `${tool}: hiçbir binaya etki etmedi`);
  ok(s.fx.length === 0 || tool === 'fire', `${tool}: efekt bitmedi`);
  ok(st.areaHa > 0, `${tool}: etkilenen alan 0`);
}
console.log('tek uygulama (orta güç, varsayılan yarıçap): ' + Object.entries(res).map(([k, v]) => `${k} ${v.destroyed}/${v.damaged}`).join(', '));
{ // patlamanın merkezi yıkılır
  const s = new C.Sim(city, 4); s.apply('bomb', cx, cz, 1.2, 40);
  ok(s.state[center] === 1, 'güçlü patlama merkezdeki binayı yıkmadı');
}
{ // sel yangını söndürür
  const s = new C.Sim(city, 5); s.apply('fire', cx, cz, 1, 40); run(s, 2);
  const before = s.stats().burning; s.apply('flood', cx, cz, 1.2, 120); run(s, 8);
  ok(before > 0 && s.stats().burning < before * 0.3, `sel yangını söndürmedi (${before} → ${s.stats().burning})`);
}
{ // onarım her şeyi geri getirir
  const s = new C.Sim(city, 6); s.apply('meteor', cx, cz, 1.5, 120); run(s, 4);
  const d = s.stats().destroyed; s.apply('repair', cx, cz, 1, 240); run(s, 1);
  const st = s.stats();
  ok(d > 0 && st.destroyed < d * 0.1, `onarım yıkılanları geri getirmedi (${d} → ${st.destroyed})`);
  ok(st.destroyed === s.state.reduce((x, v) => x + v, 0), 'yıkılan sayacı durumla tutarsız');
}
{ // yangın yayılımı sınırlı ama var
  let hi = 0, hd = 1e9; for (let i = 0; i < city.n; i++) if (city.type[i] === C.HOUSE) { const d = Math.hypot(city.x[i] - city.cx, city.z[i] - city.cz); if (d < hd) { hd = d; hi = i; } }
  const got = [];
  for (let sd = 1; sd <= 6; sd++) { const s = new C.Sim(city, sd); s.apply('fire', city.x[hi], city.z[hi], 1, 12); run(s, 60); const st = s.stats(); got.push(st.destroyed + st.burning); }
  const avg = got.reduce((x, y) => x + y, 0) / got.length;
  console.log(`yangın (konut bölgesi, tek evden, 60 sn, 6 tohum): yanan ya da yıkılan ${got.join(' ')}`);
  ok(avg > 4, 'yangın yeterince yayılmıyor'); ok(Math.max(...got) < city.n * 0.2, 'yangın 60 sn’de şehrin beşte birini yaktı');
}

// 3) Tekrar oynatma belirlenimci: aynı eylem listesi aynı sonucu verir
{
  const R = C.mulberry32(99), s1 = new C.Sim(city, 12);
  for (let k = 0; k < 40; k++) { const act = C.randomAction(R, city); s1.apply(act.tool, act.x, act.z, act.p, act.r); run(s1, 1 + (k % 3)); }
  run(s1, 10);
  const s2 = new C.Sim(city, 12); s2.queue = s1.log.map(x => Object.assign({}, x));
  while (s2.steps < s1.steps) s2.step();
  let diff = 0; for (let i = 0; i < city.n; i++) if (s1.dmg[i] !== s2.dmg[i] || s1.state[i] !== s2.state[i] || s1.burn[i] !== s2.burn[i]) diff++;
  ok(diff === 0, `tekrar oynatma farklı sonuç verdi (${diff} bina)`);
  ok(s2.log.length === s1.log.length, 'tekrar oynatma günlüğü eksik');
}

// 4) Uzun otomatik deneme: sayısal bozulma yok, diziler sınırlı
{
  const R = C.mulberry32(5), big = C.makeCity(8, 'buyuk'); let s = new C.Sim(big, 1), maxFx = 0, maxBurn = 0, resets = 0, nan = 0;
  const tStart = Date.now();
  for (let sec = 0; sec < 900; sec++) {
    if (sec % 2 === 0) { const act = C.randomAction(R, big); s.apply(act.tool, act.x, act.z, act.p, act.r); }
    run(s, 1); s.events.length = 0; s.dirty.length = 0; s.flag.fill(0);
    maxFx = Math.max(maxFx, s.fx.length); maxBurn = Math.max(maxBurn, s.burning.length);
    if (sec % 60 === 59) { for (let i = 0; i < big.n; i++) if (!isFinite(s.dmg[i]) || !isFinite(s.burn[i])) nan++; }
    if (s.stats().destroyed > big.n * 0.6) { s = new C.Sim(big, sec); resets++; }
  }
  console.log(`uzun deneme (büyük şehir ${big.n} bina, 15 dk benzetim): en çok ${maxFx} etkin efekt, ${maxBurn} yanan, ${resets} sıfırlama, ${((Date.now() - tStart) / 1000).toFixed(1)} sn`);
  ok(nan === 0, 'NaN ya da sonsuz değer'); ok(maxFx < 40, 'etkin efekt birikiyor');
}
// 5) Hatalı girdi
{
  const s = new C.Sim(city, 1);
  ok(s.apply('yok', 0, 0, 1, 10) === null && s.apply('bomb', NaN, 0, 1, 10) === null, 'geçersiz araç/konum kabul edildi');
  ok(s.apply('bomb', 1e9, -1e9, 99, -5) !== null && s.uses === 1, 'şehir dışı uygulama hata verdi');
  run(s, 1); ok(s.stats().pct === 0, 'şehir dışı patlama binalara zarar verdi');
}
// tsunami ve görevler
{
  const city = C.makeCity(11, 'orta'), s = new C.Sim(city, 3), tr = new C.Tracker(['ilk', 'sahte', 5]); tr.attach(s);
  ok(tr.done.size === 1, 'görev kaydı bozuk değerleri ayıklamadı');
  const x = city.x[0], cz = city.coastZ(x);
  tr.onApply(s.apply('meteor', x, cz + 40, 1, 70));
  let wave = 0, fl = 0; for (let k = 0; k < 30 * 8; k++) { s.step(); for (const v of s.events) { if (v.t === 'tsunami') wave++; if (v.t === 'flood') fl++; } tr.consume(s.events); s.events.length = 0; }
  ok(wave === 1 && fl === 1, 'denize düşen göktaşı dalga yapmadı'); ok(tr.done.has('tsu'), 'tsunami görevi verilmedi');
  const s2 = new C.Sim(city, 4); tr.attach(s2); const i = s2.tall;
  tr.onApply(s2.apply('lightning', city.x[i] + 5, city.z[i] + 5, 1, 35)); tr.consume(s2.events); s2.events.length = 0;
  ok(tr.done.has('kule'), 'en yüksek kuleye yıldırım görevi verilmedi');
  const s3 = new C.Sim(city, 5); tr.attach(s3);
  for (let k = 0; k < 40 && !tr.done.has('yari'); k++) { const j = (k * 389) % city.n; tr.onApply(s3.apply('meteor', city.x[j], city.z[j], 2, 160)); for (let g = 0; g < 60; g++) { s3.step(); tr.consume(s3.events); s3.events.length = 0; } }
  ok(tr.done.has('yari') && tr.done.has('gok25'), 'yarısını yık / göktaşı görevleri verilmedi');
  // aynı oynanış tekrar oynatıldığında tsunami dahil aynı sonuç
  const a = new C.Sim(city, 8); a.apply('meteor', x, cz + 40, 1, 70); a.apply('fire', city.x[50], city.z[50], 1, 40); run(a, 20);
  const b = new C.Sim(city, 8); b.queue = a.log.map(o => Object.assign({}, o)); run(b, 20);
  ok(a.destroyed === b.destroyed && a.dmg.every((v, k) => v === b.dmg[k]), 'tsunamili tekrar oynatma farklı');
  console.log('tsunami ve görevler: ' + [...tr.done].join(' '));
}
// usta görevleri (10 görevden sonra) ve ateş hortumu
{
  const steps = (s, tr, n) => { for (let g = 0; g < n; g++) { s.step(); tr.consume(s.events); s.events.length = 0; } };
  const dense = (c, s, seed) => { const r = C.mulberry32(seed); let best = 0, bn = -1; for (let k = 0; k < 40; k++) { const i = Math.floor(r() * c.n); const L = s.near(c.x[i], c.z[i], 90); if (L.length > bn) { bn = L.length; best = i; } } return [c.x[best], c.z[best]]; };
  const t0 = new C.Tracker([]), c0 = C.makeCity(21, 'kucuk'), s0 = new C.Sim(c0, 1); t0.attach(s0);
  for (const t of ['meteor', 'bomb', 'quake', 'flood', 'tornado', 'fire', 'lightning']) t0.onApply(s0.apply(t, c0.x[0], c0.z[0], 1, 20));
  ok(!t0.done.has('u-hepsi'), 'usta görevi 10 görev bitmeden verildi');
  const base = C.CHALLENGES.map(g => g.id), got = {};
  for (const size of ['kucuk', 'orta']) for (const seed of [101, 102, 103]) {
    const c = C.makeCity(seed, size);
    for (const [tool, r, n] of [['meteor', 160, 60 * 8], ['quake', 420, 60 * 30], ['tornado', 40, 60 * 25], ['fire', 90, 60 * 25]]) {
      const tr = new C.Tracker(base), s = new C.Sim(c, seed); tr.attach(s); const [x, z] = dense(c, s, seed);
      tr.onApply(s.apply(tool, x, z, 1.5, r)); steps(s, tr, n);
      for (const id of tr.done) if (id.startsWith('u-')) got[id] = (got[id] || 0) + 1;
    }
  }
  // her biri 6 şehirden en az birinde, en yoğun noktaya en yüksek güçle ulaşılabilir olmalı
  for (const id of ['u-gok200', 'u-dep60', 'u-hor60', 'u-yan100']) ok(got[id] > 0, id + ' hiçbir şehirde ulaşılamadı');
  // ateş hortumu: yangının içine hortum
  const c = C.makeCity(31, 'orta'), s = new C.Sim(c, 2), tr = new C.Tracker(base); tr.attach(s); const [x, z] = dense(c, s, 31);
  tr.onApply(s.apply('fire', x, z, 1.5, 60)); steps(s, tr, 60 * 3);
  tr.onApply(s.apply('tornado', x, z, 1.5, 25));
  let fn = 0, ig = 0; for (let g = 0; g < 60 * 20; g++) { s.step(); for (const v of s.events) { if (v.t === 'firenado') fn++; if (v.t === 'ignite' && fn) ig++; } tr.consume(s.events); s.events.length = 0; }
  ok(fn === 1 && ig > 0 && tr.done.has('u-atesh'), 'ateş hortumu oluşmadı ya da tutuşturmadı');
  for (const t of ['meteor', 'bomb', 'quake', 'flood', 'lightning']) tr.onApply(s.apply(t, x, z, 1, 30));
  ok(!tr.done.has('u-hepsi'), 'volkan kullanılmadan 8 felaket görevi verildi');
  tr.onApply(s.apply('volcano', x, z, 1, 60)); ok(tr.done.has('u-hepsi'), '8 felaket görevi verilmedi');
  // büyük şehrin yarısını yık, sonra tamamen onar
  const cb = C.makeCity(41, 'buyuk'), sb = new C.Sim(cb, 3), tb = new C.Tracker(base); tb.attach(sb);
  for (let k = 0; k < 80 && !tb.done.has('u-buyuk'); k++) { const j = (k * 389) % cb.n; tb.onApply(sb.apply('meteor', cb.x[j], cb.z[j], 2, 160)); steps(sb, tb, 60); }
  ok(tb.done.has('u-buyuk') && cb.n >= 5000, 'büyük şehrin yarısı görevi verilmedi');
  for (let k = 0; k < 400 && sb.destroyed > 0; k++) { const j = (k * 97) % cb.n; tb.onApply(sb.apply('repair', cb.x[j], cb.z[j], 1, 240)); steps(sb, tb, 2); }
  ok(tb.done.has('u-dirilis'), 'tamamen onarma görevi verilmedi');
  // ateş hortumlu oynanış tekrar oynatılınca aynı
  const a = new C.Sim(c, 9); a.apply('fire', x, z, 1.5, 60); run(a, 3); a.apply('tornado', x, z, 1.5, 25); run(a, 15);
  const b = new C.Sim(c, 9); b.queue = a.log.map(o => Object.assign({}, o)); run(b, 18);
  ok(a.destroyed === b.destroyed && a.dmg.every((v, k) => v === b.dmg[k]), 'ateş hortumlu tekrar oynatma farklı');
  console.log('usta görevleri: ulaşılan ' + JSON.stringify(got) + ', ateş hortumu ' + fn + ' kez, sonrasında ' + ig + ' tutuşma');
}
// Volkan: koni krateri yıkar, çevreye lav bombaları düşer ve tutuşturur, süre sonunda biter; tekrar oynatma aynı
{
  const run = () => { const c = C.makeCity(7, 'orta'), s = new C.Sim(c, 5); let i0 = 0; for (let i = 0; i < c.n; i++) if (Math.hypot(c.x[i], c.z[i]) < Math.hypot(c.x[i0], c.z[i0])) i0 = i;
    s.apply('volcano', c.x[i0], c.z[i0], 1, 90); let lava = 0, ign = 0, gone = -1, maxB = 0;
    for (let g = 0; g < 60 * 30; g++) { s.step(); for (const v of s.events) { if (v.t === 'boom' && v.kind === 'lava') lava++; if (v.t === 'ignite') ign++; } s.events.length = 0; maxB = Math.max(maxB, s.burning.length); if (gone < 0 && !s.fx.some(e => e.tool === 'volcano')) gone = s.t; }
    return { s, lava, ign, gone, maxB }; };
  const a = run(), b = run();
  ok(a.lava >= 20 && a.lava <= 80, 'lav bombası sayısı beklenmedik: ' + a.lava);
  ok(a.s.destroyed >= 15, 'volkan yeterince yıkmadı: ' + a.s.destroyed); ok(a.ign > 5, 'volkan tutuşturmadı');
  ok(a.gone > 10 && a.gone < 20, 'volkan süresi beklenmedik: ' + a.gone);
  ok(a.s.destroyed === b.s.destroyed && a.lava === b.lava, 'volkan belirlenimci değil');
  console.log(`volkan: ${a.lava} lav bombası, ${a.s.destroyed} yıkım, ${a.ign} tutuşma, en çok ${a.maxB} yanan, ${a.gone.toFixed(1)} sn sürdü`);
}
// Kıyamet Siparişleri: belirlenimci, bölgeler ayrık, hak ve araç sınırı, onarım kaybı geri alır, yıldızlar doğru
{
  for (let n = 1; n <= 40; n++) { const q = C.sipSehir(n), c = C.makeCity(q.seed, q.size), o = C.makeOrder(n, c), o2 = C.makeOrder(n, c);
    ok(o && JSON.stringify(o) === JSON.stringify(o2), n + '. sipariş üretilemedi ya da belirlenimci değil'); if (!o) continue;
    const T = new Set(o.target.ids); ok(o.need <= T.size && o.need >= 6 && o.safe.length >= 1 && o.safe.every(s => s.ids.every(i => !T.has(i))), n + '. sipariş bölgeleri bozuk'); }
  const q = C.sipSehir(3), c = C.makeCity(q.seed, q.size), o = C.makeOrder(3, c), mk = () => { const s = new C.Sim(c, 1); return [s, new C.OrderRun(o, s)]; }, git = (s, r, sn) => { for (let k = 0; k < sn * 30 && !r.sonuc; k++) { s.step(); s.events.length = 0; r.tick(); } };
  let [s, r] = mk(); ok(!r.canApply('quake') && r.canApply('meteor') && r.canApply('repair'), 'araç sınırı çalışmıyor'); git(s, r, 3); ok(!r.sonuc, 'hamlesiz sonuç geldi');
  s.burning.length = 0; for (const i of o.target.ids) s.collapse(i); r.onApply({}); s.fx.length = 0; git(s, r, 4); ok(r.sonuc && r.sonuc.ok && r.sonuc.yildiz === 3, 'kusursuz teslim 3 yıldız değil');
  [s, r] = mk(); for (const i of o.target.ids) s.collapse(i); s.collapse(o.safe[0].ids[0]); r.onApply({}); git(s, r, 4); ok(!r.sonuc && r.kayip === 1, 'onarım hakkı varken sipariş erken bitti');
  r.onApply(s.apply('repair', c.x[o.safe[0].ids[0]], c.z[o.safe[0].ids[0]], 1, 20)); git(s, r, 4); ok(r.sonuc && r.sonuc.ok && r.kayip === 0, 'onarım kaybı geri almadı');
  [s, r] = mk(); for (let k = 0; k < o.hak; k++) r.onApply({}); ok(!r.canApply('meteor'), 'hak bitince araç çalıştı'); git(s, r, 4); ok(r.sonuc && !r.sonuc.ok, 'hedef tutmadan hak bitince sipariş düşmedi');
  console.log('siparişler: 40 sipariş üretildi, kurallar doğru');
}
// Özel felaketler (market): hepsi yıkar, kayıttan tekrar oynatınca aynı sonucu verir
{
  const kos = (s, sn) => { for (let k = 0; k < sn / C.DT; k++) { s.step(); s.events.length = 0; } };
  for (const id in C.OZEL) { const c = C.makeCity(11, 'orta'), a = new C.Sim(c, 11); kos(a, 1); ok(a.ozel(id, c.cx || 0, 0), id + ' çalışmadı'); kos(a, 45);
    const b = new C.Sim(c, 11); b.queue = a.log.map(q => Object.assign({}, q)); kos(b, 46); ok(a.destroyed > 20, id + ' az yıktı: ' + a.destroyed); ok(a.destroyed === b.destroyed, id + ' tekrarda farklı: ' + a.destroyed + ' / ' + b.destroyed);
    console.log('özel: ' + id + ' ' + a.uses + ' hamle, ' + a.destroyed + ' / ' + c.n + ' bina'); }
  ok(!new C.Sim(C.makeCity(1, 'kucuk'), 1).ozel('yok', 0, 0), 'bilinmeyen özel felaket');
}
console.log(`${fails === 0 ? 'TÜM TESTLER GEÇTİ' : fails + ' HATA'}  (${((Date.now() - t0) / 1000).toFixed(1)} sn)`);
process.exitCode = fails ? 1 : 0;
