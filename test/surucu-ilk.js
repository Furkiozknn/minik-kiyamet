(() => {
  // İlk kez açan oyuncu taklidi (gerçek fare olayları): BAŞLA, varsayılan araçla şehre tıkla, araçları sırayla dene,
  // Görevler sekmesine bak, sonra rastgele araç + rastgele nokta. Bildirim, görev ve rapor değişimlerini not eder.
  const now = performance.now(), $ = s => document.querySelector(s), notes = [];
  const S = window.__gi || (window.__gi = { t0: now, next: 3500, i: 0, toast: '', banner: '', gor: '', yik: '' });
  const vis = e => e && e.offsetParent !== null && getComputedStyle(e).visibility !== 'hidden' && getComputedStyle(e).opacity !== '0';
  for (const [id, k] of [['toast', 'toast'], ['banner', 'banner']]) { const e = document.getElementById(id), t = vis(e) ? e.textContent.trim() : ''; if (t && t !== S[k]) notes.push(id + ': ' + t); S[k] = t; }
  const g = $('#sGor') && $('#sGor').textContent; if (g && g !== S.gor) { notes.push('görev sayacı: ' + g); S.gor = g; }
  if (now < S.t0 + S.next) return notes.length ? { note: notes } : null;
  const ctr = e => { const r = e.getBoundingClientRect(); return { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2) }; };
  const blocked = (x, y) => { const el = document.elementFromPoint(x, y); return !el || el.id !== 'gl'; };
  const spot = () => { for (let k = 0; k < 40; k++) { const x = Math.round(innerWidth * (0.3 + Math.random() * 0.4)), y = Math.round(innerHeight * (0.35 + Math.random() * 0.4)); if (!blocked(x, y)) return { x, y }; } return { x: innerWidth >> 1, y: innerHeight >> 1 }; };
  const plan = [
    () => { notes.push('açılış: ' + (vis($('#intro')) ? 'tanıtım kartı görünür' : 'tanıtım yok')); return { a: 'click', ...ctr($('#bStart')), log: 'tık: BAŞLA', shot: 'acilis' }; },
    () => ({ a: 'click', ...spot(), log: 'tık: şehir (varsayılan araç: ' + ($('.tool.on span') || {}).textContent + ')' }),
    () => ({ a: 'click', ...spot(), log: 'tık: şehir', shot: 'ilk-felaket' }),
  ];
  for (const t of ['bomb', 'quake', 'flood', 'tornado', 'fire', 'lightning']) {
    plan.push(() => ({ a: 'click', ...ctr($(`[data-tool=${t}]`)), log: 'tık: araç ' + t }));
    plan.push(() => ({ a: 'click', ...spot(), log: 'tık: şehir (' + t + ')', shot: t === 'tornado' || t === 'flood' ? t : undefined }));
  }
  plan.push(() => ({ a: 'click', ...ctr($('#tabGorev')), log: 'tık: Görevler sekmesi' }));
  plan.push(() => { notes.push('görev listesi: ' + [...document.querySelectorAll('#gorList li')].map(l => l.textContent.trim()).join(' | ')); return { shot: 'gorevler' }; });
  plan.push(() => ({ a: 'drag', x1: innerWidth / 2, y1: innerHeight * 0.6, x2: innerWidth / 2 + 180, y2: innerHeight * 0.5, log: 'sürükle: kaydır' }));
  plan.push(() => ({ a: 'click', ...ctr($('[data-tab=fel]')), log: 'tık: Felaketler sekmesi' }));
  if (S.i < plan.length) { const d = plan[S.i++](); S.next += 3500; d.note = notes.concat(d.note || []); d.now = true; return d; }
  // serbest bölüm: her 4 sn'de bir rastgele felaket aracı ya da şehre tıklama; 40 sn'de bir rapor notu
  S.next += 2000; S.i++;
  if (S.i % 20 === 0) notes.push('rapor: yıkılan ' + $('#sYik').textContent + ', hasarlı ' + $('#sHas').textContent + ', hasar ' + $('#sPct').textContent + ', felaket ' + $('#sFel').textContent);
  if (S.i % 3 === 0) { const tools = [...document.querySelectorAll('#t-fel .tool')]; const b = tools[Math.floor(Math.random() * tools.length)]; return { note: notes, a: 'click', ...ctr(b), now: true }; }
  return { note: notes, a: 'click', ...spot(), now: true };
})()
