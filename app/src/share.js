(function () {
  const W = 1080, H = 1350;

  function rgb(v) {
    const n = parseInt(v.trim().slice(1), 16);
    return [n >> 16, (n >> 8) & 255, n & 255];
  }
  function mix(a, b, f) {
    const x = rgb(a), y = rgb(b);
    return 'rgb(' + x.map((v, i) => Math.round(v * f + y[i] * (1 - f))).join(',') + ')';
  }
  function image(src) {
    return new Promise(done => {
      const i = new Image();
      i.onload = () => done(i);
      i.onerror = () => done(null);
      i.src = src;
    });
  }

  async function render(o) {
    const css = getComputedStyle(document.documentElement);
    const C = n => css.getPropertyValue('--' + n).trim();
    const fonts = ['700 46px Poppins', '600 26px Inter'];
    const [logo] = await Promise.all([image('assets/icon-192.png'), ...fonts.map(f => document.fonts.load(f).catch(() => { }))]);
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const g = c.getContext('2d');
    g.fillStyle = C('bg');
    g.fillRect(0, 0, W, H);
    g.textBaseline = 'middle';

    if (logo) g.drawImage(logo, 64, 56, 80, 80);
    g.fillStyle = C('text');
    g.font = '700 46px Poppins, sans-serif';
    g.fillText('Myora', 168, 98);
    g.textAlign = 'right';
    g.fillStyle = C('text-muted');
    g.font = '500 28px Inter, sans-serif';
    g.fillText(o.date, W - 64, 98);

    const figH = 990, top = 176;
    ['front', 'back'].forEach((side, n) => {
      const d = window.BODY[side];
      const vb = d.viewBox.split(/[\s,]+/).map(Number);
      const s = figH / vb[3], cx = W / 2 + (n ? 235 : -235);
      g.save();
      g.translate(cx - vb[2] * s / 2, top);
      g.scale(s, s);
      g.translate(-vb[0], -vb[1]);
      g.fillStyle = C('skin');
      g.fill(new Path2D(d.skin));
      g.lineWidth = 3;
      g.strokeStyle = C('muscle-line');
      for (const [k, path] of d.muscles) {
        const p = new Path2D(path), f = o.level(k);
        g.fillStyle = f > 0 ? mix(C('trained'), C('muscle'), f) : C('muscle');
        g.fill(p);
        g.stroke(p);
      }
      g.restore();
      g.textAlign = 'center';
      g.fillStyle = C('text-muted');
      g.font = '600 24px Inter, sans-serif';
      g.fillText(o[side], cx, top + figH + 36);
    });

    const y = H - 68;
    g.strokeStyle = C('border');
    g.lineWidth = 2;
    g.beginPath(); g.moveTo(64, y - 46); g.lineTo(W - 64, y - 46); g.stroke();
    g.textAlign = 'left';
    g.font = '500 26px Inter, sans-serif';
    let x = 64;
    for (const [col, label] of [['muscle', o.ready], ['trained', o.recovering]]) {
      g.fillStyle = C(col);
      g.beginPath(); g.arc(x + 12, y, 12, 0, 7); g.fill();
      g.fillStyle = C('text-muted');
      g.fillText(label, x + 36, y + 1);
      x += 36 + g.measureText(label).width + 40;
    }
    g.textAlign = 'right';
    g.fillStyle = C('text');
    g.font = '600 26px Inter, sans-serif';
    g.fillText('myora.novafox.fr', W - 64, y + 1);

    return new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(new Error('toBlob')), 'image/png'));
  }

  window.ShareMap = { render };
})();
