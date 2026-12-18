(() => {
  // Rakip oyunlar için: oyunun içini bilmeden, ekranı görmeden basit insan girdisi (gerçek olaylar).
  // 3 sn yükleme bekler; 7 sn'de bir ekran ortasına tıklar (başlat / yeniden dene); arada ~1,3 tuş/sn.
  const now = performance.now(), S = window.__rv || (window.__rv = { t: now, last: 0, txt: '' });
  const notes = [];
  const txt = (document.body ? document.body.innerText : '').replace(/\s+/g, ' ').trim().slice(0, 160);
  if (txt && txt !== S.txt) { S.txt = txt; notes.push('metin: ' + txt); }
  if (now - S.t < 3000) return notes.length ? { note: notes } : null;
  if (now - S.last > 2500) {
    S.last = now;
    // Görünür bir başlat / tekrar düğmesi varsa ona, yoksa ekran ortasına tıkla (insan da önce düğmeyi arar).
    const re = /^\W*(开始奔跑|再来一次|重新开始|再玩|play|start|restart|play again|try again|retry|tekrar|koşmaya başla|başla|yeniden)\W*$/i;
    for (const e of document.querySelectorAll('button, a, [role=button], .btn, div, span')) {
      if (e.children.length > 3 || !re.test((e.textContent || '').trim()) || (e.textContent || '').length > 30) continue;
      const r = e.getBoundingClientRect();
      if (r.width < 30 || r.height < 16 || r.bottom < 0 || r.top > innerHeight || getComputedStyle(e).visibility === 'hidden') continue;
      const x = Math.round(r.left + r.width / 2), y = Math.round(r.top + r.height / 2);
      if (document.elementFromPoint(x, y) && (e.contains(document.elementFromPoint(x, y)) || document.elementFromPoint(x, y).contains(e)))
        return { note: notes, a: 'click', x, y, now: true, log: 'tık: ' + e.textContent.trim().slice(0, 20) };
    }
    const r = Math.random(), x = Math.round(innerWidth * (0.25 + Math.random() * 0.5)), y = Math.round(innerHeight * (0.3 + Math.random() * 0.45)); if (r < 0.15) return { note: notes, a: 'key', k: 'Digit' + (1 + Math.floor(Math.random() * 5)), now: true }; if (r < 0.25) return { note: notes, a: 'drag', x1: x, y1: y, x2: x + 150, y2: y - 60, now: true }; return { note: notes, a: 'click', x, y, now: true };
  }
  const ks = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'];
  return notes.length ? { note: notes } : null;
})()
