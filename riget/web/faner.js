// Byfaner og formationer kommer fra det filtrerede kort, også på minikortet.
const farver = ['#4fcdff', '#ff7863', '#aee075', '#d5a5ff', '#e1bf7c'];
const skjolde = ['#1462a0', '#a23428', '#346333', '#643d80', '#88602f'];
let feltmaal = [];
const byLys = (i) => (!dyst.land.by[i] ? 0.48 : dyst.land.by[i].t === dyst.tid ? 1 : 0.73);
const byFarve = (i) =>
  byLys(i) === 1 ? farver[dyst.land.by[i].ejer] : byLys(i) === 0.73 ? '#c5c6b7' : '#828e90';
const dis = document.createElement('canvas'),
  ta = dis.getContext('2d');
function taage() {
  if (dis.width !== Math.ceil(W) || dis.height !== Math.ceil(V)) {
    dis.width = Math.ceil(W);
    dis.height = Math.ceil(V);
  }
  ta.globalCompositeOperation = 'source-over';
  ta.clearRect(0, 0, W, V);
  ta.fillStyle = '#061d31a1';
  ta.fillRect(0, 0, W, V);
  ta.globalCompositeOperation = 'destination-out';
  function lys(p, rad, alpha) {
    const [x, y] = p;
    const r = rad * Math.min(W / 1400, V / 900) * z;
    const f = ta.createRadialGradient(x, y, r * 0.3, x, y, r);
    f.addColorStop(0, 'rgba(0,0,0,' + alpha + ')');
    f.addColorStop(1, '#0000');
    ta.fillStyle = f;
    ta.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  dyst.land.by.forEach((v, i) => {
    if (v) lys(sk(bypunkt[i]), v.t === dyst.tid ? 208 : 135, v.t === dyst.tid ? 1 : 0.46);
  });
  for (const a of dyst.land.egne) if (a.ben) lys(placering(a), a.h === 2 ? 195 : 111, 1);
  g.drawImage(dis, 0, 0);
}
function fane(i, x, y, s) {
  const b = dyst.land.by[i];
  const k = dyst.land.nogle.includes(i);
  if (k) {
    g.save();
    g.translate(x - s * 0.32, y - s * 0.57);
    g.scale(s / 51, s / 51);
    g.strokeStyle = '#502609';
    g.lineWidth = 2;
    g.fillStyle = '#ffe189';
    g.beginPath();
    g.moveTo(-10, -5);
    g.lineTo(-5, -1);
    g.lineTo(0, -8);
    g.lineTo(5, -1);
    g.lineTo(10, -5);
    g.lineTo(8, 5);
    g.lineTo(-8, 5);
    g.closePath();
    g.stroke();
    g.fill();
    g.restore();
  }
  if (!b) return;
  if (b.ejer < 4) {
    const gammel = b.t !== dyst.tid;
    const f = gammel ? '#aab0a6' : farver[b.ejer];
    const a = x + s * 0.2,
      t = y - s * 0.88,
      l = s * 0.48;
    streg(
      g,
      [
        [a, y],
        [a, t - 2],
      ],
      '#3c2615',
      3,
    );
    streg(
      g,
      [
        [a, y],
        [a, t - 2],
      ],
      '#ffda90',
      1,
    );
    g.beginPath();
    g.moveTo(a, t);
    g.lineTo(a + l, t);
    g.lineTo(a + l * 0.77, t + l * 0.33);
    g.lineTo(a + l, t + l * 0.67);
    g.lineTo(a, t + l * 0.67);
    g.closePath();
    g.fillStyle = gammel ? '#52605f' : skjolde[b.ejer];
    g.fill();
    g.lineWidth = 1.5;
    g.strokeStyle = f;
    g.stroke();
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = '#fff9ce';
    g.font = 'bold ' + Math.max(9, s * 0.25) + 'px Georgia';
    g.fillText(gammel ? '?' : dyst.profiler[b.ejer][0], a + l * 0.38, t + l * 0.36);
  }
  if (b.ur > 0) {
    ring(g, x, y, s * 0.59, null, '#8e251f', 5);
    g.beginPath();
    g.arc(x, y, s * 0.59, -Math.PI / 2, (2 * Math.PI * b.ur) / 45 - Math.PI / 2);
    g.strokeStyle = farver[b.udfordrer];
    g.lineWidth = 4;
    g.stroke();
  }
}
function placering(a, gammel = false) {
  if (!a.ben) return sk(bypunkt[a.sted]);
  const e = a.ben,
    linje = dyst.land.ruter[e.id];
  const f = hold((a.gaaet + (gammel ? 0 : (del * e.laengde) / e.tid)) / e.laengde, 0, 1);
  return sk(punkt(sti(linje), linje.fra === e.fra ? f : 1 - f));
}
function kriger(x, y, s, p, spejder, venstre = false) {
  g.save();
  g.translate(x, y);
  g.scale(((venstre ? -1 : 1) * s) / 30, s / 30);
  const c = skjolde[p],
    l = farver[p];
  g.lineJoin = 'round';
  g.lineCap = 'round';
  g.fillStyle = '#15231c8c';
  g.beginPath();
  g.ellipse(0, 10, 10, 4, 0, 0, 7);
  g.fill();
  for (const dx of [-3, 3])
    streg(
      g,
      [
        [dx, 0],
        [dx, 8],
        [dx + 1, 9],
      ],
      '#39281b',
      4,
    );
  streg(
    g,
    [
      [-3, 1],
      [0, -7],
      [3, 2],
    ],
    c,
    7,
  );
  streg(
    g,
    [
      [-5, 1],
      [4, 1],
    ],
    '#e4ae53',
    2,
  );
  ring(g, 0, -10, 5, '#ecb579', '#422816', 1);
  g.fillStyle = spejder ? c : '#cfd4ca';
  g.beginPath();
  g.arc(0, -11, 6, Math.PI, 0);
  g.fill();
  g.strokeStyle = '#273844';
  g.lineWidth = 1.5;
  g.stroke();
  streg(
    g,
    [
      [-5, -11],
      [5, -11],
    ],
    '#ffd895',
    1.8,
  );
  ring(g, -5, 0, 5, c, '#fed287', 1.5);
  ring(g, -5, 0, 1.7, l);
  if (spejder) {
    streg(
      g,
      [
        [6, 0],
        [9, -10],
      ],
      '#64431b',
      2,
    );
    ring(g, 9, -10, 3, '#e7d48b');
  } else {
    streg(
      g,
      [
        [5, 4],
        [9, -13],
      ],
      '#492812',
      3,
    );
    streg(
      g,
      [
        [7, -11],
        [12, -10],
      ],
      '#e8e5cb',
      4,
    );
  }
  g.restore();
}
function tropper(s) {
  feltmaal = [];
  const set = new Map();
  function visGruppe(a, p, k, n, gammel) {
    let [x, y] = placering(a, gammel);
    const offset = set.get(a.sted) || 0;
    if (!a.ben) {
      set.set(a.sted, offset + 1);
      const retning = offset % 2 === 0 ? -1 : 1;
      x += retning * s * (0.67 + Math.floor(offset / 2) * 0.12);
      y += s * (offset < 2 ? 0.13 : -0.51);
    }
    const d = Math.max(16, s * 0.51);
    g.save();
    if (gammel) {
      g.globalAlpha = 0.6;
      ring(g, x, y, d * 0.45, '#646764', '#efebcd', 1);
    } else if (a.ben?.so) {
      billede(g, p ? 3 : 0, x, y - d * 0.25, d * 2.15, 'skibe', 2);
    } else {
      if (p === 0 && k === flok) ring(g, x, y, d * 0.61, '#09487baa', '#ffdf8a', 1.9);
      const vist = Math.min(k === 2 ? 1 : n, z >= 1.5 ? 8 : 3);
      for (let j = vist - 1; j >= 0; j--)
        kriger(
          x + ((j % 3) - 0.5 * (Math.min(3, vist) - 1)) * d * 0.47,
          y - Math.floor(j / 3) * d * 0.55,
          d,
          p,
          k === 2,
          j % 2 > 0,
        );
    }
    const l = Math.max(7, d * 0.3);
    ring(g, x + d * 0.38, y + d * 0.32, l, gammel ? '#656969' : skjolde[p], gammel ? '#ddd' : farver[p], 1.3);
    g.fillStyle = 'white';
    g.font = 'bold ' + Math.max(10, l * 1.35) + 'px Arial';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(gammel ? '?' : k === 2 ? 'S' : n, x + d * 0.38, y + d * 0.32);
    g.restore();
    if (!p) feltmaal.push([x, y, d * 0.75, k]);
    rammer.push([x - d * 0.62, y - d * 0.6, d * 1.35, d * 1.2]);
  }
  const f = dyst.mig.fragt;
  if (f && !f.byg) {
    const t = hold((f.tid + del) / f.ben.tid, 0, 1);
    const [x, y] = sk(punkt(sti(f.ben), f.hjem ? 1 - t : t));
    billede(g, 2, x, y, s, 'skibe', 2);
  }
  for (const a of dyst.land.egne) {
    if (a.h === 2 || a.folk.length) visGruppe(a, 0, a.h, a.folk.length, false);
  }
  for (const f of dyst.land.fjender) {
    const a = f.spor;
    visGruppe(a, Math.floor(a.id / 3), a.id % 3, f.antal, a.t !== dyst.tid);
  }
}
function vaelgTrop(x, y) {
  for (const [a, b, d, k] of feltmaal)
    if (Math.hypot(a - x, b - y) < d) {
      gruppe(k);
      return true;
    }
  return false;
}
function kystkort() {
  const h = dyst.mig.havn;
  mini.style.visibility = 'hidden';
  g.drawImage(el('kystland'), 0, 0, W, V);
  g.save();
  const s = Math.min(W / 1000, V / 620),
    d = Math.max(27, s * 65);
  const a = [W * 0.378, V * 0.526],
    b = [W * 0.45, V * 0.18];
  g.lineCap = 'round';
  streg(g, [a, b], '#012437ac', Math.max(3, 5 * s));
  streg(g, [a, b], dyst.kyst.blokade ? '#ff8c56' : '#ffe6a5', Math.max(1.5, 2.4 * s), [4, 6]);
  const t = h.tur ? hold(h.tur - (h.tur === 13 && dyst.kyst.blokade ? 0 : del), 0, 24) : 0;
  const [x, y] = mellem(a, b, 1 - Math.abs(12 - t) / 12);
  if (h.vagt) billede(g, 1, W * 0.538, V * 0.32, d * 1.25, 'skibe', 2);
  if (dyst.kyst.fare) billede(g, 3, W * 0.477, V * 0.274, d * 1.21, 'skibe', 2);
  if (h.fisker) billede(g, 2, W * 0.43, V * 0.558, d * 0.8, 'skibe', 2);
  billede(g, 0, x, y - d * 0.23, d * 1.17, 'skibe', 2);
  if (dyst.bane === 1 && dyst.tid >= 68 && dyst.tid < 80) {
    const t = (dyst.tid - 68 + del) / 12;
    billede(g, 3, W * (0.53 - t * 0.18), V * (0.17 + 0.31 * t), d * 0.9, 'skibe', 2);
  }
  if (h.fare) for (let i = 0; i < 2; i++) kriger(W * 0.31 + i * d * 0.3, V * 0.54, d * 0.65, 1, false, true);
  for (let i = 0; i < (h.leding ? 5 : 1 + h.kald); i++)
    kriger(W * 0.21 + (i % 3) * d * 0.36, V * 0.54 - Math.floor(i / 3) * d * 0.5, d * 0.64, 0, false);
  for (let i = 0; i < dyst.gaarde; i++) kriger(W * 0.088 + i * 0.025 * W, V * 0.662, d * 0.41, 2, true);
  kriger(W * 0.787, V * 0.52, d * 0.67, 1, false, true);
  g.restore();
  skriv(
    'handelshavn',
    dyst.kyst.blokade
      ? 'Blokade'
      : h.tur > 0 && dyst.kyst.eta != null
        ? (h.tur > 12 ? 'Fremme' : 'Hjemme') + ' om ' + dyst.kyst.eta + ' s'
        : 'Handelsbyen',
  );
}
