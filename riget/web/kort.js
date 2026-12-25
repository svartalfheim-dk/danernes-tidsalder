// Geografiske holdepunkter, visuelle ruter og interaktion. Kun forbindelserne i Rust kan bruges.
const el = (id) => document.getElementById(id);
const flade = el('verden'),
  g = flade.getContext('2d', { alpha: false }),
  mini = el('mini'),
  m = mini.getContext('2d');
const bag = document.createElement('canvas'),
  b = bag.getContext('2d');
const B = 1400,
  H = 900;
const X = [
  [6.7, -200],
  [7.65, 0],
  [8.1, 80],
  [9.3, 315],
  [9.8, 439],
  [10.8, 638],
  [11.2, 733],
  [12.6, 1070],
  [13.3, 1165],
  [15.1, 1335],
  [15.6, 1400],
  [17, 1620],
];
const Y = [
  [53, 1200],
  [54.25, 900],
  [54.95, 765],
  [55.3, 676],
  [55.55, 562],
  [56.15, 360],
  [57.75, 45],
  [58.1, 0],
  [58.9, -200],
];
function akse(l, v) {
  const i = Math.max(
    1,
    l.findIndex((r) => r[0] >= v),
  );
  const [x, y] = l[i - 1],
    [x1, y1] = l[i];
  return y + ((y1 - y) * (v - x)) / (x1 - x);
}
const projekt = ([x, y]) => [akse(X, x), akse(Y, y)];
const punkter = byer.map((a) => projekt(a.sted));
const ikoner = [4, 4, 1, 3, 0, 4, 2, 1, 2, 0, 1, 4, 2, 5, 0, 0, 5, 1];
// Flyt kun kortbrikker til siden ved tætte havne. En streg går tilbage til selve bypunktet.
const forskud = {
  4: [-20, 14],
  5: [-6, -21],
  7: [27, 26],
  8: [-4, -10],
  9: [-13, 23],
  10: [10, 8],
  11: [-16, 15],
  12: [-9, 0],
  16: [-21, -4],
  14: [22, -9],
};
const bypunkt = punkter.map(([x, y], i) => [x + (forskud[i]?.[0] || 0), y + (forskud[i]?.[1] || 0)]);
const sving = {
  0: [[10.02, 56.82]],
  1: [[10.22, 56.36]],
  2: [
    [9.85, 56.02],
    [9.54, 55.94],
  ],
  3: [[9.36, 55.61]],
  4: [[9.6, 55.54]],
  5: [[9.13, 55.61]],
  6: [[10.09, 55.47]],
  7: [[10.59, 55.36]],
  8: [[11.44, 55.42]],
  9: [[11.98, 55.51]],
  10: [[12.31, 55.67]],
  11: [
    [12.48, 55.82],
    [12.53, 55.94],
  ],
  12: [[11.75, 55.21]],
  13: [[12.21, 55.84]],
  14: [[12.47, 55.97]],
  15: [
    [10.2, 57.04],
    [10.39, 56.99],
    [10.55, 56.85],
    [10.92, 56.68],
    [11.07, 56.43],
    [11.02, 56.17],
    [10.73, 56.045],
    [10.57, 56.04],
    [10.36, 56.12],
  ],
  16: [
    [10.31, 56.09],
    [10.38, 55.91],
    [10.27, 55.73],
    [10.02, 55.62],
    [9.84, 55.59],
  ],
  17: [
    [9.79, 55.54],
    [9.79, 55.52],
  ],
  18: [
    [9.85, 55.6],
    [10.12, 55.68],
    [10.53, 55.67],
    [10.8, 55.64],
    [10.93, 55.46],
    [10.88, 55.31],
  ],
  19: [[10.96, 55.29]],
  20: [
    [11.09, 55.22],
    [11.08, 55.02],
    [11.25, 55.0],
    [11.45, 55.04],
    [11.65, 55.01],
    [11.8, 54.95],
  ],
  21: [
    [12.09, 54.98],
    [12.21, 55.075],
    [12.48, 55.1],
    [12.67, 55.19],
    [12.79, 55.43],
    [12.76, 55.61],
  ],
  22: [
    [12.76, 55.75],
    [12.67, 55.9],
    [12.68, 56.015],
  ],
  23: [
    [10.43, 56.08],
    [10.7, 56.03],
    [11.0, 56.24],
    [11.59, 56.32],
    [12.01, 56.25],
    [12.43, 56.17],
    [12.68, 56.1],
  ],
  24: [
    [12.75, 55.62],
    [12.81, 55.39],
    [13.08, 55.29],
    [13.4, 55.22],
    [14.12, 55.18],
  ],
  25: [
    [12.1, 54.98],
    [12.21, 55.065],
    [12.58, 55.12],
    [13.03, 55.04],
    [13.7, 54.98],
    [14.44, 55],
  ],
};
let W = 0,
  V = 0,
  z = 1,
  cx = B / 2,
  cy = H / 2,
  lag = true,
  etiketter = [],
  rammer = [],
  forrigeSne = null;
