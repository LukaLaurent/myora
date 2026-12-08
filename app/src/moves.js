(function () {
  const { G, dir, add, sub, len, unit, lerp, mix, f, clamp, circ, line, rect, poly, E, gripA, gripB, stand, hang } = window.Motion.kit;

  const base = (x1, x2) => line([x1, G - 1.5], [x2, G - 1.5], 4, 'mo-frame-s');
  const post = (x, y) => line([x, y], [x, G], 4, 'mo-frame-s');
  const seat = J => E.padLine(add(J.hip, [-12, -6]), add(add(J.hip, [-12, -6]), dir(J.t), 46)) + E.bench(-18, 24, J.hip[1] + 8, false) + post(2, J.hip[1] + 16) + base(-24, 26);
  const incline = J => {
    const u = dir(J.t), n = [-u[1], u[0]], a = add(add(J.hip, n, -11), u, -4), b = add(a, u, 58);
    return E.bench(2, 46, 168, false) + E.padLine(a, b) + post(24, 176) + line(add(a, u, 18), [6, G], 4, 'mo-frame-s') + base(-4, 40);
  };
  const proneBench = J => {
    const a = add(J.hip, J.nF, 12), b = add(add(J.top, J.nF, 13), J.tv, -2);
    return line(lerp(a, b, 0.5), [34, G], 4, 'mo-frame-s') + line(a, [0, G], 4, 'mo-frame-s') + base(-8, 44) + E.padLine(a, b);
  };
  const disc = (c, u, w, h) => {
    const v = [-u[1], u[0]];
    return poly([add(add(c, u, -w / 2), v, -h / 2), add(add(c, u, w / 2), v, -h / 2), add(add(c, u, w / 2), v, h / 2), add(add(c, u, -w / 2), v, h / 2)], 'mo-iron mo-round');
  };
  const lifted = (from, J, c) => E.lift(len(sub(c.J0.arm.grip, from)), from, J.arm.grip);
  const both = fn => J => fn(J.arm, 1) + fn(J.arm2, -1);
  const seatF = o => Object.assign({ hip: [0, 143], t: 0, lt: 1, leg: [155, 178, null, 0.5, 1] }, o);
  const chairF = () => rect(-21, 66, 42, 84, 8, 'mo-pad') + rect(-24, 148, 48, 9, 4, 'mo-pad') + post(0, 156) + base(-20, 20);
  const lying = hand => ({ hip: [30, 150], t: -90, n: -96, leg: { to: [62, 192] }, arm: { to: hand } });

  window.Motion.define({
    db_fly: {
      view: 'front', flat: true, still: 0,
      keys: [
        { hip: [0, 140], leg: [162, 180, null, 0.9, 0.5], arm: [98, 84, 84, 1] },
        { hip: [0, 140], leg: [162, 180, null, 0.9, 0.5], arm: [60, 50, 50, -0.18] }
      ],
      back: () => rect(-14, 66, 28, 88, 8, 'mo-pad'),
      front: (J, c) => E.dbLong(gripA(J), 0, 0.85 + 0.2 * c.m) + E.dbLong(gripB(J), 0, 0.85 + 0.2 * c.m)
    },
    incline_db_fly: {
      view: 'front', still: 0,
      keys: [seatF({ sl: 0.9, arm: [84, 70, 70, 1] }), seatF({ sl: 0.9, arm: [50, 40, 40, -0.2] })],
      back: () => rect(-21, 70, 42, 80, 8, 'mo-pad') + rect(-24, 148, 48, 9, 4, 'mo-pad') + post(0, 156) + base(-20, 20),
      front: (J, c) => E.dbLong(gripA(J), 0, 0.85 + 0.15 * c.m) + E.dbLong(gripB(J), 0, 0.85 + 0.15 * c.m)
    },
    cable_crossover: {
      view: 'front', trace: 'grip',
      keys: [
        stand(0, { leg: { to: [12, 192] }, arm: [80, 60] }),
        stand(0, { leg: { to: [12, 192] }, arm: [163, 212] })
      ],
      back: (J, c) => { const l = lifted([84, 22], J, c); return E.tower(92, 12, l) + E.tower(-92, 12, l); },
      front: J => E.cable([[84, 22], gripA(J)]) + E.cable([[-84, 22], gripB(J)]) + E.pulley([84, 22]) + E.pulley([-84, 22]) + E.dHandle(gripA(J), 45) + E.dHandle(gripB(J), -45)
    },
    pec_deck: {
      view: 'front', still: 0.2,
      keys: [seatF({ arm: [94, 2, 2, 1, 1] }), seatF({ arm: [94, 2, 2, -0.28, 1] })],
      back: () => rect(-5, 34, 10, 40, 3, 'mo-frame') + line([-30, 36], [30, 36], 7, 'mo-frame-s') + chairF(),
      front: both((a, s) => line([30 * s, 36], add(a.e, [0, -5]), 4, 'mo-metal-s') + line(add(a.j, [3.5 * s, -2]), add(a.e, [3.5 * s, 3]), 5, 'mo-pad-s cap'))
    },
    chest_press_machine: {
      trace: 'grip',
      keys: [
        { hip: [0, 154], t: -6, leg: { to: [38, 192] }, arm: { rel: [18, 14] } },
        { hip: [0, 154], t: -6, leg: { to: [38, 192] }, arm: { rel: [49, 8] } }
      ],
      back: (J, c) => E.tower(-46, 70, 26 * c.m) + seat(J) + line([-46, 72], [34, 72], 5, 'mo-frame-s'),
      front: J => line([34, 72], gripA(J), 4, 'mo-metal-s') + circ([34, 72], 3.4, 'mo-frame-d') + E.dHandle(gripA(J), 0)
    },
    wide_push_up: {
      trace: 'top',
      keys: [
        { at: { ankle: [-52, 190] }, t: 69, leg: [249, 249], fr: 50, arm: { to: [56, 196], s: 0.84 }, n: 80 },
        { at: { ankle: [-52, 190] }, t: 84, leg: [264, 264], fr: 50, arm: { to: [56, 196], s: 0.7 }, n: 92 }
      ]
    },
    diamond_push_up: {
      trace: 'top',
      keys: [
        { at: { ankle: [-52, 190] }, t: 65, leg: [245, 245], fr: 50, arm: { to: [36, 196] }, n: 76 },
        { at: { ankle: [-52, 190] }, t: 83, leg: [263, 263], fr: 50, arm: { to: [36, 196] }, n: 92 }
      ]
    },
    incline_push_up: {
      trace: 'top',
      keys: [
        { at: { ankle: [-52, 190] }, t: 42, leg: [222, 222], fr: 50, arm: { to: [37, 154] }, n: 54 },
        { at: { ankle: [-52, 190] }, t: 60, leg: [240, 240], fr: 50, arm: { to: [37, 154] }, n: 70 }
      ],
      back: () => E.bench(22, 92, 158)
    },
    decline_push_up: {
      trace: 'top',
      keys: [
        { at: { ankle: [-62, 146] }, t: 89, leg: [269, 269], ft: 190, arm: { to: [52, 196] }, n: 92 },
        { at: { ankle: [-62, 146] }, t: 105, leg: [285, 285], ft: 190, arm: { to: [52, 196] }, n: 104 }
      ],
      back: () => E.bench(-104, -48, 162)
    },
    landmine_press: {
      trace: 'grip',
      keys: [
        stand(0, { t: 4, leg: { to: [14, 192] }, leg2: { to: [-18, 191] }, fr2: 20, arm: { rel: [13, 4] }, arm2: [186, 176] }),
        stand(0, { t: 9, leg: { to: [14, 192] }, leg2: { to: [-18, 191] }, fr2: 20, arm: { rel: [40, -30] }, arm2: [186, 176] })
      ],
      back: () => rect(124, 190, 16, 10, 3, 'mo-frame-d'),
      front: J => { const p = [130, 192], g = gripA(J), u = unit(sub(p, g)); return line(p, add(g, u, -7), 3.4, 'mo-metal-s') + disc(add(g, u, 13), u, 7, 32) + disc(add(g, u, 20), u, 4, 22); }
    },
    svend_press: {
      trace: 'grip',
      keys: [stand(0, { arm: { rel: [15, 14] } }), stand(0, { arm: { rel: [49, 6] } })],
      back: J => E.smallPlate(add(gripA(J), [3, 0]), 12)
    },
    close_grip_bench: {
      still: 0, trace: 'grip',
      keys: [lying([-5, 99]), lying([10, 136])],
      back: () => E.bench(-44, 46, 159),
      front: J => E.plate(gripA(J))
    },
    close_grip_pulldown: {
      trace: 'grip',
      keys: [
        { hip: [0, 156], t: -6, leg: { to: [38, 192] }, arm: { rel: [14, -48] } },
        { hip: [0, 156], t: -18, leg: { to: [38, 192] }, arm: { rel: [18, 8] } }
      ],
      back: (J, c) => E.tower(-50, 6, lifted([16, 14], J, c)) + E.cable([[-50, 14], [16, 14]]) + E.pulley([-50, 14]) + E.bench(-22, 22, 163, false) + post(0, 171) + base(-24, 24) + line([36, 140], [-40, 140], 4, 'mo-frame-s') + circ([36, 141], 5, 'mo-pad'),
      front: J => E.cable([[16, 14], add(gripA(J), [0, -6])]) + E.pulley([16, 14]) + poly([add(gripA(J), [0, -8]), add(gripA(J), [6, 1]), add(gripA(J), [-6, 1])], 'mo-metal')
    },
    db_row: {
      trace: 'grip',
      keys: [
        { hip: [-18, 124], t: 76, n: 64, leg: { to: [-24, 192] }, leg2: [170, 270], arm2: { to: [28, 160] }, arm: { rel: [2, 50] } },
        { hip: [-18, 124], t: 74, n: 64, leg: { to: [-24, 192] }, leg2: [170, 270], arm2: { to: [28, 160] }, arm: { rel: [-19, 21] } }
      ],
      back: () => E.bench(-60, 56, 163),
      front: J => E.dbLong(gripA(J), 90, 0.9)
    },
    t_bar_row: {
      trace: 'grip',
      keys: [
        { hip: [-16, 132], t: 58, n: 46, leg: { to: [2, 192] }, arm: { rel: [10, 49] } },
        { hip: [-16, 132], t: 56, n: 46, leg: { to: [2, 192] }, arm: { rel: [-2, 24] } }
      ],
      back: J => { const p = [-84, 196], g = gripA(J), u = unit(sub(g, p)); return rect(-92, 190, 14, 10, 3, 'mo-frame-d') + line(p, add(g, u, 30), 3.4, 'mo-metal-s'); },
      front: J => { const u = unit(sub(gripA(J), [-84, 196])), g = gripA(J); return line(add(g, u, 4), add(g, u, 30), 3.4, 'mo-metal-s') + disc(add(g, u, 19), u, 7, 34) + disc(add(g, u, 26), u, 4, 24) + E.dHandle(g, 0); }
    },
    chest_supported_row: {
      trace: 'grip',
      keys: [
        { hip: [-8, 148], t: 48, n: 36, leg: { to: [-34, 191] }, fr: 20, arm: { rel: [2, 50] } },
        { hip: [-8, 148], t: 48, n: 36, leg: { to: [-34, 191] }, fr: 20, arm: { rel: [-22, 19] } }
      ],
      back: proneBench,
      front: J => E.dbLong(gripA(J), 90, 0.9)
    },
    machine_row: {
      trace: 'grip',
      keys: [
        { hip: [0, 156], t: 4, leg: { to: [38, 192] }, arm: { rel: [48, 10] } },
        { hip: [0, 156], t: 4, leg: { to: [38, 192] }, arm: { rel: [10, 24] } }
      ],
      back: (J, c) => E.tower(88, 70, 26 * c.m) + E.bench(-22, 20, 164, false) + post(0, 172) + base(-24, 88) + E.padLine(add(J.hip, [16, -20]), add(J.hip, [17, -40])) + line(add(J.hip, [18, -28]), [62, 128], 4, 'mo-frame-s') + post(62, 100),
      front: J => line([60, 180], gripA(J), 4, 'mo-metal-s') + circ([60, 180], 3.4, 'mo-frame-d') + E.dHandle(gripA(J), 0)
    },
    inverted_row: {
      trace: 'top',
      keys: [
        { at: { ankle: [70, 192] }, t: -68, n: -60, leg: [112, 112], arm: { to: [-20, 101] } },
        { at: { ankle: [70, 192] }, t: -53, n: -44, leg: [127, 127], arm: { to: [-20, 101] } }
      ],
      back: () => line([-20, 92], [-20, G], 5, 'mo-frame-s') + base(-34, -6),
      front: () => circ([-20, 101], 3.4, 'mo-metal')
    },
    pendlay_row: {
      trace: 'grip',
      keys: [
        { hip: [-22, 141], t: 78, n: 64, leg: { to: [2, 192] }, arm: { rel: [0, 50.5] } },
        { hip: [-22, 141], t: 78, n: 64, leg: { to: [2, 192] }, arm: { rel: [-17, 20] } }
      ],
      front: J => E.plate(gripA(J))
    },
    reverse_fly: {
      view: 'front', trace: 'grip',
      keys: [
        { hip: [0, 136], t: 0, sl: 0.5, leg: { to: [13, 192] }, arm: [176, 182] },
        { hip: [0, 136], t: 0, sl: 0.5, leg: { to: [13, 192] }, arm: [86, 92] }
      ],
      front: J => E.dbLong(gripA(J), 0, 0.85) + E.dbLong(gripB(J), 0, 0.85)
    },
    reverse_pec_deck: {
      view: 'back',
      keys: [seatF({ lt: 0, arm: [90, 90, 90, -0.22] }), seatF({ lt: 0, arm: [92, 90, 90, 1] })],
      back: J => rect(-5, 34, 10, 40, 3, 'mo-frame') + line([-26, 36], [26, 36], 7, 'mo-frame-s') + rect(-21, 84, 42, 52, 8, 'mo-pad') + line([26, 36], gripA(J), 4, 'mo-metal-s') + line([-26, 36], gripB(J), 4, 'mo-metal-s'),
      front: J => rect(-24, 150, 48, 9, 4, 'mo-pad') + post(0, 159) + base(-20, 20) + E.dHandle(gripA(J), 0) + E.dHandle(gripB(J), 0)
    },
    sumo_deadlift: {
      view: 'front', trace: 'hip',
      keys: [
        { hip: [0, 160], t: 0, sl: 0.72, leg: { to: [32, 192] }, fr: 40, arm: { to: [8, 181] } },
        { hip: [0, 128], t: 0, sl: 1, leg: { to: [32, 192] }, fr: 40, arm: { to: [8, 134] } }
      ],
      front: J => E.barFront(0, gripA(J)[1], 54)
    },
    trap_bar_deadlift: {
      trace: 'grip',
      keys: [
        { hip: [-24, 155], t: 50, n: 44, leg: { to: [4, 192] }, arm: { to: [4, 180] } },
        { hip: [0, 123], t: 0, n: 0, leg: { to: [4, 192] }, arm: { to: [1, 131] } }
      ],
      front: J => line(add(gripA(J), [-27, 0]), add(gripA(J), [27, 0]), 3.4, 'mo-metal-s cap') + E.plate(gripA(J))
    },
    stiff_leg_deadlift: {
      trace: 'grip',
      keys: [
        { hip: [0, 123], t: 2, leg: { to: [4, 192] }, arm: [180, 180] },
        { hip: [-16, 126], t: 84, n: 72, leg: { to: [4, 192] }, arm: [184, 184] }
      ],
      front: J => E.plate(gripA(J))
    },
    rack_pull: {
      trace: 'grip',
      keys: [
        { hip: [-18, 136], t: 44, n: 46, leg: { to: [5, 192] }, arm: { to: [11, 154] } },
        { hip: [0, 123], t: 0, n: 0, leg: { to: [5, 192] }, arm: { to: [3, 129] } }
      ],
      back: () => rect(34, 60, 7, G - 60, 3, 'mo-frame') + line([37, 158], [-6, 158], 4, 'mo-frame-s') + base(8, 48),
      front: J => E.plate(gripA(J))
    },
    single_leg_rdl: {
      trace: 'grip',
      keys: [
        { hip: [0, 124], t: 2, leg: { to: [2, 192] }, leg2: [184, 190], fr2: 20, arm: [180, 180, 180] },
        { hip: [-8, 127], t: 78, n: 66, leg: { to: [2, 192] }, leg2: [262, 264], fr2: 20, arm: [180, 180, 180] }
      ],
      back: J => E.dbLong(gripB(J), 90, 0.9),
      front: J => E.dbLong(gripA(J), 90, 0.9)
    },
    back_extension: {
      trace: 'top',
      keys: [
        { hip: [5, 128], t: 45, leg: [225, 225], arm: { tr: [-14, 11] } },
        { hip: [5, 128], t: 128, n: 134, leg: [225, 225], arm: { tr: [-14, 11] } }
      ],
      back: () => line([7, 146], [18, G], 5, 'mo-frame-s') + line([12, 172], [-40, 190], 4, 'mo-frame-s') + base(-62, 34) + line([-58, 176], [-38, 196], 4, 'mo-frame-s') + line([-2, 154], [12, 140], 10, 'mo-pad-s cap'),
      front: () => E.roller([-40, 164])
    },
    machine_shoulder_press: {
      trace: 'grip',
      keys: [
        { hip: [0, 154], t: -4, leg: { to: [38, 192] }, arm: { rel: [13, -6] } },
        { hip: [0, 154], t: -4, leg: { to: [38, 192] }, arm: { rel: [6, -50] } }
      ],
      back: (J, c) => E.tower(-50, 60, 26 * c.m) + seat(J) + line([-50, 90], gripA(J), 4, 'mo-metal-s') + circ([-50, 90], 3.6, 'mo-frame-d'),
      front: J => E.dHandle(gripA(J), 90)
    },
    kb_press: {
      view: 'front', trace: 'grip',
      keys: [
        stand(0, { leg: { to: [12, 192] }, arm: { rel: [8, -6] }, arm2: [190, 184] }),
        stand(0, { leg: { to: [12, 192] }, arm: { rel: [0, -50] }, arm2: [190, 184] })
      ],
      front: J => E.kb(gripA(J), 128)
    },
    push_press: {
      cycle: true, dur: 3000, still: 0.5,
      keys: [
        stand(0, { arm: { rel: [10, -4] } }),
        stand(0, { hip: [-3, 135], t: 3, arm: { rel: [10, -4] } }),
        stand(0, { arm: { rel: [0, -50] } }),
        stand(0, { arm: { rel: [0, -50] } })
      ],
      front: J => E.plate(gripA(J))
    },
    arnold_press: {
      view: 'front', cycle: true, dur: 4200, still: 0,
      keys: [
        stand(0, { leg: { to: [12, 192] }, arm: { rel: [-5, 6] } }),
        stand(0, { leg: { to: [12, 192] }, arm: { rel: [16, -8] } }),
        stand(0, { leg: { to: [12, 192] }, arm: { rel: [-3, -50] } }),
        stand(0, { leg: { to: [12, 192] }, arm: { rel: [16, -8] } })
      ],
      front: J => E.dbLong(gripA(J), 90, 0.85) + E.dbLong(gripB(J), 90, 0.85)
    },
    pike_push_up: {
      trace: 'top',
      keys: [
        { at: { ankle: [-38, 188] }, t: 130, n: 150, leg: [210, 210], fr: 50, arm: { to: [64, 196] } },
        { at: { ankle: [-38, 188] }, t: 140, n: 124, leg: [224, 224], fr: 50, arm: { to: [64, 196] } }
      ]
    },
    handstand_push_up: {
      trace: 'hip',
      keys: [
        { hip: [0, 103], t: 180, leg: [4, 4], ft: -20, arm: { to: [-4, 196] } },
        { hip: [0, 122], t: 180, leg: [4, 4], ft: -20, arm: { to: [-4, 196] } }
      ],
      back: () => E.wall(22, 16)
    },
    cable_lateral_raise: {
      view: 'front', trace: 'grip',
      keys: [
        stand(0, { leg: { to: [11, 192] }, arm: [172, 184], arm2: [190, 184] }),
        stand(0, { leg: { to: [11, 192] }, arm: [94, 100], arm2: [190, 184] })
      ],
      back: (J, c) => E.tower(-78, 60, lifted([-70, 188], J, c)),
      front: J => E.cable([[-70, 188], gripA(J)]) + E.pulley([-70, 188]) + E.dHandle(gripA(J), 0)
    },
    db_curl: {
      trace: 'grip',
      keys: [stand(0, { arm: [178, 176] }), stand(0, { arm: [170, 22] })],
      back: J => E.hex(gripB(J)),
      front: J => E.hex(gripA(J))
    },
    ez_curl: {
      trace: 'grip',
      keys: [stand(0, { arm: [178, 174] }), stand(0, { arm: [168, 22] })],
      front: J => E.smallPlate(gripA(J), 12)
    },
    incline_db_curl: {
      trace: 'grip',
      keys: [
        { hip: [18, 160], t: -52, n: -40, leg: { to: [54, 192] }, arm: [186, 182] },
        { hip: [18, 160], t: -52, n: -40, leg: { to: [54, 192] }, arm: [180, 32] }
      ],
      back: incline,
      front: J => E.hex(gripA(J))
    },
    concentration_curl: {
      trace: 'grip',
      keys: [
        { hip: [0, 156], t: 38, n: 50, leg: { to: [38, 192] }, arm: [172, 174], arm2: { to: [34, 146] } },
        { hip: [0, 156], t: 38, n: 50, leg: { to: [38, 192] }, arm: [172, 28], arm2: { to: [34, 146] } }
      ],
      back: () => E.bench(-44, 14, 165),
      front: J => E.hex(gripA(J))
    },
    cable_curl: {
      trace: 'grip',
      keys: [stand(0, { arm: [178, 168] }), stand(0, { arm: [170, 26] })],
      back: (J, c) => E.tower(84, 60, lifted([74, 190], J, c)),
      front: J => E.cable([[74, 190], gripA(J)]) + E.pulley([74, 190]) + E.latBar(gripA(J), 11)
    },
    spider_curl: {
      trace: 'grip',
      keys: [
        { hip: [-8, 148], t: 48, n: 40, leg: { to: [-34, 191] }, fr: 20, arm: [180, 178] },
        { hip: [-8, 148], t: 48, n: 40, leg: { to: [-34, 191] }, fr: 20, arm: [176, 40] }
      ],
      back: proneBench,
      front: J => E.hex(gripA(J))
    },
    zottman_curl: {
      cycle: true, dur: 4600, still: 0.37,
      keys: [
        stand(0, { arm: [178, 176], hr: -8 }),
        stand(0, { arm: [170, 22], hr: -8 }),
        stand(0, { arm: [170, 26], hr: 22 }),
        stand(0, { arm: [176, 110], hr: 22 })
      ],
      front: (J, c) => { const k = Math.sin(Math.PI * clamp((c.phase - 0.25) / 0.25, 0, 1)); return k < 0.3 ? E.hex(gripA(J)) : E.dbLong(gripA(J), J.arm.handAng - 90, 0.9 * k); }
    },
    rope_pushdown: {
      trace: 'grip',
      keys: [
        stand(-4, { t: 10, leg: { to: [0, 192] }, arm: [174, 46] }),
        stand(-4, { t: 10, leg: { to: [0, 192] }, arm: [176, 184] })
      ],
      back: (J, c) => E.tower(56, 6, lifted([30, 16], J, c)) + E.cable([[30, 16], [56, 16]]),
      front: J => E.cable([[30, 16], gripA(J)]) + E.pulley([30, 16]) + E.rope(gripA(J), 180)
    },
    cable_overhead_extension: {
      trace: 'grip',
      keys: [
        stand(0, { t: 22, hip: [0, 127], leg: { to: [24, 192] }, leg2: { to: [-22, 190] }, fr2: 34, arm: [34, -112] }),
        stand(0, { t: 22, hip: [0, 127], leg: { to: [24, 192] }, leg2: { to: [-22, 190] }, fr2: 34, arm: [38, 46] })
      ],
      back: (J, c) => E.tower(-78, 40, lifted([-70, 56], J, c)),
      front: J => E.cable([[-70, 56], gripA(J)]) + E.pulley([-70, 56]) + E.rope(gripA(J), J.arm.handAng)
    },
    bench_dip: {
      trace: 'top',
      keys: [
        { hip: [-8, 149], t: -2, leg: { to: [46, 190] }, ft: 24, arm: { to: [-23, 156] } },
        { hip: [-3, 177], t: -4, leg: { to: [46, 190] }, ft: 24, arm: { to: [-23, 156] } }
      ],
      back: () => E.bench(-84, -19, 160)
    },
    wrist_roller: {
      still: 0.3,
      keys: [stand(0, { arm: [94, 92], hr: 34 }), stand(0, { arm: [94, 92], hr: -34 })],
      front: (J, c) => { const e = J.arm.e, y = mix(182, 122, c.m), p = add(e, [6, 0]); return line(p, [p[0], y], 1.6, 'mo-cable') + E.smallPlate([p[0], y], 10) + circ(p, 4, 'mo-metal'); }
    },
    plate_pinch: {
      dur: 4200,
      keys: [stand(0, { arm: [178, 178], ss: [0, 0] }), stand(0, { arm: [177, 179], ss: [-1.5, 0] })],
      back: J => E.smallPlate(add(gripB(J), [3, 13]), 13),
      front: J => E.smallPlate(add(gripA(J), [0, 13]), 13)
    },
    cable_crunch: {
      trace: 'top',
      keys: [
        { at: { knee: [0, 189] }, t: 14, n: 24, leg: [172, -90], fr: 40, arm: { tr: [10, 14] } },
        { at: { knee: [0, 189] }, t: 82, n: 112, leg: [160, -90], fr: 40, arm: { tr: [10, 14] } }
      ],
      back: (J, c) => E.tower(82, 6, lifted([54, 16], J, c)) + E.cable([[54, 16], [82, 16]]) + rect(-46, 193, 64, 7, 3, 'mo-pad'),
      front: J => E.cable([[54, 16], gripA(J)]) + E.pulley([54, 16]) + E.rope(gripA(J), 200)
    },
    bicycle_crunch: {
      cycle: true, dur: 2000, still: 0,
      keys: [
        { hip: [0, 188], t: -56, n: -32, leg: [18, 112], leg2: [76, 82], arm: { tr: [10, 4] } },
        { hip: [0, 188], t: -60, n: -36, leg: [76, 82], leg2: [18, 112], arm: { tr: [10, 4] } }
      ]
    },
    v_up: {
      trace: 'ankle',
      keys: [
        { hip: [0, 190], t: -88, n: -92, leg: [88, 88], fr: 30, arm: [-88, -88] },
        { hip: [0, 188], t: -34, n: -18, leg: [40, 40], fr: 30, arm: [62, 56] }
      ]
    },
    toes_to_bar: {
      trace: 'ankle',
      keys: [
        Object.assign({ t: -2, arm: [4, 2], leg: [182, 182], fr: 30 }, hang),
        Object.assign({ t: -60, n: -30, arm: [26, 18], leg: [-6, -14], fr: 30 }, hang)
      ],
      back: () => E.hangBar([6, 22], 44)
    },
    hollow_hold: {
      dur: 4200,
      keys: [
        { hip: [0, 188], t: -76, n: -58, leg: [78, 78], fr: 40, arm: [-66, -66] },
        { hip: [0, 188], t: -73, n: -55, leg: [75, 75], fr: 40, arm: [-63, -63] }
      ]
    },
    dead_bug: {
      cycle: true, dur: 5200, still: 0.25,
      keys: [
        { hip: [0, 188], t: -90, n: -94, leg: [0, 90], leg2: [0, 90], arm: [0, 0], arm2: [0, 0] },
        { hip: [0, 188], t: -90, n: -94, leg: [0, 90], leg2: [80, 84], arm: [-80, -80], arm2: [0, 0] },
        { hip: [0, 188], t: -90, n: -94, leg: [0, 90], leg2: [0, 90], arm: [0, 0], arm2: [0, 0] },
        { hip: [0, 188], t: -90, n: -94, leg: [80, 84], leg2: [0, 90], arm: [0, 0], arm2: [-80, -80] }
      ]
    },
    mountain_climber: {
      cycle: true, dur: 1300, still: 0,
      keys: [
        { hip: [8, 156], t: 68, n: 74, leg: { to: [28, 184] }, leg2: { to: [-54, 187] }, ft: 150, ft2: 196, arm: { to: [50, 196] } },
        { hip: [8, 154], t: 68, n: 74, leg: { to: [-14, 176] }, leg2: { to: [-14, 176] }, ft: 176, ft2: 176, arm: { to: [50, 196] } },
        { hip: [8, 156], t: 68, n: 74, leg: { to: [-54, 187] }, leg2: { to: [28, 184] }, ft: 196, ft2: 150, arm: { to: [50, 196] } },
        { hip: [8, 154], t: 68, n: 74, leg: { to: [-14, 176] }, leg2: { to: [-14, 176] }, ft: 176, ft2: 176, arm: { to: [50, 196] } }
      ]
    },
    russian_twist: {
      view: 'front', cycle: true, dur: 2600, still: 0,
      keys: [
        { hip: [0, 181], t: 5, sl: 0.92, leg: [76, 166, null, 0.6, 0.45], leg2: [-76, 194, null, 0.6, 0.45], arm: { to: [42, 166] }, arm2: { to: [36, 162] } },
        { hip: [0, 181], t: -5, sl: 0.92, leg: [76, 166, null, 0.6, 0.45], leg2: [-76, 194, null, 0.6, 0.45], arm: { to: [-36, 162] }, arm2: { to: [-42, 166] } }
      ]
    },
    pallof_press: {
      trace: 'grip',
      keys: [stand(0, { arm: { rel: [16, 16] } }), stand(0, { arm: { rel: [50, 6] } })],
      back: J => E.tower(26, 40, 0) + E.pulley([26, 86]) + E.cable([[26, 86], gripA(J)]),
      front: J => E.dHandle(gripA(J), 0)
    },
    hack_squat: {
      trace: 'hip',
      keys: [
        { hip: [2, 122], t: -28, n: -18, leg: { to: [36, 180] }, ft: 62, arm: { tr: [2, 13] } },
        { hip: [15, 147], t: -28, n: -18, leg: { to: [36, 180] }, ft: 62, arm: { tr: [2, 13] } }
      ],
      back: J => { const u = dir(-28), a = add(add(J.hip, J.nF, -12), u, -4); return line([-52, 46], [26, G - 2], 4, 'mo-frame-s') + line([-40, 68], [-40, G], 4, 'mo-frame-s') + base(-56, 66) + E.padLine(a, add(a, u, 52)) + line([26, 193], [58, 176], 6, 'mo-frame-s') + line([54, 178], [54, G], 4, 'mo-frame-s'); },
      front: J => line(add(J.top, J.nF, -2), add(add(J.top, J.nF, 12), J.tv, 2), 7, 'mo-pad-s cap')
    },
    sissy_squat: {
      trace: 'hip',
      keys: [
        { at: { ankle: [0, 182] }, t: 0, leg: [180, 180], ft: 122, arm: [100, 98] },
        { at: { ankle: [0, 182] }, t: -48, n: -30, leg: [126, 242], ft: 152, arm: [80, 80] }
      ]
    },
    box_jump: {
      cycle: true, dur: 4600, still: 0.36,
      keys: [
        { hip: [-32, 123], t: 0, n: 0, leg: { to: [-30, 192] }, ft: 90, arm: [180, 174] },
        { hip: [-48, 152], t: 42, n: 30, leg: { to: [-30, 192] }, ft: 90, arm: [226, 214] },
        { hip: [0, 92], t: 20, n: 14, leg: { to: [18, 136] }, ft: 110, arm: [64, 50] },
        { hip: [10, 120], t: 36, n: 26, leg: { to: [32, 148] }, ft: 90, arm: [110, 92] },
        { hip: [28, 79], t: 0, n: 0, leg: { to: [30, 148] }, ft: 90, arm: [180, 174] },
        { hip: [-4, 100], t: 4, n: 4, leg: { to: [-4, 166] }, ft: 100, arm: [176, 164] }
      ],
      back: () => E.box(12, 64, 156)
    },
    walking_lunge: {
      cycle: true, dur: 4200, still: 0.25,
      keys: [
        { hip: [0, 124], t: 2, leg: { to: [2, 192] }, leg2: { to: [-4, 190] }, ft: 90, ft2: 104, arm: [180, 180, 180] },
        { hip: [-2, 157], t: 3, leg: { to: [28, 192] }, leg2: { to: [-32, 184] }, ft: 90, ft2: 150, arm: [180, 180, 180] },
        { hip: [0, 124], t: 2, leg: { to: [-4, 190] }, leg2: { to: [2, 192] }, ft: 104, ft2: 90, arm: [180, 180, 180] },
        { hip: [-2, 157], t: 3, leg: { to: [-32, 184] }, leg2: { to: [28, 192] }, ft: 150, ft2: 90, arm: [180, 180, 180] }
      ],
      back: J => E.dbLong(gripB(J), 90, 0.9),
      front: J => E.dbLong(gripA(J), 90, 0.9)
    },
    reverse_lunge: {
      trace: 'hip',
      keys: [
        { hip: [14, 123], t: 0, leg: { to: [16, 192] }, leg2: { to: [16, 192] }, ft2: 90, arm: [180, 180, 180] },
        { hip: [-8, 157], t: 5, leg: { to: [16, 192] }, leg2: { to: [-40, 184] }, ft2: 150, arm: [180, 180, 180] }
      ],
      back: J => E.dbLong(gripB(J), 90, 0.9),
      front: J => E.dbLong(gripA(J), 90, 0.9)
    },
    cable_kickback: {
      trace: 'ankle',
      keys: [
        { hip: [0, 125], t: 16, n: 8, leg: [174, 178], leg2: { to: [3, 192] }, arm: { to: [56, 98] } },
        { hip: [0, 125], t: 20, n: 10, leg: [216, 220], leg2: { to: [3, 192] }, arm: { to: [56, 98] } }
      ],
      back: (J, c) => E.tower(72, 50, E.lift(len(sub(c.J0.leg.e, [64, 190])), [64, 190], J.leg.e)) + line([62, 96], [62, 104], 4, 'mo-metal-s cap'),
      front: J => E.cable([[64, 190], J.leg.e]) + E.pulley([64, 190]) + line(add(J.leg.e, [-4, -2]), add(J.leg.e, [4, -2]), 4, 'mo-pad-s cap')
    },
    hip_abduction: {
      view: 'front',
      keys: [seatF({ leg: [174, 180, null, 0.55, 1], arm: { to: [22, 144] } }), seatF({ leg: [116, 176, null, 0.85, 1], arm: { to: [22, 144] } })],
      back: J => chairF() + line([0, 162], J.leg.j, 5, 'mo-frame-s') + line([0, 162], J.leg2.j, 5, 'mo-frame-s'),
      front: J => [[J.leg, 1], [J.leg2, -1]].map(([l, s]) => line(add(l.j, [7 * s, -8]), add(l.j, [7 * s, 10]), 6, 'mo-pad-s cap')).join('')
    },
    hip_adduction: {
      view: 'front', still: 0.02,
      keys: [seatF({ leg: [116, 176, null, 0.85, 1], arm: { to: [22, 144] } }), seatF({ leg: [166, 180, null, 0.55, 1], arm: { to: [22, 144] } })],
      back: J => chairF() + line([0, 162], J.leg.j, 5, 'mo-frame-s') + line([0, 162], J.leg2.j, 5, 'mo-frame-s'),
      front: J => [[J.leg, 1], [J.leg2, -1]].map(([l, s]) => line(add(l.j, [-6 * s, -6]), add(l.j, [-6 * s, 12]), 6, 'mo-pad-s cap')).join('')
    },
    copenhagen_plank: {
      view: 'front', trace: 'hip',
      keys: [
        { at: { hand: [40, 196] }, t: 78, n: 80, leg: [258, 258], leg2: [277, 277], arm: [180, 90], arm2: { tr: [-38, 0] } },
        { at: { hand: [40, 196] }, t: 88, n: 86, leg: [265, 265], leg2: [269, 269], arm: [180, 90], arm2: { tr: [-38, 0] } }
      ],
      back: () => E.bench(-134, -70, 152)
    },
    seated_leg_curl: {
      trace: 'ankle',
      keys: [
        { hip: [0, 150], t: -10, leg: [92, 98], arm: { to: [6, 160] } },
        { hip: [0, 150], t: -10, leg: [92, 208], arm: { to: [6, 160] } }
      ],
      back: (J, c) => E.tower(-46, 92, 26 * c.m) + E.padLine(add(J.hip, [-12, -6]), add(J.hip, [-20, -46])) + E.bench(-16, 26, 157, false) + post(0, 165) + base(-14, 40) + post(44, 150),
      front: J => { const k = J.leg.j, u = unit(sub(J.leg.e, k)), n = [u[1], -u[0]], rc = add(add(J.leg.e, u, -3), n, -7.5); return line(k, rc, 3.4, 'mo-metal-s') + E.roller(rc) + circ(k, 2.2, 'mo-metal') + E.roller(add(k, [-5, -11])); }
    },
    glute_ham_raise: {
      trace: 'top',
      keys: [
        { at: { knee: [0, 138] }, t: 2, leg: [182, 270], ft: 180, arm: { tr: [-14, 11] } },
        { at: { knee: [0, 138] }, t: 86, n: 84, leg: [266, 270], ft: 180, arm: { tr: [-14, 11] } }
      ],
      back: () => post(6, 150) + post(-42, 128) + line([6, 170], [-42, 170], 4, 'mo-frame-s') + base(-60, 30) + rect(-46, 124, 5, 36, 2, 'mo-frame-d') + circ([5, 153], 11, 'mo-pad'),
      front: J => E.roller(add(J.leg.e, [5, -8])) + E.roller(add(J.leg.e, [5, 8]))
    },
    single_leg_calf_raise: {
      trace: 'top',
      keys: [
        { at: { ankle: [0, 180] }, leg: [180, 180], leg2: [172, 240], ft: 70, ft2: 170, arm: [180, 180, 180] },
        { at: { ankle: [6.6, 168.4] }, leg: [180, 180], leg2: [172, 240], ft: 128, ft2: 170, arm: [180, 180, 180] }
      ],
      back: () => E.box(0, 46, 184),
      front: J => E.dbLong(gripA(J), 90, 0.9)
    },
    leg_press_calf_raise: {
      keys: [
        { hip: [-10, 168], t: -54, n: -36, leg: { to: [44, 112] }, ft: 26, arm: { to: [-4, 174] } },
        { hip: [-10, 168], t: -54, n: -36, leg: { to: [44, 112] }, ft: 82, arm: { to: [-4, 174] } }
      ],
      back: J => { const u = dir(-54), n = [-u[1], u[0]], a = add(add(J.hip, n, -11), u, -6), r = dir(46), q = add(J.leg.ball, dir(136), 5); return line([16, 152], [96, 94], 4, 'mo-frame-s') + E.padLine(a, add(a, u, 54)) + line(add(J.hip, [0, 10]), [-10, G], 5, 'mo-frame-s') + base(-40, 20) + line(add(q, r, -8), add(q, r, 30), 5, 'mo-frame-s'); }
    },
    neck_side_raise: {
      view: 'front',
      keys: [
        { hip: [30, 178], t: -90, n: -116, leg: [91, 91], leg2: [89, 89], arm: [90, 92], arm2: [91, 90] },
        { hip: [30, 178], t: -90, n: -60, leg: [91, 91], leg2: [89, 89], arm: [90, 92], arm2: [91, 90] }
      ]
    },
    burpee: {
      cycle: true, dur: 5000, still: 0.43,
      keys: [
        { hip: [0, 123], t: 0, leg: { to: [2, 192] }, ft: 90, arm: { to: [6, 130] } },
        { hip: [-20, 162], t: 62, leg: { to: [0, 190] }, ft: 104, arm: { to: [32, 194] } },
        { hip: [-8, 164], t: 67, leg: { to: [-68, 188] }, ft: 196, arm: { to: [38, 196] } },
        { hip: [-10, 180], t: 85, leg: { to: [-76, 189] }, ft: 196, arm: { to: [38, 196] } },
        { hip: [-8, 164], t: 67, leg: { to: [-68, 188] }, ft: 196, arm: { to: [38, 196] } },
        { hip: [-20, 162], t: 62, leg: { to: [0, 190] }, ft: 104, arm: { to: [32, 194] } },
        { hip: [0, 102], t: 0, leg: { to: [2, 171] }, ft: 146, arm: { to: [8, 10] } }
      ]
    },
    thruster: {
      cycle: true, dur: 4200, still: 0.25,
      keys: [
        { hip: [0, 123], t: 2, n: 2, leg: { to: [4, 192] }, arm: { rel: [11, -4] } },
        { hip: [-18, 162], t: 20, n: 8, leg: { to: [4, 192] }, arm: { rel: [11, -4] } },
        { hip: [0, 123], t: 2, n: 2, leg: { to: [4, 192] }, arm: { rel: [11, -8] } },
        { hip: [0, 123], t: 0, n: 0, leg: { to: [4, 192] }, arm: { rel: [0, -50] } }
      ],
      front: J => E.plate(gripA(J))
    },
    power_clean: {
      cycle: true, dur: 5000, still: 0,
      keys: [
        { hip: [-27, 153], t: 56, n: 48, leg: { to: [5, 192] }, ft: 90, arm: { to: [9, 183] } },
        { hip: [0, 121], t: -4, n: 0, leg: { to: [4, 188] }, ft: 112, arm: { to: [11, 112] } },
        { hip: [-12, 140], t: 8, n: 4, leg: { to: [4, 192] }, ft: 90, arm: { to: [9, 92] } },
        { hip: [0, 123], t: 0, n: 0, leg: { to: [4, 192] }, ft: 90, arm: { to: [12, 77] } },
        { hip: [0, 123], t: 2, n: 2, leg: { to: [4, 192] }, ft: 90, arm: { to: [8, 130] } }
      ],
      front: J => E.plate(gripA(J))
    },
    turkish_get_up: {
      cycle: true, dur: 8000, still: 0.34,
      keys: [
        { hip: [0, 188], t: -90, n: -92, leg: { to: [34, 192] }, leg2: { to: [68, 190] }, ft: 90, ft2: 40, arm: [0, 0], arm2: { to: [-14, 196] } },
        { hip: [0, 186], t: -24, n: -14, leg: { to: [34, 192] }, leg2: { to: [68, 190] }, ft: 90, ft2: 40, arm: [0, 0], arm2: { to: [-34, 195] } },
        { hip: [6, 158], t: 2, n: 0, leg: { to: [34, 192] }, leg2: { to: [-26, 189] }, ft: 90, ft2: 190, arm: [0, 0], arm2: { to: [6, 164] } },
        { hip: [30, 123], t: 0, n: 0, leg: { to: [34, 192] }, leg2: { to: [28, 192] }, ft: 90, ft2: 90, arm: [0, 0], arm2: { to: [30, 130] } },
        { hip: [6, 158], t: 2, n: 0, leg: { to: [34, 192] }, leg2: { to: [-26, 189] }, ft: 90, ft2: 190, arm: [0, 0], arm2: { to: [6, 164] } },
        { hip: [0, 186], t: -24, n: -14, leg: { to: [34, 192] }, leg2: { to: [68, 190] }, ft: 90, ft2: 40, arm: [0, 0], arm2: { to: [-34, 195] } }
      ],
      front: J => E.kb(gripA(J), 215)
    },
    sled_push: {
      cycle: true, dur: 1700, still: 0,
      keys: [
        { hip: [-30, 142], t: 50, n: 34, leg: { to: [-8, 191] }, leg2: { to: [-78, 184] }, ft: 90, ft2: 140, arm: { to: [48, 118] } },
        { hip: [-30, 140], t: 50, n: 34, leg: { to: [-44, 191] }, leg2: { to: [-46, 174] }, ft: 100, ft2: 130, arm: { to: [48, 118] } },
        { hip: [-30, 142], t: 50, n: 34, leg: { to: [-78, 184] }, leg2: { to: [-8, 191] }, ft: 140, ft2: 90, arm: { to: [48, 118] } },
        { hip: [-30, 140], t: 50, n: 34, leg: { to: [-46, 174] }, leg2: { to: [-44, 191] }, ft: 130, ft2: 100, arm: { to: [48, 118] } }
      ],
      back: (J, c) => line([50, 100], [56, 190], 5, 'mo-frame-s') + rect(40, 189, 82, 8, 4, 'mo-frame-d') + line([88, 150], [88, 190], 4, 'mo-metal-s') + [0, 1, 2, 3].map(i => rect(70, 181 - i * 9, 36, 8, 3, 'mo-iron')).join('') + [0, 1, 2, 3].map(i => { const x = 120 - ((c.phase * 106 + i * 53) % 212); return line([x, G + 4], [x - 12, G + 4], 1.6, 'mo-metal-s'); }).join('')
    },
    battle_ropes: {
      cycle: true, dur: 900, still: 0.05,
      keys: [
        { hip: [-16, 146], t: 22, n: 8, leg: { to: [4, 192] }, arm: { rel: [42, -8] }, arm2: { rel: [36, 32] } },
        { hip: [-16, 146], t: 22, n: 8, leg: { to: [4, 192] }, arm: { rel: [36, 32] }, arm2: { rel: [42, -8] } }
      ],
      front: (J, c) => {
        const end = [170, 194];
        const rope = (g, o) => {
          let d = '';
          for (let i = 0; i <= 40; i++) {
            const k = i / 40, p = lerp(g, end, k);
            const y = Math.min(G - 2, mix(g[1], end[1], Math.pow(k, 0.6)) + Math.sin(k * 15 - c.phase * 2 * Math.PI + o) * 16 * Math.sin(Math.PI * Math.min(1, k * 1.5)) * (1 - k));
            d += (i ? 'L' : 'M') + f(p[0]) + ' ' + f(y);
          }
          return `<path d="${d}" class="mo-rope" style="stroke-width:3.6;stroke-linecap:round"/>`;
        };
        return rope(gripB(J), Math.PI) + rope(gripA(J), 0) + rect(164, 186, 12, 14, 3, 'mo-frame-d');
      }
    },
    rowing_machine: {
      cycle: true, dur: 3400, still: 0.02,
      keys: [
        { hip: [8, 168], t: 24, n: 14, leg: { to: [48, 176] }, ft: 52, arm: { rel: [48, 12] } },
        { hip: [-17, 168], t: 12, n: 6, leg: { to: [48, 176] }, ft: 52, arm: { rel: [49, 12] } },
        { hip: [-18, 168], t: -18, n: -12, leg: { to: [48, 176] }, ft: 52, arm: { rel: [14, 24] } },
        { hip: [-17, 168], t: 12, n: 6, leg: { to: [48, 176] }, ft: 52, arm: { rel: [49, 12] } }
      ],
      back: J => line([-56, 187], [92, 187], 5, 'mo-frame-s') + post(-46, 187) + post(86, 160) + circ([94, 158], 18, 'mo-frame-d') + circ([94, 158], 11, 'mo-ring') + rect(J.hip[0] - 13, J.hip[1] + 9, 26, 6, 3, 'mo-pad') + line([46, 190], [64, 172], 5, 'mo-frame-s'),
      front: J => E.cable([[94, 146], gripA(J)]) + E.dHandle(gripA(J), 0)
    }
  });
})();
