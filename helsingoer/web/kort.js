// Kortet er en projektion af faste veje. Kun motoren bestemmer afstand og syn.
const el = (id) => document.getElementById(id);
const kort = el('verden'),
  g = kort.getContext('2d', { alpha: false }),
  mini = el('overblik'),
  m = mini.getContext('2d');
const hav = (u) => u.art === 'faerge' || u.art === 'vagt';
const liv = { okse: 14, musketer: 12, spejder: 8, faerge: 14, vagt: 16 };
const vej = [
  [0.2, 0.468],
  [0.184, 0.534],
  [0.19, 0.636],
  [0.22, 0.71],
  [0.275, 0.751],
  [0.336, 0.767],
  [0.397, 0.776],
  [0.45, 0.78],
  [0.496, 0.78],
  [0.55, 0.785],
  [0.61, 0.78],
  [0.671, 0.763],
  [0.725, 0.736],
  [0.786, 0.69],
  [0.828, 0.619],
  [0.812, 0.535],
  [0.795, 0.464],
];
const klem = (x, a, b) => Math.min(b, Math.max(a, x));
const langs = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const vejpunkt = (x) => langs(vej[Math.floor(x)], vej[Math.ceil(x)], x % 1);
const sejl = (x) =>
  x < 0
    ? langs([0.378, 0.526], [0.45, 0.18], x / -24)
    : [0.378 + x * 0.0117, 0.527 + 0.034 * Math.sin((x / 20) * Math.PI)];
const handel = (t) => [0.508 + 0.125 * t, 0.171 + 0.284 * t];
let W = 0,
  H = 0,
  w = 0,
  h = 0,
  kx = 0.5,
  ky = 0.5,
  zoom = 1,
  faktor = 1,
  steder = [],
  forrige = new Map();