const hold = (a, b, c) => Math.min(c, Math.max(a, b));
const sk = ([x, y]) => [W * (0.5 + ((x - cx) * z) / B), V * (0.5 + ((y - cy) * z) / H)];
const lokalt = ([x, y]) => [cx + ((x / W - 0.5) * B) / z, cy + ((y / V - 0.5) * H) / z];
const mellem = (a, b, f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
const sti = (e) => [punkter[e.fra], ...(sving[e.id] || []).map(projekt), punkter[e.til]];
function punkt(p, f) {
  const d = p.slice(1).map(([x, y], i) => Math.hypot(x - p[i][0], y - p[i][1]));
  let maal = f * d.reduce((a, b) => a + b, 0);
  for (let i = 0; i < d.length; i++) {
    if (maal <= d[i]) return mellem(p[i], p[i + 1], maal / d[i]);
    maal -= d[i];
  }
  return p.at(-1);
}
function streg(ctx, p, farve, bredde, prik = []) {
  ctx.beginPath();
  p.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.strokeStyle = farve;
  ctx.lineWidth = bredde;
  ctx.setLineDash(prik);
  ctx.stroke();
  ctx.setLineDash([]);
}
function ring(ctx, x, y, r, f, s, d = 1) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (f) {
    ctx.fillStyle = f;
    ctx.fill();
  }
  if (s) {
    ctx.strokeStyle = s;
    ctx.lineWidth = d;
    ctx.stroke();
  }
}
function billede(ctx, i, x, y, w, img = 'steder', antal = 3) {
  const f = el(img),
    str = f.naturalWidth / antal;
  ctx.drawImage(f, (i % antal) * str, Math.floor(i / antal) * str, str, str, x - w / 2, y - w / 2, w, w);
}
function land(land) {
  const p = new Path2D();
  for (const del of kyst[land]) {
    del.map(projekt).forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y)));
    p.closePath();
  }
  return p;
}
function terræn(sne) {
  forrigeSne = sne;
  bag.width = B * 2;
  bag.height = H * 2;
  b.scale(2, 2);
  const jord = el('jord'),
    w = jord.naturalWidth / 2,
    h = jord.naturalHeight;
  b.drawImage(jord, w + 3, 0, w - 4, h, 0, 0, B, H);
  const syd = land('DEU'),
    øst = land('SWE'),
    danmark = land('DNK');
  const kyster = new Path2D();
  for (const p of [syd, øst, danmark]) kyster.addPath(p);
  b.lineJoin = 'round';
  for (const [d, c] of [
    [53, '#219b9e19'],
    [36, '#37b6b023'],
    [20, '#65dbcd40'],
    [11, '#8ee6d558'],
    [6, '#ffe9b9'],
  ]) {
    b.strokeStyle = c;
    b.lineWidth = d;
    b.stroke(kyster);
  }
  b.save();
  b.clip(kyster);
  b.drawImage(jord, 1, 1, w - 5, h - 2, 0, 0, B, H);
  b.strokeStyle = '#7d613c9e';
  b.lineWidth = 5;
  b.stroke(kyster);
  b.fillStyle = '#102e3da6';
  b.fill(syd);
  b.fill(øst);
  b.restore();
  b.strokeStyle = '#f0da93';
  b.lineWidth = 1.5;
  b.stroke(kyster);
  b.save();
  b.clip(danmark);
  let n = 377;
  function tilf() {
    n = (n * 16807) % 2147483647;
    return n / 2147483647;
  }
  for (let i = 0; i < 3200; i++) {
    const x = tilf() * B,
      y = tilf() * H;
    if (!b.isPointInPath(danmark, x * 2, y * 2) || bypunkt.some((p) => Math.hypot(p[0] - x, p[1] - y) < 42))
      continue;
    const valg = tilf();
    if (valg < 0.13) billede(b, 7, x, y, 18 + tilf() * 12);
    else if (valg > 0.45) {
      for (let j = 0; j < 3; j++)
        billede(b, tilf() > 0.45 ? 6 : 8, x + tilf() * 25 - 12, y + j * 4, 11 + 14 * tilf());
    }
  }
  if (sne) {
    b.fillStyle = '#f5fbffad';
    b.fillRect(0, 0, B, H);
  }
  b.restore();
  // Navne på farvandene er en del af bundkortet, så de følger kameraet.
  b.textAlign = 'center';
  b.textBaseline = 'middle';
  for (const [txt, x, y, str, rad] of [
    ['N O R D S Ø E N', 29, 345, 17, -1.56],
    ['K A T T E G A T', 774, 167, 23, -0.2],
    ['Ø S T E R S Ø E N', 1275, 814, 16, 0],
    ['Øresund', 1107, 451, 16, 1.31],
    ['Storebælt', 661, 563, 16, 1.39],
    ['Lillebælt', 435, 700, 14, -1.36],
    ['J Y L L A N D', 269, 365, 22, -0.86],
    ['F Y N', 532, 694, 14, 0.01],
    ['S J Æ L L A N D', 846, 530, 16, -0.5],
    ['B O R N H O L M', 1309, 616, 12, 0],
  ]) {
    b.save();
    b.translate(x, y);
    b.rotate(rad);
    b.font = 'italic bold ' + str + 'px Georgia';
    b.fillStyle = ['J Y L L A N D', 'F Y N', 'S J Æ L L A N D'].includes(txt) ? '#553a1fca' : '#ddf5ebc7';
    b.shadowColor = '#1039498a';
    b.shadowBlur = 3;
    b.fillText(txt, 0, 0);
    b.restore();
  }
  // En kompasrose i den inaktive del af landkortet.
  b.save();
  b.translate(1258, 172);
  b.globalAlpha = 0.73;
  for (const r of [47, 54, 71]) ring(b, 0, 0, r, null, '#f5d992', 1.6);
  for (let i = 0; i < 8; i++) {
    b.save();
    b.rotate((i * Math.PI) / 4);
    const v = i % 2 ? 40 : 63;
    for (const a of [-1, 1]) {
      b.beginPath();
      b.moveTo(0, -v);
      b.lineTo(0, 0);
      b.lineTo(a * 9, -9);
      b.closePath();
      b.fillStyle = a === -1 ? '#ffe9a7' : '#665034';
      b.fill();
      b.strokeStyle = '#ffe6a1';
      b.lineWidth = 1;
      b.stroke();
    }
    b.restore();
  }
  ring(b, 0, 0, 7, '#c59848', '#ffefaf', 2);
  b.fillStyle = '#ffe5af';
  b.font = 'bold 22px Georgia';
  b.fillText('N', 0, -87);
  b.restore();
}
function flyt(x, y) {
  const kant = Math.min(0.5, 0.5 / z);
  cx = hold(x, kant * B, (1 - kant) * B);
  cy = hold(y, kant * H, (1 - kant) * H);
}
function zoom(n, x = W / 2, y = V / 2) {
  const a = lokalt([x, y]);
  z = hold(Math.round(n * 4) / 4, 0.5, 3);
  const p = lokalt([x, y]);
  flyt(cx + a[0] - p[0], cy + a[1] - p[1]);
  tegn();
}
function nul() {
  z = 1;
  flyt(B / 2, H / 2);
  tegn();
}
function center(i) {
  const p = sk(bypunkt[i]);
  if (p[0] < 50 || p[0] > W - 50 || p[1] < 44 || p[1] > V - 44) flyt(...bypunkt[i]);
  tegn();
}
function indret() {
  if (!bred() || kamp()) return;
  W = flade.clientWidth;
  V = flade.clientHeight;
  for (const c of [flade, mini]) {
    const d = Math.min(2, devicePixelRatio || 1);
    c.width = Math.round(c.clientWidth * d);
    c.height = Math.round(c.clientHeight * d);
    c.getContext('2d').setTransform(d, 0, 0, d, 0, 0);
  }
  tegn();
}
function tekstfelt(i, x, y, s, fs) {
  const navn = byer[i].navn,
    egen = r.by[i].egen,
    marker = i === maal;
  g.font = 'bold ' + fs + 'px Georgia';
  const w = g.measureText(navn).width + fs * (egen ? 2.45 : 1.04),
    h = fs + 7;
  const valg = [
    [0, 1],
    [0, -1],
    [-1, 0],
    [1, 0],
    [-1, 1],
    [1, 1],
    [-1, -1],
    [1, -1],
    [0, 2],
    [0, -2],
    [-1, 2],
    [1, 2],
  ];
  const prioritet = { 4: 2, 5: 2, 7: 0, 6: 0, 8: 1, 9: 0, 10: 3, 11: 0, 12: 1, 13: 3, 14: 3, 16: 1, 17: 1 };
  if (i in prioritet) valg.unshift(valg[prioritet[i]]);
  let bedst,
    score = Infinity;
  for (let n = 0; n < valg.length; n++) {
    const [kant, sign] = valg[n];
    const a = hold(x + kant * (w * 0.5 + s * 0.46), w / 2 + 2, W - w / 2 - 2),
      b = hold(
        y + sign * (s * 0.38 + h * 0.5 + 2) + (Math.abs(sign) > 1 ? -sign * s * 0.18 : 0),
        h / 2 + 2,
        V - h / 2 - 2,
      );
    const vlak = [a - w / 2, b - h / 2, w, h];
    let straf = n * 4 + Math.hypot(x - a, y - b) * 0.06;
    for (const [u, v, l, d] of rammer) {
      const hor = Math.min(a + w / 2, u + l) - Math.max(a - w / 2, u);
      const ver = Math.min(b + h / 2, v + d) - Math.max(b - h / 2, v);
      if (hor > -2 && ver > -2) straf += (hor + 3) * (ver + 3) * 1.5;
    }
    if (straf < score) {
      score = straf;
      bedst = vlak;
    }
  }
  const [l, t] = bedst;
  if (score > 60 && !marker && i !== r.sted && z < 1.6) return;
  const tilX = hold(x, l, l + w),
    tilY = hold(y, t, t + h);
  if (Math.hypot(tilX - x, tilY - y) > 0.6 * s) {
    streg(
      g,
      [
        [x, y],
        [tilX, tilY],
      ],
      '#503621aa',
      2.4,
    );
    streg(
      g,
      [
        [x, y],
        [tilX, tilY],
      ],
      '#ffe0a6',
      1.25,
    );
  }
  g.beginPath();
  g.roundRect(l, t, w, h, 4);
  g.fillStyle = marker
    ? '#ffe09b'
    : egen
      ? '#0c4161f7'
      : dyst?.land && !dyst.land.by[i]
        ? '#0c2232bf'
        : rival8.farve(i) || '#092331ec';
  g.fill();
  g.lineWidth = marker ? 1.8 : 1;
  g.strokeStyle = marker ? '#9c591b' : egen ? '#8fdbff' : dyst?.land ? byFarve(i) : '#deb975cd';
  g.stroke();
  g.fillStyle = marker ? '#33200b' : '#ffefd0';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText((egen ? '◆ ' : '') + navn, l + w / 2, t + h * 0.53);
  rammer.push(bedst);
  etiketter.push([i, ...bedst]);
}
function tegn() {
  if (!visning || !W || !bred() || kamp()) return;
  if (dyst?.kyst) return kystkort();
  mini.style.visibility = z > 1 ? 'visible' : 'hidden';
  const sne = r.tid % 600 >= 480;
  if (sne !== forrigeSne) terræn(sne);
  const [x, y] = sk([0, 0]);
  g.fillStyle = '#0a3346';
  g.fillRect(0, 0, W, V);
  g.drawImage(bag, x, y, z * W, z * V);
  const skala = hold(Math.min(W / 1180, V / 720) * z ** 0.66, 0.47, 1.65),
    s = 54 * skala;
  g.lineCap = 'round';
  g.lineJoin = 'round';
  const nu = r.tur ? [r.tur.ben, ...r.vej] : r.vej.length ? r.vej : r.slag ? [] : valgt?.vej?.ben || [];
  const valgtvej = new Set(nu.map((a) => a.id));
  for (const e of visning.ruter) {
    const t = visning.handel.includes(e.id),
      aktiv = valgtvej.has(e.id);
    if (!lag && !aktiv && !e.is) continue;
    const linje = sti(e).map(sk),
      d = hold(skala, 0.62, 1.22);
    if (e.is) streg(g, linje, '#f0fcff', 10 * d);
    if (!e.so) {
      streg(g, linje, '#774423ae', 5.7 * d);
      streg(g, linje, e.is ? '#abebff' : '#f6d69a', 3 * d);
    } else {
      streg(g, linje, '#09213194', 3.3 * d);
      streg(g, linje, t ? '#ffcd68' : '#c3edf3df', 2.2 * d, t ? [6 * d, 5 * d] : [1 * d, 6 * d]);
    }
  }
  for (const e of nu) {
    const p = sti(visning.ruter[e.id]).map(sk);
    streg(g, p, '#8a4418', 7 * skala);
    streg(g, p, '#ffe898', 4.5 * skala);
    streg(g, p, '#cb6d27', 2 * skala, [4, 7]);
  }
  if (lag && !dyst) {
    for (const [id, f] of [
      [15, 0.39],
      [18, 0.39],
      [23, 0.47],
      [24, 0.53],
    ]) {
      if (valgtvej.has(id)) continue;
      const [x, y] = sk(punkt(sti(visning.ruter[id]), f));

      billede(g, id === 24 ? 2 : 0, x, y, 37 * skala, 'skibe', 2);
    }
  }
  if (dyst?.land) taage();
  if (fyn7.data?.m8) rival8.rute(s);
  etiketter = [];
  rammer = [];
  const rum = flade.getBoundingClientRect();
  for (const id of ['lag', 'mini', 'kamera', 'saeson', 'frister5', 'alarm8']) {
    if (el(id).hidden) continue;
    if (id === 'mini' && z <= 1) continue;
    const p = el(id).getBoundingClientRect();
    rammer.push([p.left - rum.left, p.top - rum.top, p.width, p.height]);
  }
  const fs = hold(Math.round(15.7 * skala), W < 710 ? 11 : 12, 18);
  for (let i = 0; i < byer.length; i++) {
    const [a, b] = sk(bypunkt[i]);
    if (a < -s || b < -s || a > W + s || b > V + s) continue;
    const her = r.sted === i && !r.tur;
    const e = r.by[i].egen;
    const farve =
      i === maal
        ? '#fff08c'
        : her
          ? '#84e9ff'
          : dyst?.land
            ? byFarve(i)
            : e
              ? '#81d6ed'
              : rival8.farve(i) || '#e5bf74';
    if (dyst?.land) g.globalAlpha = byLys(i);
    streg(g, [sk(punkter[i]), [a, b]], farve, 2);
    g.save();
    g.translate(a, b + s * 0.19);
    g.scale(1, 0.51);
    ring(g, 0, 0, s * 0.55, '#1d28258c', farve, i === maal || her ? 3.5 : 1);
    g.restore();
    if (i === maal || her) ring(g, a, b, s * 0.57, i === maal ? '#f7b3474d' : '#3cb9ff33', farve, 2);
    g.save();
    g.shadowColor = '#341b13aa';
    g.shadowBlur = 3;
    g.shadowOffsetY = 3;
    billede(g, ikoner[i], a, b - s * 0.093, s);
    g.restore();
    g.globalAlpha = 1;
    if (dyst?.land) fane(i, a, b, s);
    if ((e || rival8.farve(i)) && !dyst) {
      streg(
        g,
        [
          [a + s * 0.25, b],
          [a + s * 0.25, b - s * 0.72],
        ],
        '#4e2c10',
        2,
      );
      const xx = a + s * 0.25,
        yy = b - s * 0.72;
      g.fillStyle = rival8.farve(i) || '#0c60ab';
      g.strokeStyle = '#ffdc8d';
      g.lineWidth = 1.2;
      g.fillRect(xx, yy, s * 0.44, s * 0.28);
      g.strokeRect(xx, yy, s * 0.44, s * 0.28);
      ring(g, xx + s * 0.18, yy + s * 0.14, Math.max(1.7, s * 0.055), '#ffdf84');
    }
    rammer.push([a - s * 0.43, b - s * 0.47, s * 0.86, s * 0.82]);
  }
  if (r.slag) {
    const [a, b] = sk(bypunkt[r.slag.til]);
    ring(g, a, b, s * 0.64, null, '#dc501e', 3);
  }
  if (dyst?.ting) visHandel(s);
  if (dyst?.land) tropper(s);
  const ids = [...new Set([maal, r.sted, 5, 7, 9, 10, 16, 12, ...byer.map((_, i) => i)])];
  for (const i of ids) {
    const [a, b] = sk(bypunkt[i]);
    if (a < 0 || b < 0 || a > W || b > V) continue;
    tekstfelt(i, a, b, s, fs);
  }
  if (r.tur && !dyst) {
    const t = r.tur,
      linje = visning.ruter[t.ben.id],
      f = Math.min((t.gaaet + (fyn7.data?.m8 && liv85.ro ? 0 : del)) / t.ben.tid, 1);
    const [a, b] = sk(punkt(sti(linje), linje.fra === t.ben.fra ? f : 1 - f));
    ring(g, a, b, Math.max(10, s * 0.4), '#083c69', '#ffe48e', 2);
    if (t.ben.so) {
      if (fyn7.data?.m8) figurer85.aarer(g, a, b - s * 0.1, s, del);
      billede(g, 0, a, b - s * 0.17, s * 0.97, 'skibe', 2);
    } else {
      g.font = 'bold ' + Math.max(15, s * 0.52) + 'px Georgia';
      g.fillStyle = '#ffdc88';
      g.fillText('⚔', a, b);
    }
  }
  if (fyn7.data?.m8) rival8.haer(s);
  const bw = mini.clientWidth,
    bh = mini.clientHeight;
  m.drawImage(bag, 0, 0, bw, bh);
  for (const [i, p] of punkter.entries())
    ring(
      m,
      (p[0] / B) * bw,
      (p[1] / H) * bh,
      i === maal ? 3 : 2,
      dyst?.land ? byFarve(i) : r.by[i].egen ? '#53bcff' : i === maal ? '#ffda45' : '#fff0c7',
      '#0e3542',
    );
  m.strokeStyle = '#ffda89';
  m.strokeRect((cx / B - 0.5 / z) * bw + 0.5, (cy / H - 0.5 / z) * bh + 0.5, bw / z - 1, bh / z - 1);
}
function vaelgHer(x, y) {
  if (dyst?.kyst) return;
  for (const [i, a, b, w, h] of etiketter) if (x >= a && x <= a + w && y >= b && y <= b + h) return vaelg(i);
  if (dyst?.land && vaelgTrop(x, y)) return;
  const [d, i] = bypunkt
    .map((p, i) => {
      const [a, b] = sk(p);
      return [Math.hypot(x - a, y - b), i];
    })
    .sort((a, b) => a[0] - b[0])[0];
  if (d < Math.max(18, Math.min(W / 1180, V / 720) * z ** 0.65 * 34)) vaelg(i);
}
const fingre = new Map();
let basis, afstand, bevaeget;
function xy(e, c = flade) {
  const b = c.getBoundingClientRect();
  return [e.clientX - b.left, e.clientY - b.top];
}
function par() {
  const [a, b] = [...fingre.values()];
  return [Math.hypot(b[0] - a[0], b[1] - a[1]), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
}
flade.onpointerdown = (e) => {
  if (!bred() || e.button !== 0) return;
  flade.setPointerCapture(e.pointerId);
  fingre.set(e.pointerId, xy(e));
  if (fingre.size === 1) bevaeget = 0;
  else {
    bevaeget = 12;
    basis = z;
    afstand = Math.max(1, par()[0]);
  }
};
flade.onpointermove = (e) => {
  const a = fingre.get(e.pointerId);
  if (!a) return;
  const [x, y] = xy(e);
  fingre.set(e.pointerId, [x, y]);
  if (fingre.size >= 2) {
    const [l, x, y] = par();
    zoom((basis * l) / afstand, x, y);
  } else if ((bevaeget += Math.hypot(x - a[0], y - a[1])) > 5) {
    flyt(cx + ((a[0] - x) * B) / W / z, cy + ((a[1] - y) * H) / V / z);
    tegn();
  }
};
flade.onpointerup = (e) => {
  if (fingre.delete(e.pointerId) && bevaeget <= 5) vaelgHer(...xy(e));
};
flade.onlostpointercapture = flade.onpointercancel = (e) => fingre.delete(e.pointerId);
flade.onwheel = (e) => {
  e.preventDefault();
  zoom(z - Math.sign(e.deltaY) * 0.25, ...xy(e));
};
function kig(e) {
  if (z <= 1) z = 1.75;
  const [x, y] = xy(e, mini);
  flyt((x / mini.clientWidth) * B, (y / mini.clientHeight) * H);
  tegn();
}
mini.onpointerdown = (e) => {
  mini.setPointerCapture(e.pointerId);
  kig(e);
};
mini.onpointermove = (e) => {
  if (mini.hasPointerCapture(e.pointerId)) kig(e);
};
