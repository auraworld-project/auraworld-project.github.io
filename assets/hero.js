/* Hero background: slow concentric rings in the spirit of the paper teaser.
   Canvas-only, no external assets. */
(() => {
  'use strict';
  const cvs = document.getElementById('heroCanvas');
  if (!cvs) return;
  const ctx = cvs.getContext('2d');
  let W = 0, H = 0, DPR = 1, t0 = performance.now(), raf = 0;

  const RINGS = [
    { r: .28, w: 1.1, a: .52, speed: .048, seg: .30, color: [123, 69, 202], dash: [] },
    { r: .37, w: .9,  a: .38, speed: -.032, seg: .20, color: [43, 133, 185], dash: [2, 10] },
    { r: .47, w: 1.2, a: .28, speed: .022, seg: .14, color: [123, 69, 202], dash: [] },
    { r: .58, w: .8,  a: .22, speed: -.016, seg: .10, color: [43, 133, 185], dash: [1, 14] },
    { r: .70, w: .9,  a: .14, speed: .011, seg: .06, color: [148, 178, 232], dash: [3, 18] }
  ];
  const NODES = [];
  for (let i = 0; i < 30; i++) {
    NODES.push({
      r: .28 + Math.random() * .44,
      a: Math.random() * Math.PI * 2,
      s: (.005 + Math.random() * .011) * (i % 2 === 0 ? 1 : -0.7),
      size: .7 + Math.random() * 1.5,
      hue: i % 3 === 0 ? [43, 133, 185] : [123, 69, 202]
    });
  }

  function resize() {
    DPR = Math.min(2, window.devicePixelRatio || 1);
    W = cvs.clientWidth; H = cvs.clientHeight;
    cvs.width = Math.round(W * DPR); cvs.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }

  function rgba(c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }

  function draw(now) {
    const t = (now - t0) / 1000;
    ctx.clearRect(0, 0, W, H);
    const cx = W * .77, cy = H * .46;
    const base = Math.min(W, H);

    // soft dual-tone core glow (violet & blue)
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, base * .66);
    g.addColorStop(0, 'rgba(135,87,204,.11)');
    g.addColorStop(.38, 'rgba(65,153,194,.055)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    // subtle radial coordinate axes
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = 'rgba(237,233,225,.035)';
    ctx.lineWidth = 1;
    for (let k = 0; k < 6; k++) {
      const ang = (Math.PI / 6) * k + t * 0.004;
      ctx.beginPath();
      ctx.moveTo(Math.cos(ang) * base * .18, Math.sin(ang) * base * .18);
      ctx.lineTo(Math.cos(ang) * base * .76, Math.sin(ang) * base * .76);
      ctx.stroke();
    }
    ctx.restore();

    RINGS.forEach((ring, i) => {
      const r = base * ring.r;
      const rot = t * ring.speed + i * .9;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.lineWidth = ring.w;
      ctx.strokeStyle = rgba(ring.color, ring.a * .55);
      ctx.setLineDash(ring.dash.map(v => v * 2));
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      // bright arc segment
      const seg = Math.PI * 2 * ring.seg;
      const start = Math.sin(t * .22 + i) * Math.PI;
      ctx.strokeStyle = rgba(ring.color, Math.min(1, ring.a + .3));
      ctx.lineWidth = ring.w * 2.2;
      ctx.shadowColor = rgba(ring.color, .7); ctx.shadowBlur = 18;
      ctx.beginPath(); ctx.arc(0, 0, r, start, start + seg); ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.restore();
    });

    NODES.forEach(n => {
      const r = base * n.r;
      const a = n.a + t * n.s;
      const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
      ctx.fillStyle = rgba(n.hue, .55);
      ctx.beginPath(); ctx.arc(x, y, n.size, 0, Math.PI * 2); ctx.fill();
    });

    // faint orbit line connecting rings
    ctx.strokeStyle = 'rgba(237,233,225,.05)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(cx, cy, base * .75, 0, Math.PI * 2); ctx.stroke();

    raf = requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', () => { resize(); if (reduce?.matches) { draw(t0 + 1000); cancelAnimationFrame(raf); } });
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce && reduce.matches) { draw(t0 + 1000); cancelAnimationFrame(raf); }
  else raf = requestAnimationFrame(draw);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(raf);
    else if (!(reduce && reduce.matches)) raf = requestAnimationFrame(draw);
  });
})();