const sk = (x, y) => [(x - kx) * w * zoom + W / 2, (y - ky) * h * zoom + h / 2];
const verden = (x, y) => [(x - W / 2) / (w * zoom) + kx, (y - h / 2) / (h * zoom) + ky];
function retInd() {
  const f = Math.min(0.5, 0.5 / zoom);
  kx = klem(kx, f, 1 - f);
  ky = klem(ky, f, 1 - f);
}
function skaler(c, bredden, hoejden) {
  const pixel = Math.min(2, window.devicePixelRatio || 1);
  c.width = Math.round(pixel * bredden);
  c.height = Math.round(pixel * hoejden);
  c.getContext('2d').setTransform(pixel, 0, 0, pixel, 0, 0);
}
function ramme() {
  if (!bred()) return;
  W = kort.clientWidth;
  H = kort.clientHeight;
  w = W;
  const fri = document.querySelector('footer').getBoundingClientRect().top - kort.getBoundingClientRect().top;
  h = Math.round((fri - 4) / 0.844);
  faktor = klem(Math.min(W / 1410, h / 791), 0.58, 1.42);
  skaler(kort, W, H);
  skaler(mini, mini.clientWidth, mini.clientHeight);
  retInd();
  tegn();
}
function flytKamera(x, y) {
  kx = x;
  ky = y;
  retInd();
  tegn();
}
function nulstil() {
  zoom = 1;
  flytKamera(0.5, 0.5);
}
function forstoer(z, x = W / 2, y = h / 2) {
  const a = verden(x, y);
  zoom = klem(Math.round(z * 4) / 4, 0.5, 3);
  const b = verden(x, y);
  flytKamera(kx + a[0] - b[0], ky + a[1] - b[1]);
}
function placér(id, x, y, vis = true) {
  const p = el(id),
    [a, b] = sk(x, y);
  p.hidden = !vis || a < 0 || a > W || b < 0 || b > H;
  if (!p.hidden) {
    p.style.left = a + 'px';
    p.style.top = b + 'px';
  }
}
function cirkel(c, x, y, r, farve, rand, ry = r) {
  c.beginPath();
  c.ellipse(x, y, r, ry, 0, 0, Math.PI * 2);
  c.fillStyle = farve;
  c.fill();
  if (rand) {
    c.strokeStyle = rand;
    c.stroke();
  }
}
function streg(c, p, farve, bredde) {
  c.beginPath();
  for (let i = 0; i < p.length; i++) {
    if (i) c.lineTo(...p[i]);
    else c.moveTo(...p[i]);
  }
  c.strokeStyle = farve;
  c.lineWidth = bredde;
  c.stroke();
}
function flade(c, p, farve, rand) {
  c.beginPath();
  c.moveTo(...p[0]);
  for (const pt of p.slice(1)) c.lineTo(...pt);
  c.closePath();
  c.fillStyle = farve;
  c.fill();
  if (rand) {
    c.strokeStyle = rand;
    c.stroke();
  }
}
function udsnit(c, billede, i, x, y, b) {
  const img = el(billede),
    sw = img.naturalWidth / 2,
    sh = img.naturalHeight / 2;
  c.drawImage(img, (i % 2) * sw, Math.floor(i / 2) * sh, sw, sh, x, y, b, b);
}
function figur(c, type, roed, tid, gaar, kamp) {
  const spejd = type === 'spejder',
    bonde = type === 'bonde',
    musket = type === 'musketer';
  const sort = '#301f18',
    jern = '#dce7e6',
    guld = '#ffc665',
    hud = '#e9aa69',
    blaa = roed ? '#962b1e' : bonde ? '#546539' : '#09488a',
    lys = roed ? '#ec5d43' : bonde ? '#aab55e' : '#559de1';
  const ben = gaar ? Math.sin(tid * 0.012) * 3 : 0;
  c.save();
  c.lineJoin = c.lineCap = 'round';
  c.lineWidth = 1.5;
  c.scale(roed ? -1 : 1, 1);
  for (const side of [-1, 1]) {
    const x = side * (4 + ben);
    streg(
      c,
      [
        [side * 4, -12],
        [x, -3],
        [x + 2, -2],
      ],
      sort,
      6,
    );
    streg(
      c,
      [
        [side * 4, -12],
        [x, -6],
      ],
      '#966342',
      3,
    );
  }
  c.translate(kamp ? 2 : 0, -Math.abs(ben) / 2 + Math.sin(tid * 0.003) * 0.5);
  c.lineWidth = 1.35;
  flade(
    c,
    [
      [-8, -24],
      [-3, -27],
      [6, -26],
      [9, -10],
      [-9, -10],
    ],
    blaa,
    sort,
  );
  streg(
    c,
    [
      [-7, -23],
      [-1, -17],
      [7, -14],
    ],
    guld,
    2,
  );
  streg(
    c,
    [
      [-8, -12],
      [8, -12],
    ],
    '#eec880',
    1.8,
  );
  streg(
    c,
    [
      [-6, -15],
      [8, -15],
    ],
    '#703e27',
    2,
  );
  c.lineWidth = 1.4;
  cirkel(c, 1, -29, 7.6, hud, sort, 8);
  cirkel(c, 5, -29, 1, sort);
  flade(
    c,
    [
      [-6, -30],
      [-2, -27],
      [2, -25],
      [7, -26],
      [6, -22],
      [0, -21],
      [-6, -24],
    ],
    bonde ? '#7b4625' : '#64311d',
  );
  if (spejd || bonde) {
    flade(
      c,
      [
        [-8, -28],
        [-5, -36],
        [1, -39],
        [8, -34],
        [10, -32],
        [1, -32],
      ],
      bonde ? '#eabb50' : '#124776',
      sort,
    );
    streg(
      c,
      [
        [-6, -31],
        [2, -34],
        [8, -33],
      ],
      guld,
      1.5,
    );
  } else {
    flade(
      c,
      [
        [-8, -29],
        [-7, -35],
        [-2, -40],
        [3, -39],
        [8, -34],
        [8, -31],
      ],
      '#8ca0aa',
      sort,
    );
    streg(
      c,
      [
        [-8, -31],
        [8, -32],
      ],
      '#e3f1ea',
      2,
    );
    streg(
      c,
      [
        [-1, -38],
        [2, -33],
      ],
      '#f6f7ee',
      2,
    );
    streg(
      c,
      [
        [0, -39],
        [-5, -42],
        [-10, -40],
      ],
      lys,
      3,
    );
  }
  if (!bonde) {
    c.save();
    c.translate(9, -20);
    c.rotate(kamp ? 0.84 : 0.08);
    if (musket || spejd) {
      streg(
        c,
        [
          [-6, 7],
          [15, -14],
        ],
        sort,
        5,
      );
      streg(
        c,
        [
          [-6, 7],
          [2, -1],
        ],
        '#9b5b28',
        3,
      );
      streg(
        c,
        [
          [1, 0],
          [16, -15],
        ],
        spejd ? guld : jern,
        2.4,
      );
    } else {
      streg(
        c,
        [
          [0, 8],
          [4, -17],
        ],
        sort,
        3.8,
      );
      streg(
        c,
        [
          [0, 7],
          [4, -17],
        ],
        '#d79a4c',
        1.6,
      );
      flade(
        c,
        [
          [1, -17],
          [10, -20],
          [12, -12],
          [2, -13],
        ],
        jern,
        sort,
      );
    }
    c.restore();
  }
  c.lineWidth = 1.4;
  cirkel(c, 9, -19, 2.6, hud, sort);
  cirkel(c, -7, -18, 3, hud, sort);
  if (type === 'okse') {
    cirkel(c, -7, -17, 8, guld, sort, 9);
    cirkel(c, -7, -17, 6, blaa);
    streg(
      c,
      [
        [-7, -24],
        [-7, -10],
      ],
      lys,
      2,
    );
    c.lineWidth = 1.2;
    cirkel(c, -7, -17, 2.6, jern, sort);
  }
  c.restore();
}
function anker(t, kunst) {
  const p = by.folk.concat(by.fjender).filter((u) => !u.ombord);
  const hold = new Map(),
    koordinater = [];
  for (const u of p) {
    const v = hav(u) ? sejl(u.x) : vejpunkt(u.x);
    const key = Number(hav(u)) + ':' + u.x + ':' + u.ejer;
    if (!hold.has(key)) hold.set(key, []);
    hold.get(key).push(u.id);
    koordinater.push({ u, key, v });
  }
  const a = [];
  for (const { u, key, v } of koordinater) {
    const gruppe = hold.get(key),
      i = gruppe.indexOf(u.id),
      n = Math.min(gruppe.length, 4);
    const soldat = !hav(u),
      afstand = soldat ? 30 : 62,
      o = u.x === 16 && by.fod && by.fjender.length ? (u.ejer ? 18 : -20) : 0;
    let [x, y] = sk(...v);
    x += (((i % 4) - (n - 1) / 2) * afstand + o) * kunst;
    y += ((i % 2) * 6 + Math.floor(i / 4) * (soldat ? 24 : 45)) * kunst;
    if (!soldat && u.art === 'vagt') {
      y += 23 * kunst;
    }
    if (!soldat && u.art === 'spejder' && u.x === 0) x += 5 * kunst;
    const prev = forrige.get(u.id),
      går = prev && prev.x !== u.x;
    if (går) {
      const vx = hav(u) ? sejl(prev.x) : vejpunkt(prev.x),
        lerp = 1 - t;
      x += (vx[0] - v[0]) * w * zoom * lerp;
      y += (vx[1] - v[1]) * h * zoom * lerp;
    }
    a.push({ u, x, y, gaar: går && t < 1 });
  }
  return a;
}

