(function () {
  const G = 200, SP = 44, NK = 7, HR = 9, UA = 26, FA = 22, HD = 3, TH = 35, SH = 34;
  const R = Math.PI / 180;
  const dir = a => [Math.sin(a * R), -Math.cos(a * R)];
  const add = (p, v, k = 1) => [p[0] + v[0] * k, p[1] + v[1] * k];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
  const len = v => Math.hypot(v[0], v[1]);
  const unit = v => { const d = len(v) || 1; return [v[0] / d, v[1] / d]; };
  const angOf = v => Math.atan2(v[0], -v[1]) / R;
  const mix = (a, b, k) => a + (b - a) * k;
  const mix2 = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const lerp = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k)];
  const f = n => Math.round(n * 10) / 10;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const bump = (s, c, w) => Math.max(0, 1 - ((s - c) / w) ** 2);
  const table = pts => s => {
    if (s <= pts[0][0]) return pts[0][1];
    for (let i = 1; i < pts.length; i++) if (s <= pts[i][0]) { const a = pts[i - 1], b = pts[i]; const k = (s - a[0]) / (b[0] - a[0]); return mix(a[1], b[1], 0.5 - 0.5 * Math.cos(k * Math.PI)); }
    return pts[pts.length - 1][1];
  };

  const SIDE = {
    torsoF: table([[-0.2, 4.4], [-0.05, 6.6], [0.15, 7.2], [0.36, 7.9], [0.55, 7.3], [0.74, 9.8], [0.9, 9.2], [1.0, 6.4], [1.08, 4]]),
    torsoB: table([[-0.2, 4.6], [-0.08, 7.4], [0.1, 7.6], [0.32, 6.1], [0.52, 6.7], [0.74, 8.4], [0.9, 7.8], [1.0, 6], [1.08, 4]]),
    th: [s => mix(7.2, 4.4, s) + 1.3 * bump(s, 0.35, 0.4), s => mix(7.4, 4.2, s) + 1.1 * bump(s, 0.42, 0.38)],
    sh: [s => mix(4.5, 2.9, s), s => mix(4.3, 2.5, s) + 2 * bump(s, 0.27, 0.27)],
    ua: [s => mix(4.7, 3.5, s) + 1 * bump(s, 0.55, 0.32), s => mix(4.9, 3.3, s) + 0.8 * bump(s, 0.38, 0.36)],
    fa: [s => mix(3.9, 2.5, s) + 0.5 * bump(s, 0.2, 0.3), s => mix(3.8, 2.4, s) + 0.4 * bump(s, 0.2, 0.3)]
  };
  const FRONT = {
    torso: table([[-0.12, 8.5], [0, 11.6], [0.16, 11.4], [0.4, 10.4], [0.62, 12.6], [0.82, 15.4], [0.95, 16.4], [1.02, 10], [1.07, 5]]),
    th: s => mix(6.4, 4.4, s) + 0.9 * bump(s, 0.3, 0.4),
    sh: s => mix(4.8, 3.2, s) + 1.2 * bump(s, 0.25, 0.3),
    ua: s => mix(5, 3.7, s) + 0.6 * bump(s, 0.5, 0.4),
    fa: s => mix(4, 2.7, s) + 0.4 * bump(s, 0.2, 0.3)
  };

  const REG = {
    sternocleidomastoid: { side: [['neck', 0, 1.1, -0.1, 1]], front: [['neck', 0, 1.1, -0.85, 0.85]], back: [['neck', 0, 1.1, -0.6, 0.6]] },
    trapezius: { side: [['torso', 0.6, 1.08, -1, -0.3], ['neck', 0, 0.85, -1, -0.15]], front: [['torso', 0.9, 1.07, -0.78, -0.22], ['torso', 0.9, 1.07, 0.22, 0.78]], back: [['torso', 0.42, 1.07, -0.8, 0.8], ['neck', 0, 0.8, -0.9, 0.9]] },
    latissimus_dorsi: { side: [['torso', 0.28, 0.86, -1, -0.05]], front: [['torso', 0.48, 0.8, -1, -0.82], ['torso', 0.48, 0.8, 0.82, 1]], back: [['torso', 0.25, 0.85, -1, -0.3], ['torso', 0.25, 0.85, 0.3, 1]] },
    rhomboid: { side: [['torso', 0.6, 0.94, -1, -0.5]], back: [['torso', 0.58, 0.92, -0.5, -0.08], ['torso', 0.58, 0.92, 0.08, 0.5]] },
    teres_major: { side: [['torso', 0.68, 0.94, -1, -0.55], ['ua', 0, 0.3, -1, -0.25]], back: [['torso', 0.7, 0.92, -1, -0.58], ['torso', 0.7, 0.92, 0.58, 1]] },
    front_delt: { side: [['ua', -0.16, 0.44, 0, 1]], front: [['ua', -0.16, 0.44, -1, 0.5]], back: [['ua', -0.16, 0.44, -0.2, 0.6]] },
    side_delt: { side: [['ua', -0.16, 0.44, -0.6, 0.6]], front: [['ua', -0.18, 0.44, -0.3, 1]], back: [['ua', -0.18, 0.44, -0.3, 1]] },
    rear_delt: { side: [['ua', -0.16, 0.44, -1, 0]], front: [['ua', -0.16, 0.44, 0.3, 1]], back: [['ua', -0.16, 0.44, -1, 0.5]] },
    chest_upper: { side: [['torso', 0.74, 0.97, 0.1, 1]], front: [['torso', 0.76, 0.97, -0.92, -0.06], ['torso', 0.76, 0.97, 0.06, 0.92]] },
    chest_lower: { side: [['torso', 0.6, 0.88, 0.1, 1]], front: [['torso', 0.6, 0.88, -0.92, -0.06], ['torso', 0.6, 0.88, 0.06, 0.92]] },
    serratus_anterior: { side: [['torso', 0.54, 0.8, -0.3, 0.55]], front: [['torso', 0.5, 0.76, 0.66, 1], ['torso', 0.5, 0.76, -1, -0.66]], back: [['torso', 0.5, 0.76, 0.75, 1], ['torso', 0.5, 0.76, -1, -0.75]] },
    biceps_brachii: { side: [['ua', 0.14, 0.94, 0, 1]], front: [['ua', 0.14, 0.94, -0.75, 0.75]] },
    brachialis: { side: [['ua', 0.42, 1.02, -0.25, 0.9]], front: [['ua', 0.45, 1.02, -1, 0.1]] },
    flexors: { side: [['fa', 0.02, 0.72, 0, 1]], front: [['fa', 0.02, 0.72, -1, 0.2]] },
    extensors: { side: [['fa', 0.02, 0.72, -1, 0]], front: [['fa', 0.02, 0.72, -0.2, 1]], back: [['fa', 0.02, 0.72, -0.8, 0.8]] },
    triceps_brachii: { side: [['ua', 0.08, 0.96, -1, 0]], back: [['ua', 0.08, 0.96, -0.75, 0.75]], front: [['ua', 0.1, 0.9, 0.55, 1]] },
    external_oblique: { side: [['torso', 0.1, 0.62, -0.4, 0.75]], front: [['torso', 0.1, 0.6, 0.5, 1], ['torso', 0.1, 0.6, -1, -0.5]], back: [['torso', 0.1, 0.5, 0.7, 1], ['torso', 0.1, 0.5, -1, -0.7]] },
    rectus_abdominis: { side: [['torso', 0.06, 0.64, 0.2, 1]], front: [['torso', 0.06, 0.64, -0.44, 0.44]] },
    quads: { side: [['th', 0.08, 0.96, 0, 1]], front: [['th', 0.08, 0.96, -0.55, 0.92]] },
    hamstrings: { side: [['th', 0.12, 0.96, -1, 0]], back: [['th', 0.12, 0.96, -0.8, 0.8]], front: [['th', 0.15, 0.9, 0.85, 1]] },
    glutes: { side: [['glute']], back: [['torso', -0.2, 0.2, -1, -0.04], ['torso', -0.2, 0.2, 0.04, 1]], front: [['torso', -0.1, 0.16, 0.86, 1], ['torso', -0.1, 0.16, -1, -0.86]] },
    inner_thigh: { side: [['th', 0.04, 0.72, -0.45, 0.45]], front: [['th', 0.04, 0.72, -1, -0.15]], back: [['th', 0.04, 0.72, -1, -0.15]] },
    calves: { side: [['sh', 0.04, 0.64, -1, -0.05]], back: [['sh', 0.04, 0.62, -0.85, 0.85]], front: [['sh', 0.06, 0.55, 0.6, 1], ['sh', 0.06, 0.55, -1, -0.6]] },
    shins: { side: [['sh', 0.06, 0.86, 0.08, 1]], front: [['sh', 0.06, 0.86, -0.35, 0.8]] }
  };

  function ik2(r, t, a, b) {
    const v = sub(t, r);
    const d0 = len(v);
    const u = d0 > 1e-6 ? [v[0] / d0, v[1] / d0] : [0, 1];
    const d = clamp(d0, Math.abs(a - b) + 0.01, a + b - 0.01);
    const c = clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1);
    const al = Math.acos(c);
    const rot = s => { const ca = Math.cos(al * s), sa = Math.sin(al * s); return [r[0] + a * (u[0] * ca - u[1] * sa), r[1] + a * (u[0] * sa + u[1] * ca)]; };
    return [rot(1), rot(-1), add(r, u, d)];
  }

  function reflect(p, o, u) {
    const v = sub(p, o), d = dot(v, u);
    return [o[0] + 2 * d * u[0] - v[0], o[1] + 2 * d * u[1] - v[1]];
  }

  function mirror(spec, t, hip) {
    if (spec == null) return spec;
    const u = dir(t);
    if (Array.isArray(spec)) return [2 * t - spec[0], 2 * t - spec[1], spec[2] == null ? null : 2 * t - spec[2], spec[3], spec[4]];
    const o = { s: spec.s, k: spec.k == null ? null : -spec.k };
    if (spec.r) o.r = [-spec.r[0], -spec.r[1]];
    if (spec.to) o.to = reflect(spec.to, hip, u);
    if (spec.rel) o.rel = sub(reflect(add(hip, spec.rel), hip, u), hip);
    if (spec.tr) o.tr = [spec.tr[0], -spec.tr[1]];
    return o;
  }

  function anchorHip(p, view, t) {
    const tv = dir(t), perp = [-tv[1], tv[0]], fr = view !== 'side';
    const at = p.at;
    if (at.sh) return add(at.sh, tv, -SP);
    if (at.knee) { const hj = add(at.knee, dir(p.leg[0]), -TH); return fr ? add(hj, perp, -6.8) : hj; }
    if (at.ankle) { const hj = add(add(at.ankle, dir(p.leg[1]), -SH), dir(p.leg[0]), -TH); return fr ? add(hj, perp, -6.8) : hj; }
    if (at.hand) {
      const a = p.arm;
      const wr = add(at.hand, dir(a[2] == null ? a[1] : a[2]), -HD);
      const sj = add(add(wr, dir(a[1]), -FA), dir(a[0]), -UA);
      const top = fr ? add(add(sj, perp, -16), tv, 2.5) : add(sj, tv, 2);
      return add(top, tv, -SP - (p.ss ? p.ss[0] : 0));
    }
    return p.hip;
  }

  function solve(p, view) {
    const fr = view !== 'side';
    const fd = p.fd || 1;
    const t = p.t || 0;
    const tv = dir(t), perp = [-tv[1], tv[0]];
    const nF = [perp[0] * fd, perp[1] * fd];
    const hip = p.at ? anchorHip(p, view, t) : p.hip;
    const ss = p.ss || [0, 0];
    let top = add(hip, tv, SP * (p.sl == null ? 1 : p.sl) + ss[0]);
    if (!fr) top = add(top, nF, ss[1]);
    const n = p.n == null ? t : p.n;
    const J = { lt: p.lt, view, fd, t, n, tv, perp, nF, hip, top };
    J.neckTop = add(top, dir(n), NK);
    J.head = add(top, dir(n), NK + HR - 1.5);
    if (fr) {
      J.shR = add(add(top, perp, 16), tv, -2.5); J.shL = add(add(top, perp, -16), tv, -2.5);
      J.hipR = add(hip, perp, 6.8); J.hipL = add(hip, perp, -6.8);
    } else {
      J.shR = J.shL = add(top, tv, -2);
      J.hipR = J.hipL = hip;
    }
    const legSpec = p.leg || [180, 180];
    const armSpec = p.arm || [180, 180];
    let leg2 = p.leg2, arm2 = p.arm2;
    if (!leg2) leg2 = fr ? mirror(legSpec, t, hip) : legSpec;
    if (!arm2) arm2 = fr ? mirror(armSpec, t, hip) : armSpec;
    J.arm = limb(J, J.shR, armSpec, true, p, 1);
    J.arm2 = limb(J, J.shL, arm2, true, p, -1);
    J.leg = limb(J, J.hipR, legSpec, false, p, 1);
    J.leg2 = limb(J, J.hipL, leg2, false, p, -1);
    foot(J, J.leg, p.ft, p.fr);
    foot(J, J.leg2, p.ft2 != null ? p.ft2 : (fr ? null : p.ft), p.fr2 != null ? p.fr2 : p.fr);
    return J;
  }

  function pick(J, root, sols, isArm, k, side) {
    if (k === 1) return sols[0];
    if (k === -1) return sols[1];
    const e = sols[2];
    let best = sols[0], bs = -Infinity;
    for (const j of [sols[0], sols[1]]) {
      let sc;
      if (J.view === 'side') {
        const u = unit(sub(j, root)), v = unit(sub(e, j));
        const n = [u[1] * J.fd, -u[0] * J.fd];
        sc = isArm ? dot(v, n) : -dot(v, n);
      } else {
        sc = side * dot(sub(j, root), J.perp);
      }
      if (sc > bs) { bs = sc; best = j; }
    }
    return best;
  }

  function limb(J, root, spec, isArm, p, side) {
    const A = isArm ? UA : TH, B = isArm ? FA : SH;
    let j, e, endAng = null;
    if (Array.isArray(spec) || spec.r) {
      const arr = Array.isArray(spec) ? spec : [spec.r[0] + J.t, spec.r[1] + J.t, spec.r[2] == null ? null : spec.r[2] + J.t, spec.s];
      const s = arr[3] == null ? 1 : arr[3];
      j = add(root, dir(arr[0]), A * s);
      e = add(j, dir(arr[1]), B * (arr[4] == null ? s : arr[4]));
      endAng = arr[2];
    } else {
      const s = spec.s == null ? 1 : spec.s;
      let target = spec.to;
      if (spec.rel) target = add(root, spec.rel);
      if (spec.tr) target = add(add(root, J.tv, spec.tr[0]), J.nF, spec.tr[1]);
      const b2 = (isArm ? FA + HD : SH) * s;
      const sols = ik2(root, target, A * s, b2);
      j = pick(J, root, sols, isArm, spec.k, side);
      e = add(j, unit(sub(sols[2], j)), B * s);
    }
    const lowAng = angOf(sub(e, j));
    const L = { root, j, e, isArm, side };
    if (isArm) {
      const ha = endAng != null ? endAng : lowAng + (p.hr || 0) * J.fd;
      L.handAng = ha;
      L.grip = add(e, dir(ha), HD);
      L.tip = add(e, dir(ha), 5.5);
    }
    return L;
  }

  function foot(J, L, ft, frr) {
    const shin = angOf(sub(L.e, L.j));
    if (J.view === 'side') {
      const a = ft != null ? ft : shin - 90 * J.fd + (frr || 0) * J.fd;
      const u = dir(a), v = dir(a + 90 * J.fd);
      L.footAng = a;
      L.heel = add(add(L.e, u, -3.2), v, 4.2);
      L.toe = add(add(L.e, u, 13.5), v, 4.2);
      L.ball = add(add(L.e, u, 10), v, 4.2);
    } else {
      const d = unit(sub(L.e, L.j));
      const lat = [J.perp[0] * L.side, J.perp[1] * L.side];
      L.heel = add(L.e, d, 2);
      L.toe = add(add(L.e, d, 5.5), lat, 3 + (frr || 0) * 0.04);
    }
  }

  function segN(J, a, b, kind, side) {
    const u = unit(sub(b, a));
    if (J.view === 'side') {
      if (kind === 'torso' || kind === 'neck') return [-u[1] * J.fd, u[0] * J.fd];
      return [u[1] * J.fd, -u[0] * J.fd];
    }
    if (kind === 'torso' || kind === 'neck') return [-u[1], u[0]];
    let n = [u[1], -u[0]];
    if (dot(n, J.perp) * side < 0) n = [-n[0], -n[1]];
    return n;
  }

  function seg(J, kind, a, b, side) {
    const n = segN(J, a, b, kind, side || 1);
    let rf, rb;
    if (J.view === 'side') {
      if (kind === 'torso') { rf = SIDE.torsoF; rb = SIDE.torsoB; }
      else if (kind === 'neck') { rf = () => 4.3; rb = () => 4; }
      else { rf = SIDE[kind][0]; rb = SIDE[kind][1]; }
    } else {
      if (kind === 'neck') { rf = rb = () => 4.6; }
      else { rf = rb = FRONT[kind]; }
    }
    return { a, b, n, rf, rb, kind };
  }

  const P = (S, s) => add(S.a, sub(S.b, S.a), s);
  const off = (S, s, o) => { const sc = clamp(s, 0, 1); return add(P(S, s), S.n, o >= 0 ? o * S.rf(sc) : o * S.rb(sc)); };

  function outline(S, s0, s1, caps) {
    const N = 14, pts = [];
    for (let i = 0; i <= N; i++) pts.push(off(S, mix(s0, s1, i / N), 1));
    if (caps) arc(pts, S, s1, 1);
    for (let i = N; i >= 0; i--) pts.push(off(S, mix(s0, s1, i / N), -1));
    if (caps) arc(pts, S, s0, -1);
    return pts;
  }

  function arc(pts, S, s, way) {
    const sc = clamp(s, 0, 1);
    const rf = S.rf(sc), rb = S.rb(sc);
    const c = add(P(S, s), S.n, (rf - rb) / 2), r = (rf + rb) / 2;
    const u = unit(sub(S.b, S.a));
    const fwd = way > 0 ? u : [-u[0], -u[1]];
    const n0 = way > 0 ? S.n : [-S.n[0], -S.n[1]];
    for (let i = 1; i < 8; i++) {
      const th = (i / 8) * Math.PI;
      pts.push([c[0] + r * (n0[0] * Math.cos(th) + fwd[0] * Math.sin(th)), c[1] + r * (n0[1] * Math.cos(th) + fwd[1] * Math.sin(th))]);
    }
  }

  function lens(S, t0, t1, o1, o2) {
    const N = 12, hi = [], lo = [];
    const c = (o1 + o2) / 2;
    for (let i = 0; i <= N; i++) {
      const k = i / N, s = mix(t0, t1, k), e = Math.pow(Math.sin(Math.PI * k), 0.55);
      hi.push(off(S, s, c + (o2 - c) * e));
      lo.push(off(S, s, c - (c - o1) * e));
    }
    return hi.concat(lo.reverse());
  }

  const poly = (pts, cls) => `<path d="M${pts.map(p => f(p[0]) + ' ' + f(p[1])).join('L')}Z" class="${cls}"/>`;
  const circ = (c, r, cls) => `<circle cx="${f(c[0])}" cy="${f(c[1])}" r="${f(r)}" class="${cls}"/>`;
  const line = (a, b, w, cls) => `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" style="stroke-width:${w}" class="${cls}"/>`;
  const rect = (x, y, w, h, rx, cls) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${rx}" class="${cls}"/>`;
  const capsule = (a, b, r, cls) => line(a, b, r * 2, cls + ' cap');

  function regions(J, muscle) {
    const list = Array.isArray(muscle) ? muscle : [muscle];
    let out = [];
    for (const k of list) {
      const R0 = REG[k] || {};
      out = out.concat(R0[J.view] || (J.view === 'back' ? R0.front : null) || []);
    }
    return out;
  }

  function gluteShape(J) {
    const T = seg(J, 'torso', J.hip, J.top), L = J.leg, S = seg(J, 'th', L.root, L.j, L.side);
    const uT = unit(sub(T.b, T.a)), uS = unit(sub(S.b, S.a)), H = J.hip;
    const flex = clamp((dot(uT, uS) + 1) / 1.6, 0, 1);
    const A = off(T, mix(0.2, 0.26, flex), -1), B = off(S, mix(0.32, 0.4, flex), -1);
    let d = add([-T.n[0], -T.n[1]], [-S.n[0], -S.n[1]]);
    d = len(d) > 0.01 ? unit(d) : [-T.n[0], -T.n[1]];
    const Q = add(H, d, mix(9.8, 10.2, flex));
    let tq = [-d[1], d[0]];
    if (dot(tq, sub(B, A)) < 0) tq = [-tq[0], -tq[1]];
    const herm = (p0, m0, p1, m1, t) => { const t2 = t * t, t3 = t2 * t; const h1 = 2 * t3 - 3 * t2 + 1, h2 = t3 - 2 * t2 + t, h3 = -2 * t3 + 3 * t2, h4 = t3 - t2; return [h1 * p0[0] + h2 * m0[0] + h3 * p1[0] + h4 * m1[0], h1 * p0[1] + h2 * m0[1] + h3 * p1[1] + h4 * m1[1]]; };
    const k1 = len(sub(Q, A)) * 0.95, k2 = len(sub(B, Q)) * 0.95;
    const mA = [-uT[0] * k1 * 0.75, -uT[1] * k1 * 0.75], mQ1 = [tq[0] * k1 * 1.25, tq[1] * k1 * 1.25], mQ2 = [tq[0] * k2 * 1.25, tq[1] * k2 * 1.25], mB = [uS[0] * k2 * 0.6, uS[1] * k2 * 0.6];
    const bez = t => t < 0.5 ? herm(A, mA, Q, mQ1, t * 2) : herm(Q, mQ2, B, mB, t * 2 - 1);
    const pts = [];
    for (let i = 0; i <= 24; i++) pts.push(bez(i / 24));
    return { pts, H, T, flex, bez };
  }

  function drawGlute(J, regs) {
    const g = gluteShape(J);
    let s = poly(outline(g.T, -0.04, 0.4, true), 'mo-body-f');
    s += poly(g.pts.concat([g.H]), 'mo-body-f');
    s += `<path d="M${g.pts.map(p => f(p[0]) + ' ' + f(p[1])).join('L')}" class="mo-edge"/>`;
    const fold = 1 - g.flex;
    if (fold > 0.3) {
      const a = g.bez(0.8), b = mix2(a, g.H, 0.45), c = mix2(g.bez(0.9), g.H, 0.22);
      s += `<path d="M${f(a[0])} ${f(a[1])}Q${f(c[0])} ${f(c[1])} ${f(b[0])} ${f(b[1])}" class="mo-fold" style="opacity:${f(Math.min(1, (fold - 0.3) * 2.5))}"/>`;
    }
    for (const r of regs) if (r[0] === 'torso') s += poly(lens(g.T, r[1], r[2], r[3], r[4]), 'mo-hl');
    if (regs.some(r => r[0] === 'glute')) {
      const hi = [], lo = [];
      for (let i = 0; i <= 18; i++) {
        const k = i / 18, t = 0.05 + 0.9 * k, p = g.bez(t), e = Math.pow(Math.sin(Math.PI * k), 0.55);
        hi.push(mix2(p, g.H, 0.1 * e));
        lo.push(mix2(p, g.H, 0.6 * e));
      }
      s += poly(hi.concat(lo.reverse()), 'mo-hl');
    }
    return s;
  }

  function drawLimb(J, L, far, regs, split) {
    const cls = far ? 'mo-far' : 'mo-body';
    const hc = far ? 'mo-hl far' : 'mo-hl';
    let s = '';
    const k1 = L.isArm ? 'ua' : 'th', k2 = L.isArm ? 'fa' : 'sh';
    const S1 = seg(J, k1, L.root, L.j, L.side), S2 = seg(J, k2, L.j, L.e, L.side);
    if (L.isArm) s += circ(L.root, J.view === 'side' ? 5.6 : 6.2, cls);
    s += poly(outline(S2, 0, 1, true), cls);
    if (L.isArm) s += capsule(L.e, L.tip, 3.1, cls);
    else s += capsule(L.heel, L.toe, 3.5, cls) + circ(L.e, 3.6, cls);
    s += poly(outline(S1, 0, 1, true), cls);
    if (split) { s += drawGlute(J, regs); }
    for (const r of regs) {
      if (r[0] === k1) s += poly(lens(S1, r[1], r[2], r[3], r[4]), hc);
      if (r[0] === k2) s += poly(lens(S2, r[1], r[2], r[3], r[4]), hc);
    }
    return s;
  }

  function drawCore(J, regs) {
    let s = '';
    const T = seg(J, 'torso', J.hip, J.top);
    const Nk = seg(J, 'neck', add(J.top, J.tv, -3), J.neckTop);
    s += poly(outline(Nk, 0, 1, true), 'mo-body');
    s += poly(outline(T, J.view === 'side' ? -0.04 : -0.12, J.view === 'side' ? 1.08 : 1.07, true), 'mo-body');
    if (J.view === 'back') s += line(P(T, 0.08), P(T, 0.98), 1.2, 'mo-spine');
    for (const r of regs) {
      if (r[0] === 'torso') s += poly(lens(T, r[1], r[2], r[3], r[4]), 'mo-hl');
      if (r[0] === 'neck') s += poly(lens(Nk, r[1], r[2], r[3], r[4]), 'mo-hl');
    }
    s += circ(J.head, HR, 'mo-body');
    if (J.view === 'side') {
      s += poly(hair(J), 'mo-hair');
      s += circ(add(add(J.head, dir(J.n + 90 * J.fd), 8), dir(J.n), -1.8), 2.3, 'mo-skin');
    } else if (J.view === 'back') {
      s += circ(add(J.head, dir(J.n), 0.6), HR - 0.6, 'mo-hair');
    } else {
      s += poly(hairFront(J), 'mo-hair');
    }
    return s;
  }

  function hair(J) {
    const pts = [];
    for (let i = 0; i <= 14; i++) pts.push(add(J.head, dir(J.n + (35 - (i / 14) * 175) * J.fd), HR + 0.5));
    for (let i = 14; i >= 0; i--) pts.push(add(J.head, dir(J.n + (35 - (i / 14) * 175) * J.fd), HR + 0.5 - 4.2 * Math.pow(Math.sin((i / 14) * Math.PI), 0.7)));
    return pts;
  }

  function hairFront(J) {
    const pts = [];
    for (let i = 0; i <= 12; i++) pts.push(add(J.head, dir(J.n - 80 + (i / 12) * 160), HR + 0.4));
    for (let i = 12; i >= 0; i--) pts.push(add(J.head, dir(J.n - 80 + (i / 12) * 160), HR - 3.2 + 1.4 * Math.sin((i / 12) * Math.PI)));
    return pts;
  }

  function body(J, muscle) {
    const regs = regions(J, muscle);
    if (J.view === 'side') {
      return drawLimb(J, J.arm2, true, regs) + drawLimb(J, J.leg2, true, regs) + drawCore(J, regs) + drawLimb(J, J.leg, false, regs, true) + drawLimb(J, J.arm, false, regs);
    }
    const legs = drawLimb(J, J.leg2, false, regs) + drawLimb(J, J.leg, false, regs), core = drawCore(J, regs);
    return (J.lt ? core + legs : legs + core) + drawLimb(J, J.arm2, false, regs) + drawLimb(J, J.arm, false, regs);
  }

  const E = {
    plate: c => circ(c, 17, 'mo-iron') + circ(c, 11.5, 'mo-ring') + circ(c, 3.4, 'mo-metal'),
    smallPlate: (c, r) => circ(c, r, 'mo-iron') + circ(c, r * 0.62, 'mo-ring') + circ(c, 2.4, 'mo-metal'),
    hex: c => { const pts = []; for (let i = 0; i < 6; i++) pts.push(add(c, dir(30 + i * 60), 7.2)); return poly(pts, 'mo-iron') + circ(c, 2, 'mo-metal'); },
    dbLong: (c, a, size = 1) => {
      const u = dir(a), v = [-u[1], u[0]];
      const head = k => { const m = add(c, u, k * 10 * size); return poly([add(add(m, u, -3.2 * size), v, -6.5 * size), add(add(m, u, 3.2 * size), v, -6.5 * size), add(add(m, u, 3.2 * size), v, 6.5 * size), add(add(m, u, -3.2 * size), v, 6.5 * size)], 'mo-iron mo-round'); };
      return line(add(c, u, -8 * size), add(c, u, 8 * size), 2.8, 'mo-metal-s') + head(-1) + head(1);
    },
    barFront: (cx, y, half, ang = 0) => {
      const u = dir(90 + ang), v = [-u[1], u[0]], c = [cx, y];
      const at = k => add(c, u, k);
      const pl = (k, w, h) => { const m = at(k); return poly([add(add(m, u, -w / 2), v, -h / 2), add(add(m, u, w / 2), v, -h / 2), add(add(m, u, w / 2), v, h / 2), add(add(m, u, -w / 2), v, h / 2)], 'mo-iron mo-round'); };
      return line(at(-half - 12), at(half + 12), 2.8, 'mo-metal-s') + pl(-half - 3, 7, 36) + pl(half + 3, 7, 36) + pl(-half + 3.5, 4, 24) + pl(half - 3.5, 4, 24);
    },
    bench: (x1, x2, top, legs = true) => {
      let s = '';
      if (legs) s += line([x1 + 12, top + 6], [x1 + 12, G], 4, 'mo-frame-s') + line([x2 - 12, top + 6], [x2 - 12, G], 4, 'mo-frame-s') + line([x1 + 4, G - 1.5], [x1 + 20, G - 1.5], 3, 'mo-frame-s') + line([x2 - 20, G - 1.5], [x2 - 4, G - 1.5], 3, 'mo-frame-s');
      return s + rect(x1, top, x2 - x1, 8, 4, 'mo-pad');
    },
    padLine: (a, b, cls = 'mo-pad') => line(a, b, 8, cls + '-s cap'),
    box: (x1, x2, top) => rect(x1, top, x2 - x1, G - top, 4, 'mo-frame') + line([x1 + 5, top + 5], [x2 - 5, top + 5], 1.4, 'mo-ring'),
    pulley: c => circ(c, 4.6, 'mo-frame-d') + circ(c, 1.6, 'mo-metal'),
    cable: pts => `<polyline points="${pts.map(p => f(p[0]) + ',' + f(p[1])).join(' ')}" class="mo-cable"/>`,
    tower: (x, top, lift = 0) => {
      let s = rect(x - 8, top, 16, G - top, 4, 'mo-frame');
      s += line([x, top + 8], [x, G - 4], 1.4, 'mo-rod');
      const base = G - 6;
      for (let i = 0; i < 6; i++) {
        const y = base - (i + 1) * 4.6 - (i >= 3 ? lift : 0);
        s += rect(x - 6, y, 12, 4, 1.4, 'mo-iron');
      }
      return s;
    },
    lift: (c, p0, p1, scale = 0.7) => clamp((len(sub(p1, p0)) - c) * scale, 0, 34),
    dHandle: (c, a) => { const u = dir(a); return line(add(c, u, -5), add(c, u, 5), 3, 'mo-metal-s cap'); },
    rope: (c, a) => { const u = dir(a); return line(c, add(c, dir(a - 14), 11), 3.4, 'mo-rope cap') + line(c, add(c, dir(a + 14), 11), 3.4, 'mo-rope cap') + circ(c, 2.4, 'mo-metal'); },
    latBar: (c, half = 20) => line(add(c, [-half, 2.5]), add(c, [half, -2.5]), 3, 'mo-metal-s cap'),
    hangBar: (c, w = 40) => line([c[0] - w, c[1]], [c[0] + w, c[1]], 3.6, 'mo-metal-s cap') + line([c[0] - w + 4, c[1]], [c[0] - w + 4, G], 4, 'mo-frame-s') + line([c[0] + w - 4, c[1]], [c[0] + w - 4, G], 4, 'mo-frame-s') + line([c[0] - w - 6, G - 1.5], [c[0] - w + 14, G - 1.5], 3, 'mo-frame-s') + line([c[0] + w - 14, G - 1.5], [c[0] + w + 6, G - 1.5], 3, 'mo-frame-s'),
    band: (a, b, cls = 'mo-band') => line(a, b, mix(3.4, 1.8, clamp((len(sub(b, a)) - 20) / 80, 0, 1)), cls + ' cap'),
    wall: (x, top = 40) => rect(x - 10, top, 10, G - top, 2, 'mo-wall'),
    roller: c => circ(c, 5, 'mo-pad') + circ(c, 1.6, 'mo-metal'),
    kb: (c, a) => { const u = dir(a), v = [-u[1], u[0]]; const m = add(c, u, 8.5); return `<path d="M${f(c[0] + v[0] * 4.2)} ${f(c[1] + v[1] * 4.2)}Q${f(c[0] - u[0] * 3)} ${f(c[1] - u[1] * 3)} ${f(c[0] - v[0] * 4.2)} ${f(c[1] - v[1] * 4.2)}" class="mo-metal-s" style="stroke-width:2.4"/>` + circ(m, 7.2, 'mo-iron'); }
  };

  const gripA = J => J.arm.grip;
  const gripB = J => J.arm2.grip;
  const ST = 123;
  const stand = (x, o) => Object.assign({ hip: [x, ST], t: 0, leg: { to: [x + 2, 192] } }, o);
  const walkKeys = (o, arms) => {
    const A1 = arms ? arms[0] : [196, 188], A2 = arms ? arms[1] : [166, 148], A0 = arms ? arms[2] : [180, 172];
    return [
      Object.assign({ hip: [0, 125.4], t: 2, leg: [160, 176], leg2: [200, 214], fr2: 40, arm: A1, arm2: A2 }, o),
      Object.assign({ hip: [0, 123.2], t: 2, leg: [182, 179], leg2: [168, 214], fr2: 10, arm: A0, arm2: A0 }, o),
      Object.assign({ hip: [0, 125.4], t: 2, leg2: [160, 176], leg: [200, 214], fr: 40, fr2: 0, arm2: A1, arm: A2 }, o),
      Object.assign({ hip: [0, 123.2], t: 2, leg2: [182, 179], leg: [168, 214], fr: 10, fr2: 0, arm2: A0, arm: A0 }, o)
    ];
  };
  const hang = { at: { hand: [6, 22] } };

  const EX = {
    squat: {
      eq: 'barbell', trace: 'hip',
      keys: [
        { hip: [0, 123], t: 3, leg: { to: [4, 192] }, arm: { r: [212, 18] } },
        { hip: [-25, 160], t: 44, leg: { to: [4, 192] }, arm: { r: [212, 18] } }
      ],
      front: J => E.plate(add(gripA(J), J.nF, -2))
    },
    lunge: {
      eq: 'dumbbell', trace: 'hip',
      keys: [
        { hip: [0, 125], t: 0, leg: { to: [24, 192] }, leg2: { to: [-28, 187] }, ft2: 128, arm: [180, 180, 180] },
        { hip: [-4, 158], t: 2, leg: { to: [24, 192] }, leg2: { to: [-30, 184] }, ft2: 150, arm: [180, 180, 180] }
      ],
      back: J => E.dbLong(gripB(J), 90, 0.9),
      front: J => E.dbLong(gripA(J), 90, 0.9)
    },
    leg_extension: {
      eq: 'machine', trace: 'ankle',
      keys: [
        { hip: [0, 150], t: -10, leg: [92, 182], arm: { to: [6, 160] } },
        { hip: [0, 150], t: -10, leg: [92, 96], arm: { to: [6, 160] } }
      ],
      back: (J, c) => {
        const knee = J.leg.j, sh = J.leg.e;
        const ang = angOf(sub(sh, knee));
        const lift = clamp((((182 - ang) % 360) + 360) % 360 * 0.3, 0, 30);
        return E.tower(-46, 92, lift) + E.padLine(add(J.hip, [-12, -6]), add(J.hip, [-20, -46])) + line([-14, 120], [-20, 158], 4, 'mo-frame-s') + E.bench(-16, 30, 157, false) + line([4, 165], [4, G], 4, 'mo-frame-s') + line([-14, G - 1.5], [40, G - 1.5], 4, 'mo-frame-s') + line(knee, add(knee, [0, 8]), 5, 'mo-frame-s') + circ(knee, 3.2, 'mo-frame-d');
      },
      front: J => { const knee = J.leg.j, u = unit(sub(J.leg.e, knee)), n = [u[1], -u[0]]; const rc = add(add(J.leg.e, u, -3), n, 7.5); return line(knee, add(rc, u, 0), 3.4, 'mo-metal-s') + E.roller(rc) + circ(knee, 2.2, 'mo-metal'); }
    },
    rdl: {
      eq: 'barbell', trace: 'grip',
      keys: [
        { hip: [0, 123], t: 2, leg: { to: [5, 192] }, arm: [180, 180] },
        { hip: [-22, 131], t: 60, leg: { to: [5, 192] }, arm: [180, 180] }
      ],
      front: J => E.plate(gripA(J))
    },
    deadlift: {
      eq: 'barbell', trace: 'grip',
      keys: [
        { hip: [-27, 153], t: 58, n: 70, leg: { to: [5, 192] }, arm: { to: [9, 183] } },
        { hip: [0, 123], t: 0, leg: { to: [5, 192] }, arm: { to: [3, 129] } }
      ],
      front: J => E.plate(gripA(J))
    },
    hip_thrust: {
      eq: 'barbell', trace: 'hip',
      keys: [
        { at: { sh: [-40, 158] }, t: -60, n: -40, leg: { to: [34, 192] }, arm: { tr: [-40, 18] } },
        { at: { sh: [-40, 158] }, t: -94, n: -60, leg: { to: [34, 192] }, arm: { tr: [-40, 18] } }
      ],
      back: () => E.box(-80, -38, 166),
      front: J => E.plate(add(J.hip, J.nF, 11))
    },
    leg_curl: {
      eq: 'machine', trace: 'ankle',
      keys: [
        { hip: [16, 151], t: -90, n: -100, fd: -1, leg: [90, 90], arm: { to: [-44, 170] } },
        { hip: [16, 151], t: -90, n: -100, fd: -1, leg: [90, -20], arm: { to: [-44, 170] } }
      ],
      back: J => E.bench(-70, 50, 158) + line([-44, 166], [-44, 176], 3, 'mo-metal-s') + line(J.leg.j, add(J.leg.j, [0, 16]), 5, 'mo-frame-s') + circ(J.leg.j, 3.2, 'mo-frame-d'),
      front: J => { const knee = J.leg.j, u = unit(sub(J.leg.e, knee)); const rc = add(add(J.leg.e, u, -3), [u[1] * J.fd, -u[0] * J.fd], -7); return line(knee, rc, 3.4, 'mo-metal-s') + E.roller(rc); }
    },
    nordic_curl: {
      eq: 'bodyweight', trace: 'top',
      keys: [
        { at: { knee: [0, 189] }, t: 0, leg: [180, -90], fr: 40, arm: { r: [166, 150] } },
        { at: { knee: [0, 189] }, t: 58, leg: [238, -90], fr: 40, arm: { r: [150, 120] } }
      ],
      back: () => rect(-46, 192, 64, 8, 4, 'mo-pad') + line([-40, 172], [-40, G], 4, 'mo-frame-s'),
      front: J => E.roller(add(J.leg.e, [0, -7]))
    },
    calf_raise: {
      eq: 'dumbbell', trace: 'top',
      keys: [
        { at: { ankle: [0, 180] }, leg: [180, 180], ft: 70, arm: [180, 180, 180] },
        { at: { ankle: [6.6, 168.4] }, leg: [180, 180], ft: 128, arm: [180, 180, 180] }
      ],
      back: () => E.box(0, 46, 184),
      front: J => E.dbLong(gripA(J), 90, 0.9)
    },
    seated_calf_raise: {
      eq: 'dumbbell', trace: 'knee',
      keys: [
        { hip: [0, 158], t: 6, leg: { to: [35, 188] }, ft: 70, arm: { to: [32, 145] } },
        { hip: [0, 158], t: 6, leg: { to: [41.5, 176.5] }, ft: 128, arm: { to: [35, 137] } }
      ],
      back: () => E.box(-26, 12, 166) + rect(42, 190, 22, 10, 3, 'mo-frame'),
      front: J => E.hex(add(J.leg.j, [-2, -11]))
    },
    jump_rope: {
      eq: 'rope', dur: 760, cycle: true,
      keys: [
        { hip: [0, 125], t: 2, leg: { to: [3, 189.5] }, fr: 32, arm: [176, 128, 110] },
        { hip: [0, 112], t: 2, leg: [181, 179], fr: 42, arm: [176, 124, 106] },
        { hip: [0, 125], t: 2, leg: { to: [3, 189.5] }, fr: 32, arm: [176, 128, 110] }
      ],
      front: (J, c) => {
        const h = gripA(J);
        const th = c.phase * Math.PI * 2;
        const ry = Math.cos(th) > 0 ? h[1] - 48 + 0 : G + 4 - h[1];
        const far = [h[0] + Math.sin(th) * 34, h[1] - Math.cos(th) * (Math.cos(th) > 0 ? h[1] - 44 : G + 3 - h[1])];
        const mid = lerp(h, far, 0.5), u = unit(sub(far, h)), n = [-u[1], u[0]];
        const c1 = add(mid, n, 9), c2 = add(mid, n, -9);
        return `<path d="M${f(h[0])} ${f(h[1])}Q${f(c1[0])} ${f(c1[1])} ${f(far[0])} ${f(far[1])}Q${f(c2[0])} ${f(c2[1])} ${f(h[0])} ${f(h[1])}" class="mo-jrope"/>` + line(add(h, dir(J.arm.handAng), -2), add(h, dir(J.arm.handAng), 6), 3.6, 'mo-metal-s cap');
      }
    },
    tibialis_raise: {
      eq: 'bodyweight', trace: null,
      keys: [
        { hip: [-12, 130], t: -8, leg: { to: [22, 192] }, fr: 0, arm: [184, 182] },
        { hip: [-12, 130], t: -8, leg: { to: [22, 192] }, fr: -38, arm: [184, 182] }
      ],
      back: () => E.wall(-26, 50)
    },
    heel_walk: {
      eq: 'bodyweight', dur: 2200, cycle: true,
      keys: walkKeys({ fr: -34, fr2: -34 }).map(k => Object.assign(k, { fr: -34, fr2: -34 }))
    },
    bench_press: {
      still: 0, eq: 'barbell', trace: 'grip',
      keys: [
        { hip: [30, 150], t: -90, n: -96, leg: { to: [62, 192] }, arm: { to: [-6, 99] } },
        { hip: [30, 150], t: -90, n: -96, leg: { to: [62, 192] }, arm: { to: [-1, 135] } }
      ],
      back: () => E.bench(-44, 46, 159),
      front: J => E.plate(gripA(J))
    },
    incline_press: {
      still: 0, eq: 'barbell', trace: 'grip',
      keys: [
        { hip: [18, 160], t: -52, n: -40, leg: { to: [54, 192] }, arm: { to: [-12, 86] } },
        { hip: [18, 160], t: -52, n: -40, leg: { to: [54, 192] }, arm: { to: [-3, 126] } }
      ],
      back: J => { const u = dir(-52), n = [-u[1], u[0]]; const a = add(add(J.hip, n, -11), u, -4), b = add(a, u, 58); return E.bench(2, 46, 168, false) + E.padLine(a, b) + line([24, 176], [24, G], 4, 'mo-frame-s') + line(add(a, u, 18), [6, G], 4, 'mo-frame-s') + line([-4, G - 1.5], [40, G - 1.5], 4, 'mo-frame-s'); },
      front: J => E.plate(gripA(J))
    },
    push_up: {
      eq: 'bodyweight', trace: 'top',
      keys: [
        { at: { ankle: [-52, 190] }, t: 64, leg: [244, 244], fr: 50, arm: { to: [50, 196] }, n: 76 },
        { at: { ankle: [-52, 190] }, t: 83, leg: [263, 263], fr: 50, arm: { to: [50, 196] }, n: 92 }
      ]
    },
    push_up_plus: {
      eq: 'bodyweight', trace: null,
      keys: [
        { at: { ankle: [-52, 190] }, t: 64, leg: [244, 244], fr: 50, arm: { to: [50, 196] }, n: 76, ss: [0, 3] },
        { at: { ankle: [-52, 190] }, t: 61, leg: [241, 241], fr: 50, arm: { to: [50, 196] }, n: 72, ss: [0, -5] }
      ]
    },
    dips: {
      eq: 'bodyweight', trace: 'top',
      keys: [
        { at: { hand: [12, 120] }, t: 8, arm: [182, 180], leg: [172, 262], fr: 30 },
        { at: { hand: [12, 120] }, t: 26, arm: [246, 172], leg: [166, 258], fr: 30 }
      ],
      back: () => line([-28, 120], [44, 120], 4.4, 'mo-metal-s cap') + line([-20, 120], [-20, G], 4.4, 'mo-frame-s') + line([36, 120], [36, G], 4.4, 'mo-frame-s') + line([-30, G - 1.5], [-10, G - 1.5], 3, 'mo-frame-s') + line([26, G - 1.5], [46, G - 1.5], 3, 'mo-frame-s')
    },
    overhead_press: {
      eq: 'barbell', trace: 'grip',
      keys: [
        stand(0, { arm: { rel: [10, -4] }, n: 0 }),
        stand(0, { arm: { rel: [0, -50] }, n: 4 })
      ],
      front: J => E.plate(gripA(J))
    },
    db_press: {
      eq: 'dumbbell', view: 'front', trace: 'grip',
      keys: [
        stand(0, { leg: { to: [12, 192] }, arm: { rel: [10, -6] } }),
        stand(0, { leg: { to: [12, 192] }, arm: { rel: [-4, -50] } })
      ],
      front: J => E.dbLong(gripA(J), 90) + E.dbLong(gripB(J), 90)
    },
    front_raise: {
      eq: 'dumbbell', trace: 'grip',
      keys: [
        stand(0, { arm: [176, 176, 176] }),
        stand(0, { arm: [84, 84, 84] })
      ],
      front: J => E.hex(gripA(J))
    },
    lateral_raise: {
      eq: 'dumbbell', view: 'front', trace: 'grip',
      keys: [
        stand(0, { leg: { to: [11, 192] }, arm: [168, 172] }),
        stand(0, { leg: { to: [11, 192] }, arm: [96, 102] })
      ],
      front: J => E.dbLong(gripA(J), 0, 0.9) + E.dbLong(gripB(J), 0, 0.9)
    },
    upright_row: {
      eq: 'barbell', view: 'front', trace: 'grip',
      keys: [
        stand(0, { leg: { to: [12, 192] }, arm: { rel: [-7, 49] } }),
        stand(0, { leg: { to: [12, 192] }, arm: { rel: [-8, 2] } })
      ],
      front: J => E.barFront(0, gripA(J)[1], 46)
    },
    shrug: {
      eq: 'dumbbell', view: 'back', trace: null,
      keys: [
        stand(0, { leg: { to: [12, 192] }, arm: [176, 178], ss: [-1, 0] }),
        stand(0, { leg: { to: [12, 192] }, arm: [176, 178], ss: [7, 0] })
      ],
      front: J => E.dbLong(gripA(J), 90, 0.9) + E.dbLong(gripB(J), 90, 0.9)
    },
    sumo_squat: {
      eq: 'dumbbell', view: 'front', trace: 'hip',
      keys: [
        stand(0, { leg: { to: [30, 192] }, fr: 40, arm: { to: [3, 128] } }),
        stand(0, { hip: [0, 152], leg: { to: [30, 192] }, fr: 40, arm: { to: [3, 157] } })
      ],
      front: J => E.dbLong(add(lerp(gripA(J), gripB(J), 0.5), [0, 9]), 0, 1)
    },
    lateral_lunge: {
      eq: 'bodyweight', view: 'front', trace: 'hip',
      keys: [
        stand(0, { leg: { to: [34, 192] }, leg2: { to: [-34, 192] }, fr: 40, arm: { to: [3, 104] }, arm2: { to: [-3, 104] } }),
        stand(0, { hip: [18, 152], leg: { to: [34, 192] }, leg2: { to: [-34, 192] }, fr: 40, arm: { to: [21, 132] }, arm2: { to: [15, 132] } })
      ]
    },
    cable_adduction: {
      eq: 'cable', view: 'front', trace: 'ankle',
      keys: [
        stand(0, { leg: [148, 150], leg2: { to: [-6, 192] }, arm: { to: [10, 118] }, arm2: { to: [-58, 96] } }),
        stand(0, { leg: [194, 196], leg2: { to: [-6, 192] }, arm: { to: [10, 118] }, arm2: { to: [-58, 96] } })
      ],
      back: (J, c) => E.tower(96, 70, E.lift(len(sub(c.J0.leg.e, [88, 190])), [88, 190], J.leg.e, 0.5)) + rect(-66, 70, 6, 130, 3, 'mo-frame'),
      front: J => E.cable([[88, 190], J.leg.e]) + E.pulley([88, 190])
    },
    neck_curl: {
      eq: 'bodyweight', trace: null,
      keys: [
        { hip: [44, 150], t: -90, n: -138, leg: { to: [84, 192] }, arm: { tr: [-40, 12] } },
        { hip: [44, 150], t: -90, n: -36, leg: { to: [84, 192] }, arm: { tr: [-40, 12] } }
      ],
      back: () => E.bench(-2, 70, 159)
    },
    neck_extension: {
      eq: 'bodyweight', trace: null,
      keys: [
        { hip: [44, 151], t: -90, n: -146, fd: -1, leg: [90, 90], arm: [180, 178] },
        { hip: [44, 151], t: -90, n: -58, fd: -1, leg: [90, 90], arm: [180, 178] }
      ],
      back: () => E.bench(-2, 112, 158)
    },
    face_pull: {
      eq: 'cable', trace: 'grip',
      keys: [
        stand(-6, { t: -6, leg: { to: [8, 192] }, leg2: { to: [-20, 192] }, arm: { rel: [47, -4] } }),
        stand(-6, { t: -6, leg: { to: [8, 192] }, leg2: { to: [-20, 192] }, arm: { rel: [8, -18], k: 1 } })
      ],
      back: (J, c) => E.tower(84, 30, E.lift(len(sub(c.J0.arm.grip, [76, 66])), [76, 66], J.arm.grip)),
      front: J => E.cable([[76, 66], J.arm.grip]) + E.pulley([76, 66]) + E.rope(J.arm.grip, 90)
    },
    pull_up: {
      eq: 'bar', trace: 'top',
      keys: [
        Object.assign({ t: -4, arm: [6, 2], leg: [176, 226], fr: 30 }, hang),
        Object.assign({ t: -16, arm: [196, 26], leg: [172, 226], fr: 30, n: -8 }, hang)
      ],
      back: () => E.hangBar([6, 22], 44)
    },
    lat_pulldown: {
      eq: 'cable', trace: 'grip',
      keys: [
        { hip: [0, 156], t: -10, leg: { to: [38, 192] }, arm: { rel: [8, -50] } },
        { hip: [0, 156], t: -20, leg: { to: [38, 192] }, arm: { rel: [16, -4] } }
      ],
      back: (J, c) => E.tower(-50, 6, E.lift(len(sub(c.J0.arm.grip, [10, 14])), [10, 14], J.arm.grip)) + E.cable([[-50, 14], [10, 14]]) + E.pulley([-50, 14]) + E.bench(-22, 22, 163, false) + line([0, 171], [0, G], 4, 'mo-frame-s') + line([-24, G - 1.5], [24, G - 1.5], 4, 'mo-frame-s') + line([36, 140], [-40, 140], 4, 'mo-frame-s') + circ([36, 141], 5, 'mo-pad'),
      front: J => E.cable([[10, 14], J.arm.grip]) + E.pulley([10, 14]) + E.latBar(J.arm.grip)
    },
    barbell_row: {
      eq: 'barbell', trace: 'grip',
      keys: [
        { hip: [-14, 130], t: 70, leg: { to: [6, 192] }, arm: { rel: [0, 50.5] } },
        { hip: [-14, 130], t: 70, leg: { to: [6, 192] }, arm: { rel: [-19, 21] } }
      ],
      front: J => E.plate(gripA(J))
    },
    cable_row: {
      eq: 'cable', trace: 'grip',
      keys: [
        { hip: [0, 166], t: 16, leg: { to: [62, 178] }, arm: { rel: [49, 6] } },
        { hip: [0, 166], t: -6, leg: { to: [62, 178] }, arm: { rel: [12, 30] } }
      ],
      back: (J, c) => E.tower(104, 120, E.lift(len(sub(c.J0.arm.grip, [86, 178])), [86, 178], J.arm.grip)) + rect(-40, 174, 92, 8, 4, 'mo-pad') + line([-30, 182], [-30, G], 4, 'mo-frame-s') + line([40, 182], [40, G], 4, 'mo-frame-s') + line([72, 166], [80, G], 5, 'mo-frame-s') + E.pulley([86, 178]),
      front: J => E.cable([[86, 178], J.arm.grip]) + E.dHandle(J.arm.grip, 0)
    },
    straight_arm_pulldown: {
      eq: 'cable', trace: 'grip',
      keys: [
        stand(-6, { t: 16, leg: { to: [0, 192] }, arm: [58, 58] }),
        stand(-6, { t: 16, leg: { to: [0, 192] }, arm: [168, 168] })
      ],
      back: (J, c) => E.tower(84, 6, E.lift(len(sub(c.J0.arm.grip, [76, 16])), [76, 16], J.arm.grip)),
      front: J => E.cable([[76, 16], J.arm.grip]) + E.pulley([76, 16]) + E.latBar(J.arm.grip, 16)
    },
    pullover: {
      eq: 'dumbbell', trace: 'grip',
      keys: [
        { hip: [34, 150], t: -90, n: -96, leg: { to: [68, 192] }, arm: [-8, -14] },
        { hip: [34, 150], t: -90, n: -96, leg: { to: [68, 192] }, arm: [-98, -104] }
      ],
      back: () => E.bench(-24, 52, 159),
      front: J => E.dbLong(add(J.arm.grip, dir(J.arm.handAng), 5), J.arm.handAng, 0.95)
    },
    cable_punch: {
      eq: 'cable', trace: 'grip',
      keys: [
        stand(0, { t: 4, leg: { to: [20, 192] }, leg2: { to: [-22, 190] }, fr2: 34, arm: { rel: [8, 12] }, arm2: [190, 180], ss: [0, 0] }),
        stand(0, { t: 8, leg: { to: [20, 192] }, leg2: { to: [-22, 190] }, fr2: 34, arm: { rel: [52, 4] }, arm2: [190, 180], ss: [0, 4] })
      ],
      back: (J, c) => E.tower(-70, 40, E.lift(len(sub(c.J0.arm.grip, [-62, 96])), [-62, 96], J.arm.grip)),
      front: J => E.cable([[-62, 96], J.arm.grip]) + E.pulley([-62, 96]) + E.dHandle(J.arm.grip, 0)
    },
    cable_fly: {
      eq: 'cable', trace: 'grip',
      keys: [
        stand(0, { t: 4, leg: { to: [18, 192] }, leg2: { to: [-22, 190] }, fr2: 34, arm: [200, 194] }),
        stand(0, { t: 4, leg: { to: [18, 192] }, leg2: { to: [-22, 190] }, fr2: 34, arm: [58, 46] })
      ],
      back: (J, c) => E.tower(-72, 70, E.lift(len(sub(c.J0.arm.grip, [-64, 188])), [-64, 188], J.arm.grip)),
      front: J => E.cable([[-64, 188], J.arm.grip]) + E.pulley([-64, 188]) + E.dHandle(J.arm.grip, 0)
    },
    band_pull_apart: {
      eq: 'band', view: 'back', trace: null,
      keys: [
        stand(0, { leg: { to: [12, 192] }, arm: [90, 90, 90, -0.24] }),
        stand(0, { leg: { to: [12, 192] }, arm: [92, 92, 92, 1] })
      ],
      front: J => E.band(J.arm.grip, J.arm2.grip)
    },
    curl: {
      eq: 'barbell', trace: 'grip',
      keys: [
        stand(0, { arm: [178, 176] }),
        stand(0, { arm: [170, 22] })
      ],
      front: J => E.plate(gripA(J))
    },
    hammer_curl: {
      eq: 'dumbbell', trace: 'grip',
      keys: [
        stand(0, { arm: [178, 176] }),
        stand(0, { arm: [170, 24] })
      ],
      front: J => E.dbLong(gripA(J), J.arm.handAng - 90, 0.9)
    },
    reverse_curl: {
      eq: 'barbell', trace: 'grip',
      keys: [
        stand(0, { arm: [178, 176], hr: 10 }),
        stand(0, { arm: [172, 34], hr: -24 })
      ],
      front: J => E.plate(gripA(J))
    },
    chin_up: {
      eq: 'bar', trace: 'top',
      keys: [
        Object.assign({ t: -2, arm: [2, 0], leg: [178, 228], fr: 30 }, hang),
        Object.assign({ t: -8, arm: [186, 12], leg: [176, 228], fr: 30 }, hang)
      ],
      back: () => E.hangBar([6, 22], 44)
    },
    wrist_curl: {
      eq: 'dumbbell', trace: null,
      keys: [
        { hip: [0, 158], t: 22, leg: { to: [38, 192] }, arm: { to: [36, 150] }, hr: 72 },
        { hip: [0, 158], t: 22, leg: { to: [38, 192] }, arm: { to: [36, 150] }, hr: -60 }
      ],
      back: () => E.box(-26, 14, 166),
      front: J => E.hex(add(J.arm.e, dir(J.arm.handAng), 5))
    },
    reverse_wrist_curl: {
      eq: 'dumbbell', trace: null,
      keys: [
        { hip: [0, 158], t: 22, leg: { to: [38, 192] }, arm: { to: [36, 150] }, hr: 72 },
        { hip: [0, 158], t: 22, leg: { to: [38, 192] }, arm: { to: [36, 150] }, hr: -44 }
      ],
      back: () => E.box(-26, 14, 166),
      front: J => E.hex(add(J.arm.e, dir(J.arm.handAng), 5))
    },
    farmer_walk: {
      eq: 'dumbbell', dur: 2200, cycle: true,
      keys: walkKeys({}, [[180, 180, 180], [180, 180, 180], [180, 180, 180]]),
      back: J => E.dbLong(gripB(J), 90, 0.9),
      front: J => E.dbLong(gripA(J), 90, 0.9)
    },
    dead_hang: {
      eq: 'bar', dur: 4200, trace: null,
      keys: [
        Object.assign({ t: -2, arm: [4, 2], leg: [180, 222], fr: 30 }, hang),
        Object.assign({ t: 2, arm: [2, 0], leg: [176, 218], fr: 30, ss: [-2, 0] }, hang)
      ],
      back: () => E.hangBar([6, 22], 44)
    },
    pushdown: {
      eq: 'cable', trace: 'grip',
      keys: [
        stand(-4, { t: 8, leg: { to: [0, 192] }, arm: [174, 46] }),
        stand(-4, { t: 8, leg: { to: [0, 192] }, arm: [174, 176] })
      ],
      back: (J, c) => E.tower(56, 6, E.lift(len(sub(c.J0.arm.grip, [30, 16])), [30, 16], J.arm.grip)) + E.cable([[30, 16], [56, 16]]),
      front: J => E.cable([[30, 16], J.arm.grip]) + E.pulley([30, 16]) + E.latBar(J.arm.grip, 12)
    },
    overhead_extension: {
      eq: 'dumbbell', trace: 'grip',
      keys: [
        stand(0, { arm: [-6, -158] }),
        stand(0, { arm: [-4, 2] })
      ],
      front: J => E.dbLong(add(J.arm.grip, dir(J.arm.handAng), 4), J.arm.handAng, 0.95)
    },
    side_plank: {
      eq: 'bodyweight', view: 'front', trace: 'hip',
      keys: [
        { at: { hand: [40, 196] }, t: 66, n: 70, leg: [259, 259], leg2: [259, 259], arm: [180, 90], arm2: { tr: [-38, 0] } },
        { at: { hand: [40, 196] }, t: 75, n: 75, leg: [255, 255], leg2: [255, 255], arm: [180, 90], arm2: { tr: [-38, 0] } }
      ]
    },
    woodchop: {
      eq: 'cable', view: 'front', trace: 'grip',
      keys: [
        stand(0, { t: 8, leg: { to: [26, 192] }, arm: { to: [46, 54] }, arm2: { to: [40, 58] } }),
        stand(0, { t: -12, hip: [-4, 132], leg: { to: [26, 192] }, leg2: { to: [-26, 192] }, arm: { to: [-30, 150] }, arm2: { to: [-36, 146] } })
      ],
      back: (J, c) => E.tower(104, 0, E.lift(len(sub(c.J0.arm.grip, [96, 10])), [96, 10], J.arm.grip)),
      front: J => E.cable([[96, 10], J.arm.grip]) + E.pulley([96, 10]) + E.dHandle(J.arm.grip, 90)
    },
    hanging_knee_raise: {
      eq: 'bar', trace: 'knee',
      keys: [
        Object.assign({ t: -2, arm: [4, 2], leg: [182, 186], fr: 30 }, hang),
        Object.assign({ t: -12, arm: [8, 4], leg: [86, 176], fr: 30 }, hang)
      ],
      back: () => E.hangBar([6, 22], 44)
    },
    hanging_leg_raise: {
      eq: 'bar', trace: 'ankle',
      keys: [
        Object.assign({ t: -2, arm: [4, 2], leg: [182, 182], fr: 30 }, hang),
        Object.assign({ t: -16, arm: [10, 6], leg: [80, 80], fr: 10 }, hang)
      ],
      back: () => E.hangBar([6, 22], 44)
    },
    crunch: {
      eq: 'bodyweight', trace: null,
      keys: [
        { hip: [0, 191], t: -90, n: -100, leg: { to: [42, 192] }, arm: { tr: [-12, 12] } },
        { hip: [0, 191], t: -56, n: -32, leg: { to: [42, 192] }, arm: { tr: [-12, 12] } }
      ]
    },
    ab_wheel: {
      eq: 'wheel', trace: 'grip',
      keys: [
        { at: { knee: [0, 189] }, t: 66, leg: [178, -90], fr: 40, arm: { to: [41, 191] } },
        { at: { knee: [0, 189] }, t: 84, leg: [236, -90], fr: 40, arm: { to: [112, 191] } }
      ],
      back: () => rect(-14, 192, 28, 8, 4, 'mo-pad'),
      front: J => circ(J.arm.grip, 9, 'mo-iron') + circ(J.arm.grip, 5, 'mo-ring') + line(add(J.arm.grip, [-5, 0]), add(J.arm.grip, [5, 0]), 3, 'mo-metal-s cap')
    },
    plank: {
      eq: 'bodyweight', dur: 4200, trace: null,
      keys: [
        { at: { ankle: [-50, 190] }, t: 80, leg: [260, 260], fr: 50, arm: [180, 90], n: 90 },
        { at: { ankle: [-50, 190] }, t: 79, leg: [259, 259], fr: 50, arm: [180, 90], n: 88, ss: [1, 0] }
      ]
    },
    db_bench_press: {
      still: 0, eq: 'dumbbell', trace: 'grip',
      keys: [
        { hip: [30, 150], t: -90, n: -96, leg: { to: [62, 192] }, arm: { to: [-6, 99] } },
        { hip: [30, 150], t: -90, n: -96, leg: { to: [62, 192] }, arm: { to: [-2, 128] } }
      ],
      back: () => E.bench(-44, 46, 159),
      front: J => E.smallPlate(gripA(J), 8)
    },
    incline_db_press: {
      still: 0, eq: 'dumbbell', trace: 'grip',
      keys: [
        { hip: [18, 160], t: -52, n: -40, leg: { to: [54, 192] }, arm: { to: [-12, 86] } },
        { hip: [18, 160], t: -52, n: -40, leg: { to: [54, 192] }, arm: { to: [-4, 120] } }
      ],
      back: J => { const u = dir(-52), n = [-u[1], u[0]]; const a = add(add(J.hip, n, -11), u, -4), b = add(a, u, 58); return E.bench(2, 46, 168, false) + E.padLine(a, b) + line([24, 176], [24, G], 4, 'mo-frame-s') + line(add(a, u, 18), [6, G], 4, 'mo-frame-s') + line([-4, G - 1.5], [40, G - 1.5], 4, 'mo-frame-s'); },
      front: J => E.smallPlate(gripA(J), 8)
    },
    decline_press: {
      still: 0, eq: 'barbell', trace: 'grip',
      keys: [
        { hip: [30, 146], t: -112, n: -118, leg: { to: [70, 170] }, arm: { to: [-8, 104] } },
        { hip: [30, 146], t: -112, n: -118, leg: { to: [70, 170] }, arm: { to: [0, 140] } }
      ],
      back: J => { const u = dir(-112), n = [-u[1], u[0]]; const a = add(add(J.hip, n, -11), u, -8), b = add(a, u, 62); return E.padLine(a, b) + line(add(a, u, 10), [22, G], 4, 'mo-frame-s') + line(add(a, u, 46), [-8, G], 4, 'mo-frame-s') + line([-16, G - 1.5], [30, G - 1.5], 4, 'mo-frame-s') + E.roller([66, 176]); },
      front: J => E.plate(gripA(J))
    },
    floor_press: {
      still: 0, eq: 'barbell', trace: 'grip',
      keys: [
        { hip: [30, 186], t: -90, n: -96, leg: { to: [62, 192] }, arm: { to: [-8, 135] } },
        { hip: [30, 186], t: -90, n: -96, leg: { to: [62, 192] }, arm: { to: [-6, 162] } }
      ],
      front: J => E.plate(gripA(J))
    },
    front_squat: {
      eq: 'barbell', trace: 'hip',
      keys: [
        { hip: [0, 123], t: 2, leg: { to: [4, 192] }, arm: { r: [96, 300] } },
        { hip: [-20, 162], t: 26, leg: { to: [4, 192] }, arm: { r: [96, 300] } }
      ],
      front: J => E.smallPlate(add(gripA(J), J.nF, 2), 12)
    },
    goblet_squat: {
      eq: 'dumbbell', trace: 'hip',
      keys: [
        { hip: [0, 123], t: 2, leg: { to: [4, 192] }, arm: { r: [168, 14] } },
        { hip: [-20, 163], t: 28, leg: { to: [4, 192] }, arm: { r: [168, 14] } }
      ],
      front: J => E.dbLong(add(gripA(J), J.nF, 3), J.t, 0.8)
    },
    bodyweight_squat: {
      eq: 'bodyweight', trace: 'hip',
      keys: [
        { hip: [0, 123], t: 2, leg: { to: [4, 192] }, arm: [92, 92] },
        { hip: [-24, 162], t: 40, leg: { to: [4, 192] }, arm: [86, 86] }
      ]
    },
    jump_squat: {
      eq: 'bodyweight', trace: 'hip', dur: 2200,
      keys: [
        { hip: [-22, 160], t: 38, leg: { to: [4, 192] }, arm: [200, 196] },
        { hip: [0, 108], t: 0, leg: { to: [3, 177] }, ft: 150, arm: [10, 6] }
      ]
    },
    wall_sit: {
      eq: 'bodyweight', trace: null, dur: 4200,
      keys: [
        { hip: [-16, 157], t: 0, n: 0, leg: { to: [20, 192] }, arm: { to: [10, 152] } },
        { hip: [-16, 156], t: 0, n: 2, leg: { to: [20, 192] }, arm: { to: [10, 151] }, ss: [1, 0] }
      ],
      back: () => E.wall(-24, 40)
    },
    good_morning: {
      eq: 'barbell', trace: 'top',
      keys: [
        { hip: [0, 123], t: 2, leg: { to: [5, 192] }, arm: { r: [212, 18] } },
        { hip: [-20, 129], t: 72, n: 56, leg: { to: [5, 192] }, arm: { r: [212, 18] } }
      ],
      front: J => E.plate(add(gripA(J), J.nF, -2))
    },
    db_rdl: {
      eq: 'dumbbell', trace: 'grip',
      keys: [
        { hip: [0, 123], t: 2, leg: { to: [5, 192] }, arm: [180, 180] },
        { hip: [-22, 131], t: 62, leg: { to: [5, 192] }, arm: [180, 180] }
      ],
      front: J => E.dbLong(gripA(J), 90, 0.9)
    },
    kettlebell_swing: {
      eq: 'kettlebell', trace: 'grip', dur: 2200,
      keys: [
        { hip: [-20, 133], t: 58, n: 40, leg: { to: [4, 192] }, arm: [200, 204] },
        { hip: [0, 123], t: -2, leg: { to: [4, 192] }, arm: [92, 92] }
      ],
      front: J => E.kb(gripA(J), J.arm.handAng)
    },
    bulgarian_split_squat: {
      eq: 'dumbbell', trace: 'hip',
      keys: [
        { hip: [0, 124], t: 2, leg: { to: [22, 192] }, leg2: { to: [-40, 156] }, ft2: 200, arm: [180, 180, 180] },
        { hip: [-6, 152], t: 8, leg: { to: [22, 192] }, leg2: { to: [-40, 156] }, ft2: 210, arm: [180, 180, 180] }
      ],
      back: J => E.dbLong(gripB(J), 90, 0.9) + E.bench(-74, -36, 156),
      front: J => E.dbLong(gripA(J), 90, 0.9)
    },
    step_up: {
      eq: 'dumbbell', trace: 'hip',
      keys: [
        { hip: [0, 124], t: 6, leg: { to: [22, 160] }, leg2: { to: [-2, 192] }, ft: 90, arm: [180, 180, 180] },
        { hip: [16, 92], t: 2, leg: { to: [22, 160] }, leg2: { to: [8, 150] }, ft: 90, ft2: 150, arm: [180, 180, 180] }
      ],
      back: J => E.dbLong(gripB(J), 90, 0.9) + E.box(8, 56, 162),
      front: J => E.dbLong(gripA(J), 90, 0.9)
    },
    leg_press: {
      eq: 'machine', trace: 'ankle',
      keys: [
        { hip: [-10, 168], t: -54, n: -36, leg: { to: [26, 140] }, ft: 46, arm: { to: [-4, 174] } },
        { hip: [-10, 168], t: -54, n: -36, leg: { to: [46, 112] }, ft: 46, arm: { to: [-4, 174] } }
      ],
      back: J => {
        const u = dir(-54), n = [-u[1], u[0]];
        const a = add(add(J.hip, n, -11), u, -6), b = add(a, u, 54);
        const r = dir(46), q = add(J.leg.e, dir(136), -1.5);
        return line([16, 152], [92, 98], 4, 'mo-frame-s') + E.padLine(a, b) + line(add(J.hip, [0, 10]), [-10, G], 5, 'mo-frame-s') + line([-40, G - 1.5], [20, G - 1.5], 4, 'mo-frame-s') + line(add(q, r, -16), add(q, r, 16), 5, 'mo-frame-d cap');
      }
    },
    glute_bridge: {
      eq: 'bodyweight', trace: 'hip',
      keys: [
        { at: { sh: [-30, 188] }, t: -78, n: -86, leg: { to: [34, 192] }, arm: [96, 96] },
        { at: { sh: [-30, 188] }, t: -110, n: -96, leg: { to: [34, 192] }, arm: [96, 96] }
      ]
    },
    superman: {
      eq: 'bodyweight', trace: null,
      keys: [
        { hip: [10, 186], t: -90, n: -94, fd: -1, leg: [92, 92], arm: [-90, -90] },
        { hip: [10, 187], t: -82, n: -72, fd: -1, leg: [80, 80], arm: [-78, -78] }
      ]
    },
    sit_up: {
      eq: 'bodyweight', trace: 'top',
      keys: [
        { hip: [0, 191], t: -90, n: -100, leg: { to: [42, 192] }, arm: { tr: [-12, 12] } },
        { hip: [0, 189], t: -6, n: 6, leg: { to: [42, 192] }, arm: { tr: [-12, 12] } }
      ]
    },
    lying_leg_raise: {
      eq: 'bodyweight', trace: 'ankle',
      keys: [
        { hip: [10, 188], t: -90, n: -96, leg: [92, 92], fr: 30, arm: [92, 92] },
        { hip: [10, 188], t: -90, n: -96, leg: [8, 8], fr: 30, arm: [92, 92] }
      ]
    },
    preacher_curl: {
      eq: 'ezbar', trace: 'grip',
      keys: [
        { hip: [-6, 150], t: 14, leg: { to: [30, 192] }, arm: [146, 150] },
        { hip: [-6, 150], t: 14, leg: { to: [30, 192] }, arm: [146, 12] }
      ],
      back: J => { const e = J.arm.j, s = J.arm.root, u = unit(sub(e, s)), n = [u[1], -u[0]]; const a = add(add(s, u, 8), n, -9), b = add(add(e, u, 4), n, -9); return line(a, b, 10, 'mo-pad-s cap') + line(add(b, u, -6), [16, G], 4, 'mo-frame-s') + E.bench(-30, 16, 154, false) + line([-6, 160], [-6, G], 4, 'mo-frame-s') + line([-30, G - 1.5], [36, G - 1.5], 4, 'mo-frame-s'); },
      front: J => E.smallPlate(gripA(J), 12)
    },
    skull_crusher: {
      eq: 'ezbar', trace: 'grip',
      keys: [
        { hip: [30, 150], t: -90, n: -96, leg: { to: [62, 192] }, arm: [-10, -10] },
        { hip: [30, 150], t: -90, n: -96, leg: { to: [62, 192] }, arm: [-14, -150] }
      ],
      back: () => E.bench(-44, 46, 159),
      front: J => E.smallPlate(gripA(J), 12)
    },
    kickback: {
      eq: 'dumbbell', trace: 'grip',
      keys: [
        { hip: [-14, 130], t: 72, leg: { to: [6, 192] }, arm: [-96, 178] },
        { hip: [-14, 130], t: 72, leg: { to: [6, 192] }, arm: [-96, -92] }
      ],
      front: J => E.dbLong(gripA(J), J.arm.handAng - 90, 0.85)
    },
    barbell_shrug: {
      eq: 'barbell', view: 'front', trace: null,
      keys: [
        stand(0, { leg: { to: [12, 192] }, arm: { rel: [-3, 49] }, ss: [-1, 0] }),
        stand(0, { leg: { to: [12, 192] }, arm: { rel: [-3, 49] }, ss: [7, 0] })
      ],
      front: J => E.barFront(0, gripA(J)[1], 46)
    }
  };

  function interp(a, b, k) {
    if (typeof a === 'number' && typeof b === 'number') return a + (b - a) * k;
    if (a == null || b == null) return a == null ? b : a;
    if (Array.isArray(a) !== Array.isArray(b)) return k < 0.5 ? a : b;
    if (Array.isArray(a)) return a.map((v, i) => interp(v, b[i], k));
    if (typeof a === 'object') {
      const o = {};
      for (const key in a) o[key] = key in b ? interp(a[key], b[key], k) : a[key];
      for (const key in b) if (!(key in o)) o[key] = b[key];
      return o;
    }
    return k < 0.5 ? a : b;
  }

  const ease = x => 0.5 - 0.5 * Math.cos(Math.PI * clamp(x, 0, 1));
  function progress(phase) {
    if (phase < 0.1) return 0;
    if (phase < 0.45) return ease((phase - 0.1) / 0.35);
    if (phase < 0.57) return 1;
    if (phase < 0.94) return 1 - ease((phase - 0.57) / 0.37);
    return 0;
  }

  function pose(ex, phase) {
    const k = ex.keys;
    if (ex.cycle) {
      const n = k.length - (k[0] === k[k.length - 1] ? 1 : 0);
      const segp = phase * n, i = Math.floor(segp) % n;
      const m = segp - Math.floor(segp);
      return { p: interp(k[i], k[(i + 1) % k.length], ease(m)), m: phase };
    }
    const m = progress(phase);
    return { p: interp(k[0], k[1], m), m };
  }

  const cache = {};
  function normalize(keys) {
    const has = f => keys.some(k => k[f] != null);
    return keys.map(k => {
      const o = Object.assign({}, k);
      if (has('n') && o.n == null) o.n = o.t || 0;
      if (has('ss') && !o.ss) o.ss = [0, 0];
      for (const f of ['hr', 'fr', 'fr2']) if (has(f) && o[f] == null) o[f] = f === 'fr2' && o.fr != null ? o.fr : 0;
      return o;
    });
  }
  function info(key) {
    if (cache[key]) return cache[key];
    const ex = EX[key];
    if (!ex.norm) { ex.keys = normalize(ex.keys); ex.norm = true; }
    const view = ex.view || 'side';
    const J0 = solve(ex.cycle ? ex.keys[0] : ex.keys[0], view);
    let trace = null;
    if (ex.trace && !ex.cycle) {
      const pts = [];
      for (let i = 0; i <= 24; i++) {
        const J = solve(interp(ex.keys[0], ex.keys[1], i / 24), view);
        pts.push(pointOf(J, ex.trace));
      }
      trace = pts;
    }
    return (cache[key] = { ex, view, J0, trace });
  }

  function pointOf(J, which) {
    if (which === 'grip') return J.arm.grip;
    if (which === 'ankle') return J.leg.e;
    if (which === 'knee') return J.leg.j;
    if (which === 'hip') return J.hip;
    if (which === 'top') return J.top;
    return J.hip;
  }

  function render(key, muscle, phase) {
    const I = info(key);
    const { p, m } = pose(I.ex, phase);
    const J = solve(p, I.view);
    const c = { m, phase, J0: I.J0 };
    let s = '';
    if (I.ex.back) s += I.ex.back(J, c);
    if (I.trace) s += `<polyline points="${I.trace.map(q => f(q[0]) + ',' + f(q[1])).join(' ')}" class="mo-trace"/>`;
    s += body(J, muscle);
    if (I.ex.front) s += I.ex.front(J, c);
    return s;
  }

  const boxes = {};
  function setBox(svg, vb) {
    svg.setAttribute('viewBox', vb.map(f).join(' '));
    svg.setAttribute('preserveAspectRatio', 'xMidYMax meet');
    return vb;
  }

  function frame(svg, key) {
    const NS = 'http://www.w3.org/2000/svg';
    if (boxes[key]) return setBox(svg, boxes[key]);
    let box = null;
    const probe = document.createElementNS(NS, 'g');
    svg.appendChild(probe);
    let all = '';
    for (let i = 0; i < 12; i++) all += render(key, null, i / 12);
    probe.innerHTML = all;
    try {
      const b = probe.getBBox();
      if (b.width) box = { x0: b.x, y0: b.y, x1: b.x + b.width, y1: b.y + b.height };
    } catch (e) { }
    svg.removeChild(probe);
    const found = !!box;
    if (!box) box = { x0: -90, y0: 40, x1: 110, y1: G };
    const pad = 10;
    const bottom = EX[key].flat ? box.y1 + pad : G + 8;
    let top = Math.min(box.y0 - pad, bottom - 150);
    const h = bottom - top;
    const w = Math.max(box.x1 - box.x0 + pad * 2, h * 0.9);
    const cx = (box.x0 + box.x1) / 2;
    const vb = [cx - w / 2, top, w, h];
    if (found) boxes[key] = vb;
    return setBox(svg, vb);
  }

  const live = new Set();
  let raf = 0;
  const reduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  function tick(now) {
    raf = 0;
    for (const item of live) {
      if (!item.svg.isConnected) { live.delete(item); continue; }
      const ex = EX[item.key];
      const dur = ex.dur || 3400;
      const phase = reduce && reduce.matches ? 0.5 : ((now + item.offset) % dur) / dur;
      item.g.innerHTML = render(item.key, item.muscle, phase);
    }
    if (live.size && !document.hidden) raf = requestAnimationFrame(tick);
  }
  function start() { if (!raf && live.size) raf = requestAnimationFrame(tick); }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) start(); });

  function stage(svg, key) {
    const NS = 'http://www.w3.org/2000/svg';
    svg.innerHTML = '';
    const vb = frame(svg, key);
    const ground = document.createElementNS(NS, 'g');
    if (!EX[key].flat) ground.innerHTML = `<rect x="${f(vb[0] - 400)}" y="${G}" width="${f(vb[2] + 800)}" height="40" class="mo-floor"/><line x1="${f(vb[0] - 400)}" y1="${G}" x2="${f(vb[0] + vb[2] + 400)}" y2="${G}" class="mo-ground"/>`;
    svg.appendChild(ground);
    const g = document.createElementNS(NS, 'g');
    svg.appendChild(g);
    return g;
  }

  function still(svg, key, muscle) {
    if (!EX[key]) return;
    stop(svg);
    stage(svg, key).innerHTML = render(key, muscle, EX[key].still == null ? 0.5 : EX[key].still);
  }

  function stop(svg) { for (const item of live) if (item.svg === svg) live.delete(item); }

  function mount(svg, key, muscle, offset) {
    if (!EX[key]) return;
    const g = stage(svg, key);
    const item = { svg, g, key, muscle, offset: offset || 0 };
    g.innerHTML = render(key, muscle, 0.5);
    live.add(item);
    start();
  }

  function snapshot(key, muscle, phase) { return render(key, muscle, phase); }

  const kit = { G, dir, add, sub, len, unit, lerp, mix, f, clamp, circ, line, rect, poly, E, gripA, gripB, stand, hang };
  window.Motion = { mount, still, stop, snapshot, kit, define: o => Object.assign(EX, o), equipment: k => EX[k] && EX[k].eq, has: k => !!EX[k] };
})();
