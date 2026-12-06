(function () {
  const L = { t: 46, n: 6, h: 9, ua: 25, fa: 23, th: 34, sh: 32, ft: 10 };
  const G = 146;
  const CX = 120;
  const R = Math.PI / 180;
  const dir = a => [Math.sin(a * R), -Math.cos(a * R)];
  const add = (p, v, k = 1) => [p[0] + v[0] * k, p[1] + v[1] * k];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const len = v => Math.hypot(v[0], v[1]);
  const unit = v => { const d = len(v) || 1; return [v[0] / d, v[1] / d]; };
  const lerp = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const f = n => Math.round(n * 10) / 10;

  function ik(r, t, a, b, k) {
    const v = sub(t, r);
    const d = len(v);
    const u = d > 1e-6 ? [v[0] / d, v[1] / d] : [0, 1];
    const dd = Math.min(Math.max(d, Math.abs(a - b) + 0.01), a + b - 0.01);
    const c = (a * a + dd * dd - b * b) / (2 * a * dd);
    const al = Math.acos(Math.max(-1, Math.min(1, c))) * k;
    const ca = Math.cos(al), sa = Math.sin(al);
    const j = [r[0] + a * (u[0] * ca - u[1] * sa), r[1] + a * (u[0] * sa + u[1] * ca)];
    const e = add(j, unit(sub(t, j)), b);
    return [j, e];
  }

  function limb(root, spec, la, lb, defK, sh) {
    if (Array.isArray(spec)) {
      const s = spec[3] == null ? 1 : spec[3];
      const j = add(root, dir(spec[0]), la * s);
      const e = add(j, dir(spec[1]), lb * s);
      const w = spec[2] == null ? null : add(e, dir(spec[2]), 6);
      return { j, e, w };
    }
    const target = spec.rel ? add(sh, spec.rel) : spec.to;
    const [j, e] = ik(root, target, la, lb, spec.k == null ? defK : spec.k);
    return { j, e, w: null };
  }

  function reflect(p, o, u) {
    const v = sub(p, o);
    const d = v[0] * u[0] + v[1] * u[1];
    return [o[0] + 2 * d * u[0] - v[0], o[1] + 2 * d * u[1] - v[1]];
  }

  function mirror(spec, t, hip, sh, dk) {
    if (!spec) return spec;
    if (Array.isArray(spec)) return [2 * t - spec[0], 2 * t - spec[1], spec[2] == null ? null : 2 * t - spec[2], spec[3]];
    const u = dir(t);
    const o = { k: -(spec.k == null ? dk : spec.k) };
    if (spec.rel) o.rel = sub(reflect(add(sh, spec.rel), sh, u), sh);
    else o.to = reflect(spec.to, hip, u);
    return o;
  }

  function solve(p) {
    const t = p.t || 0;
    const n = p.n == null ? t : p.n;
    const hip = p.hip;
    let sh = add(hip, dir(t), L.t);
    if (p.sr) sh = add(sh, dir(t), p.sr);
    const neckTop = add(sh, dir(n), L.n);
    const head = add(sh, dir(n), L.n + L.h);
    const face = n + 90 * (p.fd || 1);
    const J = { t, n, hip, sh, neckTop, head, face, front: !!p.front };
    if (p.front) {
      const pp = dir(t + 90);
      J.shR = add(sh, pp, 11); J.shL = add(sh, pp, -11);
      J.hipR = add(hip, pp, 7); J.hipL = add(hip, pp, -7);
    } else {
      J.shR = J.shL = sh; J.hipR = J.hipL = hip;
    }
    const armK = p.ak == null ? 1 : p.ak;
    const legK = p.lk == null ? -1 : p.lk;
    if (p.arm) J.arm = limb(J.shR, p.arm, L.ua, L.fa, armK, sh);
    let arm2 = p.arm2;
    if (!arm2 && p.front && p.arm) arm2 = mirror(p.arm, t, hip, sh, armK);
    if (arm2) J.arm2 = limb(J.shL, arm2, L.ua, L.fa, p.arm2 ? armK : -armK, sh);
    if (p.leg) J.leg = limb(J.hipR, p.leg, L.th, L.sh, legK, sh);
    let leg2 = p.leg2;
    if (!leg2 && p.front && p.leg) leg2 = mirror(p.leg, t, hip, sh, legK);
    if (leg2) J.leg2 = limb(J.hipL, leg2, L.th, L.sh, p.leg2 ? legK : -legK, sh);
    const ftA = p.ft == null ? (p.front ? t + 150 : 90) : p.ft;
    const fs = p.front ? 0.5 : 1;
    if (J.leg) J.leg.toe = add(J.leg.e, dir(ftA), L.ft * fs);
    const ft2 = p.ft2 != null ? p.ft2 : (p.front ? 2 * t - ftA : ftA);
    if (J.leg2) J.leg2.toe = add(J.leg2.e, dir(ft2), L.ft * fs);
    return J;
  }

  function interp(a, b, k) {
    if (typeof a === 'number' && typeof b === 'number') return a + (b - a) * k;
    if (Array.isArray(a) !== Array.isArray(b)) return k < 0.5 ? a : b;
    if (Array.isArray(a) && Array.isArray(b)) return a.map((v, i) => (v == null || b[i] == null) ? v : interp(v, b[i], k));
    if (a && typeof a === 'object' && b && typeof b === 'object') {
      const o = {};
      for (const key in a) o[key] = key in b ? interp(a[key], b[key], k) : a[key];
      return o;
    }
    return a;
  }

  const ln = (a, b, w, c) => `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke-width="${w}" class="${c}"/>`;
  const ci = (p, r, c) => `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${r}" class="${c}"/>`;
  const poly = (pts, c) => `<polygon points="${pts.map(p => f(p[0]) + ',' + f(p[1])).join(' ')}" class="${c}"/>`;

  function drawLimb(l, root, c, wa, wb) {
    if (!l) return '';
    let s = ln(root, l.j, wa, c) + ln(l.j, l.e, wb, c);
    if (l.w) s += ln(l.e, l.w, 5, c);
    if (l.toe) s += ln(l.e, l.toe, 6, c);
    return s;
  }

  function torso(J, c, part) {
    const mid = lerp(J.sh, J.hip, 0.5);
    if (J.front) {
      const mL = lerp(J.shL, J.hipL, 0.5), mR = lerp(J.shR, J.hipR, 0.5);
      if (part === 'chest') return poly([J.shL, J.shR, mR, mL], c + ' tp');
      if (part === 'core') return poly([mL, mR, J.hipR, J.hipL], c + ' tp');
      return poly([J.shL, J.shR, J.hipR, J.hipL], c + ' tp');
    }
    if (part === 'chest') return ln(J.sh, mid, 12, c);
    if (part === 'core') return ln(mid, J.hip, 12, c);
    return ln(J.sh, J.hip, 12, c);
  }

  function highlight(J, parts) {
    let s = '';
    const both = (key, fn) => { if (J[key]) s += fn(J[key], key === 'arm2' || key === 'leg2'); };
    for (const p of parts) {
      if (p === 'neck') s += ln(J.sh, J.neckTop, 6, 'hl');
      if (p === 'chest' || p === 'core' || p === 'torso') s += torso(J, 'hl', p);
      if (p === 'delt') { s += ci(J.shR, 6.5, 'hlf'); if (J.front) s += ci(J.shL, 6.5, 'hlf'); }
      if (p === 'glute') {
        if (J.front) { s += ci(J.hipR, 6.5, 'hlf') + ci(J.hipL, 6.5, 'hlf'); }
        else s += ci(add(J.hip, dir(J.t - 90), 3), 7.5, 'hlf');
      }
      if (p === 'ua') { both('arm', (l, far) => ln(far ? J.shL : J.shR, l.j, 8, far ? 'hl far' : 'hl')); both('arm2', (l, far) => ln(J.shL, l.j, 8, 'hl far')); }
      if (p === 'fa') { both('arm', l => ln(l.j, l.e, 7, 'hl')); both('arm2', l => ln(l.j, l.e, 7, 'hl far')); }
      if (p === 'th') { both('leg', l => ln(J.hipR, l.j, 10, 'hl')); both('leg2', l => ln(J.hipL, l.j, 10, 'hl far')); }
      if (p === 'sh') { both('leg', l => ln(l.j, l.e, 8, 'hl')); both('leg2', l => ln(l.j, l.e, 8, 'hl far')); }
    }
    return s;
  }

  function body(J, parts) {
    const farC = J.front ? 'fg' : 'fg far';
    let s = '';
    s += drawLimb(J.arm2, J.shL, farC, 8, 7);
    s += drawLimb(J.leg2, J.hipL, farC, 10, 8);
    if (parts) s += highlightFar(J, parts);
    s += torso(J, 'fg');
    s += drawLimb(J.leg, J.hipR, 'fg', 10, 8);
    s += ln(J.sh, J.neckTop, 6, 'fg');
    s += ci(J.head, L.h, 'fgf');
    if (!J.front) s += ci(add(J.head, dir(J.face), 8), 2.6, 'fgf');
    if (parts) s += highlightNear(J, parts);
    s += drawLimb(J.arm, J.shR, 'fg', 8, 7);
    if (parts && (parts.includes('ua') || parts.includes('fa') || parts.includes('delt'))) s += highlightArm(J, parts);
    if (J.arm) s += ci(J.arm.w || J.arm.e, 3.4, 'fgf');
    if (J.arm2) s += ci(J.arm2.w || J.arm2.e, 3.4, J.front ? 'fgf' : 'fgf far');
    return s;
  }

  function highlightFar(J, parts) {
    const sub = { arm: null, leg: null, arm2: J.arm2, leg2: J.leg2 };
    if (J.front) return '';
    return highlight(Object.assign({}, J, { arm: null, leg: null, arm2: sub.arm2, leg2: sub.leg2 }), parts.filter(p => ['ua', 'fa', 'th', 'sh'].includes(p)));
  }

  function highlightNear(J, parts) {
    const own = J.front ? parts.filter(p => p !== 'ua' && p !== 'fa' && p !== 'delt') : parts.filter(p => p !== 'ua' && p !== 'fa' && p !== 'delt');
    const legsOnly = Object.assign({}, J, { arm: null, arm2: null, leg2: J.front ? J.leg2 : null });
    return highlight(legsOnly, own);
  }

  function highlightArm(J, parts) {
    const own = parts.filter(p => p === 'ua' || p === 'fa' || p === 'delt');
    return highlight(Object.assign({}, J, { leg: null, leg2: null, arm2: J.front ? J.arm2 : null }), own);
  }

  const P = {
    plate: c => ci(c, 13, 'pp') + ci(c, 3, 'ph'),
    db: c => ci(c, 6.5, 'pp') + ci(c, 2, 'ph'),
    bench: (x1, x2, y) => `<rect x="${x1}" y="${y}" width="${x2 - x1}" height="7" rx="3.5" class="eq"/>` + ln([x1 + 10, y + 7], [x1 + 10, G], 4, 'eqs') + ln([x2 - 10, y + 7], [x2 - 10, G], 4, 'eqs'),
    box: (x1, x2, y) => `<rect x="${x1}" y="${y}" width="${x2 - x1}" height="${G - y}" rx="5" class="eq"/>`,
    cable: (a, b) => ln(a, b, 1.6, 'cb') + ci(a, 4, 'eq'),
    post: (x, y) => ln([x, G], [x, y], 5, 'eqs'),
    bar: (a, b) => ln(a, b, 5, 'eqs'),
    bfront: (cx, y) => ln([cx - 52, y], [cx + 52, y], 3.5, 'eqs') + `<rect x="${f(cx - 54)}" y="${f(y - 14)}" width="7" height="28" rx="2" class="pp"/><rect x="${f(cx + 47)}" y="${f(y - 14)}" width="7" height="28" rx="2" class="pp"/>`,
    dbf: c => ln([c[0] - 8, c[1]], [c[0] + 8, c[1]], 3, 'eqs') + `<rect x="${f(c[0] - 10)}" y="${f(c[1] - 6)}" width="4" height="12" rx="1.5" class="pp"/><rect x="${f(c[0] + 6)}" y="${f(c[1] - 6)}" width="4" height="12" rx="1.5" class="pp"/>`,
    band: (a, b) => ln(a, b, 2.6, 'bd'),
    pad: c => ci(c, 5.5, 'eq'),
    wall: x => ln([x, 10], [x, G], 5, 'eqs')
  };

  const hand = J => J.arm.w || J.arm.e;
  const hand2 = J => J.arm2.w || J.arm2.e;
  const stand = (x, extra) => Object.assign({ hip: [x, 76], t: 0, leg: { to: [x, 142] } }, extra);

  const EX = {
    squat: {
      eq: 'barbell',
      keys: [
        { hip: [112, 76], t: 6, arm: { rel: [-9, -2] }, ak: -1, leg: { to: [118, 142] } },
        { hip: [94, 110], t: 42, arm: { rel: [-9, -2] }, ak: -1, leg: { to: [118, 142] } }
      ],
      back: J => P.plate(add(J.sh, [-10, -3]))
    },
    lunge: {
      eq: 'dumbbell',
      keys: [
        { hip: [120, 78], t: 0, arm: [182, 178], leg: { to: [146, 142] }, leg2: { to: [96, 140] }, ft2: 150 },
        { hip: [118, 104], t: 0, arm: [182, 178], leg: { to: [146, 142] }, leg2: { to: [88, 138] }, ft2: 150 }
      ],
      front: J => P.db(hand(J))
    },
    leg_extension: {
      eq: 'machine',
      keys: [
        { hip: [96, 98], t: -6, arm: [170, 150], leg: [90, 180] },
        { hip: [96, 98], t: -6, arm: [170, 150], leg: [90, 96] }
      ],
      back: () => P.box(66, 128, 106) + `<rect x="74" y="46" width="9" height="60" rx="4.5" class="eq"/>`,
      front: J => P.pad(add(J.leg.e, [4, 0]))
    },
    rdl: {
      eq: 'barbell',
      keys: [
        { hip: [118, 76], t: 0, arm: [178, 178], leg: { to: [124, 142] } },
        { hip: [104, 80], t: 78, arm: [180, 180], leg: { to: [124, 142] } }
      ],
      front: J => P.plate(hand(J))
    },
    deadlift: {
      eq: 'barbell',
      keys: [
        { hip: [102, 114], t: 48, arm: [180, 180], leg: { to: [124, 142] } },
        { hip: [118, 76], t: 0, arm: [178, 178], leg: { to: [124, 142] } }
      ],
      front: J => P.plate(hand(J))
    },
    hip_thrust: {
      eq: 'barbell',
      keys: [
        { hip: [112, 130], t: -67, n: -80, arm: { rel: [40, 14] }, ak: -1, leg: { to: [146, 142] } },
        { hip: [114, 110], t: -92, n: -95, arm: { rel: [40, -6] }, ak: -1, leg: { to: [146, 142] } }
      ],
      back: () => P.box(36, 72, 110),
      front: J => P.plate(add(J.hip, [2, -14]))
    },
    leg_curl: {
      eq: 'machine',
      keys: [
        { hip: [118, 108], t: -90, n: -90, fd: -1, arm: [-150, -170], leg: [90, 90], ft: 180 },
        { hip: [118, 108], t: -90, n: -90, fd: -1, arm: [-150, -170], leg: [90, 15], ft: 105 }
      ],
      back: () => P.bench(40, 186, 114),
      front: J => P.pad(J.leg.e)
    },
    nordic_curl: {
      eq: 'bodyweight',
      keys: [
        { hip: [100, 106], t: 0, arm: [150, 120], leg: [180, -90], ft: -90 },
        { hip: [126, 118], t: 52, arm: [160, 130], leg: [-130, -90], ft: -90 }
      ],
      back: () => `<rect x="44" y="137" width="80" height="9" rx="4.5" class="eq"/>`,
      front: J => P.pad(add(J.leg.e, [0, -7]))
    },
    calf_raise: {
      eq: 'dumbbell',
      keys: [
        stand(118, { arm: [180, 180], ft: 90 }),
        { hip: [118, 69], t: 0, arm: [180, 180], leg: [180, 180], ft: 122 }
      ],
      front: J => P.db(hand(J))
    },
    seated_calf_raise: {
      eq: 'dumbbell',
      keys: [
        { hip: [94, 104], t: 0, arm: { to: [130, 104] }, ak: -1, leg: [90, 180], ft: 90 },
        { hip: [94, 104], t: 0, arm: { to: [130, 98] }, ak: -1, leg: [80, 180], ft: 126 }
      ],
      back: () => P.box(62, 104, 112),
      front: J => P.db(add(J.leg.j, [0, -8]))
    },
    jump_rope: {
      eq: 'rope', dur: 900,
      keys: [
        { hip: [120, 76], t: 0, arm: [170, 120], leg: [180, 180], ft: 110 },
        { hip: [120, 62], t: 0, arm: [170, 120], leg: [182, 178], ft: 130 }
      ],
      back: J => { const h = hand(J), m = Math.max(0, Math.min(1, (76 - J.hip[1]) / 14)), top = Math.max(6, J.head[1] - 20), bot = J.leg.toe[1] + 4, y = top + (bot - top) * m, c = (y + h[1]) / 2; return `<path d="M ${f(h[0])} ${f(h[1])} Q ${f(h[0] + 34)} ${f(2 * y - c)} ${f(h[0] - 8)} ${f(y)} Q ${f(h[0] - 50)} ${f(2 * y - c)} ${f(h[0] - 2)} ${f(h[1])}" class="rope"/>`; }
    },
    tibialis_raise: {
      eq: 'bodyweight',
      keys: [
        { hip: [104, 77], t: -6, arm: [184, 180], leg: { to: [118, 142] }, ft: 92 },
        { hip: [104, 77], t: -6, arm: [184, 180], leg: { to: [118, 142] }, ft: 52 }
      ],
      back: () => P.wall(88)
    },
    heel_walk: {
      eq: 'bodyweight', dur: 1800,
      seq: true,
      keys: [
        { hip: [120, 74], t: 0, arm: [196, 186], arm2: [164, 170], leg: [168, 182], leg2: [194, 186], ft: 50, ft2: 50 },
        { hip: [120, 74], t: 0, arm: [164, 170], arm2: [196, 186], leg: [194, 186], leg2: [168, 182], ft: 50, ft2: 50 }
      ]
    },
    bench_press: {
      eq: 'barbell',
      keys: [
        { hip: [124, 108], t: -90, n: -90, arm: { rel: [4, -47] }, leg: { to: [160, 142] } },
        { hip: [124, 108], t: -90, n: -90, arm: { rel: [10, -13] }, leg: { to: [160, 142] } }
      ],
      back: () => P.bench(56, 138, 114),
      front: J => P.plate(hand(J))
    },
    incline_press: {
      eq: 'barbell',
      keys: [
        { hip: [124, 108], t: -48, n: -40, arm: { rel: [-2, -47] }, leg: { to: [160, 142] } },
        { hip: [124, 108], t: -48, n: -40, arm: { rel: [8, -12] }, leg: { to: [160, 142] } }
      ],
      back: () => `<polygon points="80,72 86,66 128,108 120,114" class="eq"/>` + P.bench(96, 140, 114),
      front: J => P.plate(hand(J))
    },
    push_up: {
      eq: 'bodyweight',
      keys: [
        { hip: [100, 113], t: 66, arm: { to: [140, 141] }, leg: { to: [40, 140] }, ft: 160 },
        { hip: [105, 129], t: 81, arm: { to: [140, 141] }, leg: { to: [40, 140] }, ft: 160 }
      ]
    },
    push_up_plus: {
      eq: 'bodyweight',
      keys: [
        { hip: [100, 115], t: 67, arm: { to: [140, 141] }, leg: { to: [40, 140] }, ft: 160, sr: -3 },
        { hip: [100, 111], t: 64, arm: { to: [140, 141] }, leg: { to: [40, 140] }, ft: 160, sr: 2 }
      ]
    },
    dips: {
      eq: 'bodyweight',
      keys: [
        { hip: [112, 75], t: 10, arm: { to: [122, 80] }, leg: [190, -75] },
        { hip: [104, 99], t: 26, arm: { to: [122, 80] }, leg: [190, -75] }
      ],
      back: () => P.post(130, 80) + P.bar([110, 80], [134, 80])
    },
    overhead_press: {
      eq: 'barbell',
      keys: [
        stand(118, { arm: { rel: [8, -3] }, ak: 1 }),
        stand(118, { arm: { rel: [3, -46] }, ak: 1 })
      ],
      front: J => P.plate(hand(J))
    },
    db_press: {
      eq: 'dumbbell',
      keys: [
        stand(CX, { front: true, arm: { rel: [24, -6] }, leg: [174, 178] }),
        stand(CX, { front: true, arm: { rel: [14, -46] }, leg: [174, 178] })
      ],
      fg: J => P.dbf(hand(J)) + P.dbf(hand2(J))
    },
    front_raise: {
      eq: 'dumbbell',
      keys: [
        stand(118, { arm: [176, 174] }),
        stand(118, { arm: [92, 88] })
      ],
      front: J => P.db(hand(J))
    },
    lateral_raise: {
      eq: 'dumbbell',
      keys: [
        stand(CX, { front: true, arm: [172, 174], leg: [174, 178] }),
        stand(CX, { front: true, arm: [96, 100], leg: [174, 178] })
      ],
      fg: J => P.dbf(hand(J)) + P.dbf(hand2(J))
    },
    upright_row: {
      eq: 'barbell',
      keys: [
        stand(CX, { front: true, arm: { rel: [6, 44] }, ak: 1, leg: [174, 178] }),
        stand(CX, { front: true, arm: { rel: [6, -2] }, ak: 1, leg: [174, 178] })
      ],
      fg: J => P.bfront(CX, hand(J)[1])
    },
    shrug: {
      eq: 'dumbbell',
      keys: [
        stand(CX, { front: true, arm: [178, 180], leg: [174, 178], sr: -1 }),
        stand(CX, { front: true, arm: [178, 180], leg: [174, 178], sr: 6 })
      ],
      fg: J => P.dbf(hand(J)) + P.dbf(hand2(J))
    },
    sumo_squat: {
      eq: 'dumbbell',
      keys: [
        { front: true, hip: [CX, 80], t: 0, arm: { rel: [3, 46] }, ak: 1, leg: { to: [CX + 32, 142] }, ft: 120 },
        { front: true, hip: [CX, 106], t: 0, arm: { rel: [3, 46] }, ak: 1, leg: { to: [CX + 32, 142] }, ft: 120 }
      ],
      fg: J => `<rect x="${f(J.sh[0] - 7)}" y="${f(hand(J)[1] - 2)}" width="14" height="18" rx="5" class="pp"/>`
    },
    lateral_lunge: {
      eq: 'bodyweight',
      keys: [
        { front: true, hip: [CX, 80], t: 0, arm: { rel: [3, 18] }, ak: 1, leg: { to: [CX + 34, 142] }, leg2: { to: [CX - 34, 142] }, ft: 120, ft2: 240 },
        { front: true, hip: [CX + 14, 104], t: 0, arm: { rel: [3, 18] }, ak: 1, leg: { to: [CX + 34, 142] }, leg2: { to: [CX - 34, 142] }, ft: 120, ft2: 240 }
      ]
    },
    cable_adduction: {
      eq: 'cable',
      keys: [
        { front: true, hip: [CX, 76], t: 0, arm: [168, 176], leg: [154, 180], leg2: [182, 180], ft2: 210 },
        { front: true, hip: [CX, 76], t: 0, arm: [168, 176], leg: [190, 186], leg2: [182, 180], ft2: 210 }
      ],
      back: J => P.post(206, 126) + P.cable([206, 136], J.leg.e)
    },
    neck_curl: {
      eq: 'bodyweight',
      keys: [
        { hip: [146, 108], t: -90, n: -128, arm: [100, 80], leg: { to: [182, 142] } },
        { hip: [146, 108], t: -90, n: -44, arm: [100, 80], leg: { to: [182, 142] } }
      ],
      back: () => P.bench(100, 170, 114)
    },
    neck_extension: {
      eq: 'bodyweight',
      keys: [
        { hip: [146, 108], t: -90, n: -128, fd: -1, arm: [180, 186], leg: [90, 90], ft: 180 },
        { hip: [146, 108], t: -90, n: -58, fd: -1, arm: [180, 186], leg: [90, 90], ft: 180 }
      ],
      back: () => P.bench(100, 196, 114)
    },
    face_pull: {
      eq: 'cable',
      keys: [
        stand(110, { arm: { rel: [46, -4] }, ak: 1 }),
        stand(110, { arm: { rel: [10, -16] }, ak: 1 })
      ],
      back: () => P.post(212, 20),
      front: J => P.cable([212, 34], hand(J))
    },
    pull_up: {
      eq: 'bar',
      keys: [
        { hip: [120, 102], t: -4, arm: { to: [124, 8] }, ak: 1, leg: [188, 236], ft: 200 },
        { hip: [116, 70], t: -12, arm: { to: [124, 8] }, ak: 1, leg: [192, 240], ft: 210 }
      ],
      back: () => P.bar([80, 8], [170, 8]) + P.post(80, 8) + P.post(170, 8)
    },
    lat_pulldown: {
      eq: 'cable',
      keys: [
        { hip: [106, 102], t: -10, arm: { rel: [10, -46] }, ak: 1, leg: { to: [140, 142] } },
        { hip: [106, 102], t: -18, arm: { rel: [14, -4] }, ak: 1, leg: { to: [140, 142] } }
      ],
      back: () => P.box(80, 128, 110) + `<rect x="126" y="92" width="18" height="9" rx="4.5" class="eq"/>`,
      front: J => P.cable([122, 10], hand(J)) + P.bar(add(hand(J), [-16, 0]), add(hand(J), [10, 0]))
    },
    barbell_row: {
      eq: 'barbell',
      keys: [
        { hip: [104, 84], t: 72, arm: { rel: [1, 47] }, ak: 1, leg: { to: [122, 142] } },
        { hip: [104, 84], t: 72, arm: { rel: [-12, 26] }, ak: 1, leg: { to: [122, 142] } }
      ],
      front: J => P.plate(hand(J))
    },
    cable_row: {
      eq: 'cable',
      keys: [
        { hip: [86, 112], t: 22, arm: { rel: [46, 8] }, ak: 1, leg: { to: [150, 128] }, ft: 10 },
        { hip: [86, 112], t: -6, arm: { rel: [12, 26] }, ak: 1, leg: { to: [150, 128] }, ft: 10 }
      ],
      back: () => P.box(50, 104, 118) + `<rect x="156" y="104" width="8" height="42" rx="4" class="eq"/>`,
      front: J => P.cable([200, 122], hand(J))
    },
    straight_arm_pulldown: {
      eq: 'cable',
      keys: [
        stand(110, { t: 14, arm: [62, 62], leg: { to: [104, 142] } }),
        stand(110, { t: 14, arm: [178, 176], leg: { to: [104, 142] } })
      ],
      back: () => P.post(206, 10),
      front: J => P.cable([206, 14], hand(J))
    },
    pullover: {
      eq: 'dumbbell',
      keys: [
        { hip: [128, 108], t: -90, n: -90, arm: [6, 2], leg: { to: [164, 142] } },
        { hip: [128, 108], t: -90, n: -90, arm: [-100, -106], leg: { to: [164, 142] } }
      ],
      back: () => P.bench(64, 140, 114),
      front: J => P.db(hand(J))
    },
    cable_punch: {
      eq: 'cable',
      keys: [
        stand(116, { arm: { rel: [6, 6] }, ak: 1, leg: { to: [124, 142] }, t: 4 }),
        stand(116, { arm: { rel: [47, 2] }, ak: 1, leg: { to: [124, 142] }, t: 8 })
      ],
      back: () => P.post(36, 50),
      front: J => P.cable([36, 62], hand(J))
    },
    cable_fly: {
      eq: 'cable',
      keys: [
        stand(118, { arm: [198, 196] }),
        stand(118, { arm: [58, 54] })
      ],
      back: () => P.post(30, 132),
      front: J => P.cable([30, 136], hand(J))
    },

    band_pull_apart: {
      eq: 'band',
      keys: [
        stand(CX, { front: true, arm: [-90, -90, null, 0.18], leg: [174, 178] }),
        stand(CX, { front: true, arm: [92, 92, null, 1], leg: [174, 178] })
      ],
      fg: J => P.band(hand(J), hand2(J))
    },
    curl: {
      eq: 'barbell',
      keys: [
        stand(118, { arm: [180, 176] }),
        stand(118, { arm: [176, 28] })
      ],
      front: J => P.plate(hand(J))
    },
    hammer_curl: {
      eq: 'dumbbell',
      keys: [
        stand(118, { arm: [180, 176] }),
        stand(118, { arm: [176, 28] })
      ],
      front: J => P.db(hand(J))
    },
    reverse_curl: {
      eq: 'barbell',
      keys: [
        stand(118, { arm: [180, 176, 176] }),
        stand(118, { arm: [176, 34, 60] })
      ],
      front: J => P.plate(hand(J))
    },
    chin_up: {
      eq: 'bar',
      keys: [
        { hip: [120, 102], t: -4, arm: { to: [124, 8] }, ak: 1, leg: [184, 234], ft: 200 },
        { hip: [118, 70], t: -6, arm: { to: [124, 8] }, ak: 1, leg: [182, 238], ft: 200 }
      ],
      back: () => P.bar([80, 8], [170, 8]) + P.post(80, 8) + P.post(170, 8)
    },
    wrist_curl: {
      eq: 'dumbbell',
      keys: [
        { hip: [86, 104], t: 22, arm: [158, 94, 150], leg: [90, 180] },
        { hip: [86, 104], t: 22, arm: [158, 94, 40] , leg: [90, 180] }
      ],
      back: () => P.box(54, 98, 112),
      front: J => P.db(J.arm.w)
    },
    reverse_wrist_curl: {
      eq: 'dumbbell',
      keys: [
        { hip: [86, 104], t: 22, arm: [158, 94, 150], leg: [90, 180] },
        { hip: [86, 104], t: 22, arm: [158, 94, 60], leg: [90, 180] }
      ],
      back: () => P.box(54, 98, 112),
      front: J => P.db(J.arm.w)
    },
    farmer_walk: {
      eq: 'dumbbell', dur: 1600,
      keys: [
        { hip: [120, 76], t: 2, arm: [180, 180], arm2: [180, 180], leg: [164, 184], leg2: [196, 186], ft: 92, ft2: 70 },
        { hip: [120, 76], t: 2, arm: [180, 180], arm2: [180, 180], leg: [196, 186], leg2: [164, 184], ft: 70, ft2: 92 }
      ],
      back: J => P.db(hand2(J)),
      front: J => P.db(hand(J))
    },
    dead_hang: {
      eq: 'bar', dur: 3600,
      keys: [
        { hip: [121, 102], t: -2, arm: { to: [124, 8] }, ak: 1, leg: [184, 232], ft: 200 },
        { hip: [119, 103], t: 2, arm: { to: [124, 8] }, ak: 1, leg: [180, 228], ft: 200 }
      ],
      back: () => P.bar([80, 8], [170, 8]) + P.post(80, 8) + P.post(170, 8)
    },
    pushdown: {
      eq: 'cable',
      keys: [
        stand(110, { t: 6, arm: [176, 62], leg: { to: [108, 142] } }),
        stand(110, { t: 6, arm: [176, 176], leg: { to: [108, 142] } })
      ],
      back: () => P.post(176, 10),
      front: J => P.cable([150, 14], hand(J))
    },
    overhead_extension: {
      eq: 'dumbbell',
      keys: [
        stand(118, { arm: [-4, -164] }),
        stand(118, { arm: [-2, 4] })
      ],
      front: J => P.db(hand(J))
    },
    side_plank: {
      eq: 'bodyweight',
      keys: [
        { front: true, hip: [104, 126], t: 66, n: 66, arm: { to: [150, 141] }, ak: 1, arm2: [10, 0], leg: { to: [44, 140] }, leg2: { to: [44, 132] }, ft: 230, ft2: 230 },
        { front: true, hip: [102, 112], t: 72, n: 72, arm: { to: [150, 141] }, ak: 1, arm2: [10, 0], leg: { to: [44, 140] }, leg2: { to: [44, 132] }, ft: 230, ft2: 230 }
      ]
    },
    woodchop: {
      eq: 'cable',
      keys: [
        stand(CX, { front: true, arm: { rel: [36, -26] }, arm2: { rel: [30, -22] }, ak: -1, leg: [168, 176] }),
        stand(CX, { front: true, arm: { rel: [-26, 34] }, arm2: { rel: [-32, 30] }, ak: -1, leg: [168, 176] })
      ],
      back: J => P.post(214, 18) + P.cable([214, 22], hand(J))
    },
    hanging_knee_raise: {
      eq: 'bar',
      keys: [
        { hip: [120, 102], t: -4, arm: { to: [124, 8] }, ak: 1, leg: [180, 222], ft: 200 },
        { hip: [118, 98], t: -12, arm: { to: [124, 8] }, ak: 1, leg: [92, 180], ft: 150 }
      ],
      back: () => P.bar([80, 8], [170, 8]) + P.post(80, 8) + P.post(170, 8)
    },
    hanging_leg_raise: {
      eq: 'bar',
      keys: [
        { hip: [120, 102], t: -4, arm: { to: [124, 8] }, ak: 1, leg: [128, 132], ft: 150 },
        { hip: [114, 96], t: -16, arm: { to: [124, 8] }, ak: 1, leg: [84, 88], ft: 70 }
      ],
      back: () => P.bar([80, 8], [170, 8]) + P.post(80, 8) + P.post(170, 8)
    },
    crunch: {
      eq: 'bodyweight',
      keys: [
        { hip: [128, 136], t: -90, n: -90, arm: [-60, -170], leg: { to: [168, 142] } },
        { hip: [128, 136], t: -58, n: -40, arm: [-30, -150], leg: { to: [168, 142] } }
      ]
    },
    ab_wheel: {
      eq: 'wheel',
      keys: [
        { hip: [86, 104], t: 56, arm: { to: [130, 134] }, leg: [180, -90], ft: -90 },
        { hip: [102, 120], t: 84, arm: { to: [180, 134] }, leg: [-150, -90], ft: -90 }
      ],
      front: J => ci(add(hand(J), [0, 3]), 9, 'pp') + ci(add(hand(J), [0, 3]), 3, 'ph')
    },
    plank: {
      eq: 'bodyweight', dur: 3600,
      keys: [
        { hip: [100, 120], t: 74, arm: [180, 90], leg: { to: [40, 140] }, ft: 160 },
        { hip: [100, 118], t: 73, arm: [180, 90], leg: { to: [40, 140] }, ft: 160 }
      ]
    }
  };

  function frame(ex, phase) {
    const k = ex.keys;
    let a, b, m;
    if (k.length === 2) {
      m = 0.5 - 0.5 * Math.cos(phase * Math.PI * 2);
      a = k[0]; b = k[1];
    } else {
      const seg = phase * k.length;
      const i = Math.floor(seg) % k.length;
      m = 0.5 - 0.5 * Math.cos((seg - Math.floor(seg)) * Math.PI);
      a = k[i]; b = k[(i + 1) % k.length];
    }
    return interp(a, b, m);
  }

  function render(key, parts, phase) {
    const ex = EX[key];
    const J = solve(frame(ex, phase));
    let s = ln([12, G + 1.5], [228, G + 1.5], 3, 'gr');
    if (ex.back) s += ex.back(J);
    s += body(J, parts);
    if (ex.front) s += ex.front(J);
    if (ex.fg) s += ex.fg(J);
    return s;
  }

  const live = new Set();
  let raf = 0;
  const reduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  function tick(now) {
    raf = 0;
    for (const item of live) {
      if (!item.svg.isConnected) { live.delete(item); continue; }
      const ex = EX[item.key];
      const dur = ex.dur || 2600;
      const phase = reduce && reduce.matches ? 0.5 : ((now + item.offset) % dur) / dur;
      item.g.innerHTML = render(item.key, item.parts, phase);
    }
    if (live.size && !document.hidden) raf = requestAnimationFrame(tick);
  }

  function start() { if (!raf && live.size) raf = requestAnimationFrame(tick); }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) start(); });

  function mount(svg, key, parts, offset) {
    if (!EX[key]) return;
    svg.setAttribute('viewBox', '0 0 240 160');
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    svg.appendChild(g);
    const item = { svg, g, key, parts: parts || [], offset: offset || 0 };
    g.innerHTML = render(key, item.parts, 0.25);
    live.add(item);
    start();
  }

  window.Figure = { mount, render, list: Object.keys(EX), equipment: k => EX[k] && EX[k].eq };
})();