function gemPos() {
  forrige = new Map(
    by.folk
      .concat(by.fjender)
      .filter((u) => !u.ombord)
      .map((u) => [u.id, u]),
  );
}
function fartoej(x, y, i, stor, t, retning, gaar) {
  g.save();
  g.translate(x, y);
  const s = stor * (i === 0 ? 86 : i === 2 ? 78 : 94);
  if (gaar) {
    g.save();
    g.scale(retning ? -1 : 1, 1);
    for (let j = 0; j < 3; j++) {
      streg(
        g,
        [
          [-s * (0.22 + j * 0.12), -s * 0.04 + j * 2],
          [-s * (0.6 + j * 0.11), -s * 0.13 - j * 2],
        ],
        '#c4f4ed88',
        1.6,
      );
    }
    g.restore();
  }
  cirkel(g, 0, -3, s * 0.43, '#051c2a70', null, s * 0.1);
  g.translate(0, Math.sin(t * 0.0028 + x * 0.01) * 1.6);
  if (retning !== i >= 2) g.scale(-1, 1);
  udsnit(g, 'skibe', i, -s / 2, -0.91 * s, s);
  g.restore();
}
function lærd(t, s) {
  const [x, y] = sk(0.255, 0.425);
  g.save();
  g.translate(x, y);
  g.scale(s * 0.9, s * 0.9);
  cirkel(g, 0, 0, 11, '#23130577', null, 4);
  g.lineWidth = 1.5;
  flade(
    g,
    [
      [-7, -23],
      [5, -23],
      [9, -4],
      [-9, -3],
    ],
    '#733d43',
    '#311d10',
  );
  cirkel(g, 0, -29, 7, '#e0ad7b', '#40251b');
  flade(
    g,
    [
      [-5, -29],
      [2, -25],
      [7, -27],
      [4, -17],
      [-2, -20],
    ],
    '#e4ddd2',
    '#694436',
  );
  flade(
    g,
    [
      [-9, -32],
      [-7, -36],
      [1, -38],
      [7, -36],
      [8, -32],
    ],
    '#233651',
    '#2e160a',
  );
  streg(
    g,
    [
      [-6, -12],
      [-7, -1],
    ],
    '#5b341d',
    3,
  );
  streg(
    g,
    [
      [10, -12],
      [10, -1],
    ],
    '#5b341d',
    3,
  );
  streg(
    g,
    [
      [-10, -13],
      [13, -13],
    ],
    '#492c1b',
    5,
  );
  flade(
    g,
    [
      [-10, -20],
      [0, -19],
      [11, -21],
      [13, -14],
      [1, -12],
      [-9, -14],
    ],
    '#ffe0a6',
    '#563522',
  );
  streg(
    g,
    [
      [1, -13],
      [0, -19],
    ],
    '#956638',
    1,
  );
  streg(
    g,
    [
      [4, -16],
      [9 + Math.cos(t * 0.003) * 1.5, -26],
    ],
    '#fbe5be',
    1.8,
  );
  g.restore();
  steder.push({ u: { art: 'lærd' }, x, y: y - 18 * s, r: 16 * s });
}
function arbejdere(t, s) {
  by.rige.boender.forEach((b, i) => {
    let r = b.skov ? 1 - b.vej / 8 : b.vej / 8;
    const start = [0.039 + (i % 2) * 0.054, 0.565 + Math.floor(i / 2) * 0.047],
      slut = [0.026 + i * 0.036, 0.338];
    const v = r <= 0.5 ? langs(start, [0.195, 0.488], r * 2) : langs([0.195, 0.488], slut, 2 * r - 1);
    let [x, y] = sk(...v);
    g.save();
    g.translate(x, y);
    g.scale(s * 0.82, s * 0.82);
    cirkel(g, 0, 0, 10, '#32200b85', null, 4);
    figur(g, 'bonde', false, t + i * 95, b.vej > 0, false);
    g.restore();
  });
}
function baggrund(t) {
  const [x, y] = sk(0, 0),
    b = w * zoom,
    d = h * zoom;
  g.fillStyle = '#102832';
  g.fillRect(0, 0, W, H);
  g.drawImage(el('land'), x, y, b, d);
  if (zoom === 1 && h < H)
    g.drawImage(el('land'), 0, el('land').naturalHeight - 24, el('land').naturalWidth, 24, 0, h, W, H - h);
  // Begrænset udsyn på den østlige bred. Al enhedsdata kommer fra Rusts filtrerede billede.
  if (!by.syn) {
    const dis = g.createLinearGradient(x + 0.48 * b, y, x + 0.83 * b, y);
    dis.addColorStop(0, '#061b3000');
    dis.addColorStop(0.64, '#09233c3a');
    dis.addColorStop(1, '#0c213644');
    g.fillStyle = dis;
    g.fillRect(x, y, b, d);
  }
  g.save();
  g.lineWidth = 1.1;
  for (let i = 0; i < 64; i++) {
    let [a, b] = sk(0.36 + ((i * 137) % 301) / 1100, 0.22 + ((i * 53) % 397) / 1000);
    const d = Math.sin(t * 0.002 + i * 13);
    g.globalAlpha = 0.22 * (d + 1);
    streg(
      g,
      [
        [a - 3, b + d],
        [a + 6 * faktor, b - d],
      ],
      '#e7faff',
      0.9,
    );
  }
  g.restore();
  const vaelg = menu === 'haer' && by.tid > 0 && by.folk.some((u) => u.maal === 16 && u.x < 16 && !u.ombord);
  g.save();
  g.setLineDash([3 * faktor, 7 * faktor]);
  g.lineCap = 'round';
  if (vaelg)
    streg(
      g,
      vej.map((p) => sk(...p)),
      '#fff0afbd',
      2.4 * faktor,
    );
  if (menu === 'faerge' || menu === 'flaade') {
    streg(
      g,
      Array.from({ length: 21 }, (_, i) => sk(...sejl(i))),
      '#ffe59caa',
      2.5 * faktor,
    );
    streg(g, [sk(...sejl(-24)), sk(...sejl(0))], '#ffe59c99', 2.1 * faktor);
  }
  streg(g, [sk(...handel(0)), sk(...handel(1))], '#e9ddab9e', 2.3 * faktor);
  g.restore();
}
function minikort(a) {
  const b = mini.clientWidth,
    d = mini.clientHeight;
  if (!b) return;
  m.drawImage(el('land'), 0, 0, b, d);
  m.fillStyle = '#031e353c';
  m.fillRect(0, 0, b, d);
  for (const u of a) {
    const [x, y] = hav(u) ? sejl(u.x) : vejpunkt(u.x);
    m.lineWidth = 1;
    cirkel(m, x * b, y * d, 3, u.ejer ? '#ff7462' : '#5fceff', '#002230');
  }
  m.strokeStyle = '#ffde8a';
  m.lineWidth = 1.4;
  const [x, y] = verden(0, 0);
  m.strokeRect(x * b + 0.8, y * d + 0.8, b / zoom - 1.6, d / zoom - 1.6);
}
function tegn() {
  if (!W || !by || !bred() || !el('land').naturalWidth) return;
  const t = bevægelse,
    s = faktor * zoom ** 0.76,
    glid = klem(del * 1.5, 0, 1);
  baggrund(t);
  arbejdere(t, s);
  const rejse = by.slut !== null ? 1 : ((by.tid % 30) + del) / 30;
  const [mx, my] = sk(...handel(rejse));
  fartoej(mx, my, 2, s, t, false, aktiv);
  const flok = anker(glid, s),
    tegnede = new Map(flok.map((u) => [u.u.id, u]));
  steder = [];
  lærd(t, s);
  for (const u of by.spor) {
    const [x, y] = sk(...(hav(u) ? sejl(u.x) : vejpunkt(u.x)));
    g.save();
    g.globalAlpha = 0.8;
    cirkel(g, x, y, 10 * s, '#5d6871', '#c4cbd0');
    g.fillStyle = 'white';
    g.font = 'bold ' + Math.round(13 * s) + 'px Arial';
    g.textAlign = 'center';
    g.fillText('?', x, y + 5 * s);
    g.restore();
  }
  for (const { u, x, y, gaar } of flok.sort((a, b) => a.y - b.y)) {
    const skib = hav(u),
      valgt =
        !u.ejer &&
        ((menu === 'haer' && !skib && u.art !== 'spejder') ||
          (menu === 'flaade' && u.art === 'vagt') ||
          menu === u.art);
    g.save();
    g.lineWidth = 1.6 * s;
    if (valgt) cirkel(g, x, y, (skib ? 37 : 16) * s, '#5ad5fa33', '#96e2ff', (skib ? 13 : 7) * s);
    if (skib) fartoej(x, y, u.art === 'vagt' ? (u.ejer ? 3 : 1) : 0, s, t, u.maal < u.x || !!u.ejer, gaar);
    else {
      g.translate(x, y);
      g.scale(s, s);
      cirkel(g, 0, 0, 12, '#210f0e70', null, 5);
      figur(g, u.art, u.ejer, t, gaar, by.slag.some((a) => a[0] === u.id) && del < 0.45);
    }
    g.restore();
    const højde = (skib ? 88 : 49) * s;
    steder.push({ x, y: y - højde * 0.47, r: Math.max(17, højde * 0.56), u });
    if (u.liv < liv[u.art] || u.ejer || valgt) {
      const l = Math.max(15, 27 * s);
      g.fillStyle = '#091d25';
      g.fillRect(x - l / 2 - 1, y - højde - 1, l + 2, 5);
      g.fillStyle = u.ejer ? '#ed6545' : '#72d7ff';
      g.fillRect(x - l / 2, y - højde, (l * u.liv) / liv[u.art], 3);
    }
    if (u.last && u.last !== 'tom') {
      g.fillStyle = '#fff0c9';
      g.strokeStyle = '#1f2c33';
      g.lineWidth = 3;
      g.font = 'bold ' + Math.max(10, 12 * s) + 'px Arial';
      g.textAlign = 'center';
      const last = { mad: '4 mad', sild: '2 sild', folk: 'Tropper' }[u.last];
      g.strokeText(last, x, y + 14 * s);
      g.fillText(last, x, y + 14 * s);
    }
  }
  if (by.torv.ejer === 0) {
    // De fire flagstænger står på den malede baggrund. Følg dens målestok ved alle skærmformater.
    for (const [x, y] of [
      [1246, 148],
      [1503, 136],
      [1135, 232],
      [1644, 206],
    ]) {
      const [a, b] = sk(x / 1672, y / 941);
      g.save();
      g.translate(a, b);
      g.scale((w * zoom) / 1672, (h * zoom) / 941);
      g.lineWidth = 1.4;
      const vind = 1.5 * Math.sin(t * 0.004 + x);
      flade(
        g,
        [
          [0, -3],
          [17, -1],
          [32, -2],
          [52, 2 + vind],
          [44, 8],
          [53, 15 + vind],
          [28, 14],
          [16, 16],
          [0, 13],
        ],
        '#104f9f',
        '#ffdb84',
      );
      flade(
        g,
        [
          [7, 6],
          [12, 0],
          [17, 6],
          [12, 12],
        ],
        '#ffc555',
      );
      g.restore();
    }
  }
  for (const [fra, til, skade] of by.slag) {
    const p = tegnede.get(fra),
      q = til === 0 ? { x: sk(0.8, 0.39)[0], y: sk(0.8, 0.39)[1] } : tegnede.get(til);
    if (!p || !q || del > 0.85) continue;
    g.save();
    const mål = [q.x, q.y - 15 * s],
      kilde = [p.x, p.y - 22 * s];
    if (del < 0.34) {
      const [x, y] = langs(kilde, mål, del / 0.34);
      streg(g, [kilde, [x, y]], '#fff9b788', 2 * s);
      cirkel(g, x, y, 4 * s, '#fae49e', '#ec7727');
    } else {
      g.globalAlpha = (0.85 - del) * 1.9;
      g.fillStyle = '#fff1bc';
      g.strokeStyle = '#591505';
      g.lineWidth = 3;
      g.font = 'bold ' + Math.max(13, 17 * s) + 'px Georgia';
      const y = q.y - (26 + 45 * del) * s;
      g.strokeText('−' + skade, q.x, y);
      g.fillText('−' + skade, q.x, y);
    }
    g.restore();
  }
  const lav = H < 510;
  placér('syd', 0.205, lav ? 0.35 : 0.343);
  const syd = el('syd');
  if (!syd.hidden) {
    const bund = el('opgave').offsetTop + el('opgave').offsetHeight;
    const kant = el('opgave').offsetLeft + el('opgave').offsetWidth;
    if (syd.offsetTop - syd.offsetHeight < bund + 3 && syd.offsetLeft - syd.offsetWidth / 2 < kant + 5) {
      if (zoom === 1) syd.style.left = kant + 5 + syd.offsetWidth / 2 + 'px';
      else syd.hidden = true;
    }
  }
  placér('nord', 0.802, 0.32);
  placér('koebmand', 0.642, 0.174, zoom >= 0.75);
  placér('vad', 0.495, 0.736, zoom >= 0.75 && !by.folk.some((u) => !hav(u) && u.x > 6 && u.x < 10));
  placér('gaardsted', 0.113, 0.678, zoom >= 0.75);
  minikort(flok.map((f) => f.u));
}
