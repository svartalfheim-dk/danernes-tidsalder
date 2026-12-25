// Alle mål er i maleriets lokale billedplan. Kun Rust afgør den faktiske vejlængde.
const el = (id) => document.getElementById(id);
const land = el('land'),
  bro = el('pier'),
  redskaber = el('tools');
const verden = el('verden'),
  mini = el('overblik'),
  ctx = verden.getContext('2d', { alpha: false });
// Ligesom et dialogvindue afbryder højformat klientens ur uden at ændre en eventuel spilpause.
const hoejformat = () => innerHeight >= innerWidth;
const staaende = matchMedia('(max-aspect-ratio: 1/1)');
const fingre = new Map();
let knib = null;
const rolig = matchMedia('(prefers-reduced-motion: reduce)').matches;
const bredde = 1672,
  hoejde = 941,
  halv = 836;
const camera = { x: halv, y: 470, z: 1 };
const hjem = [
  [652, 557],
  [1094, 542],
  [827, 521],
  [526, 613],
];
const skov = [
  [307, 543],
  [352, 501],
  [274, 583],
];
const afgraens = (x, min, max) => Math.min(max, Math.max(min, x));
let w,
  h,
  dpr,
  grund,
  centrum,
  topkant,
  bundkant,
  ramme = null,
  forrigeMini = '',
  flyt = null;
let folkXY = [],
  tidAnimation = 0,
  placeringFoer = '';
function skala() {
  return grund * camera.z;
}
function skaerm(x, y) {
  return [w / 2 + (x - camera.x) * skala(), centrum + (y - camera.y) * skala()];
}
function lokalt(x, y) {
  return [camera.x + (x - w / 2) / skala(), camera.y + (y - centrum) / skala()];
}
function graenser() {
  const s = skala(),
    dx = Math.min(halv, w / (2 * s)),
    dy = Math.min(hoejde / 2, (h - topkant) / (2 * s));
  camera.x = afgraens(camera.x, dx, bredde - dx);
  camera.y = afgraens(camera.y, dy, hoejde - dy);
}
function format() {
  flyt = ramme = knib = null;
  fingre.clear();
  sidst = performance.now();
  if (hoejformat()) {
    el('besked').hidden = true;
    fjernInfo();
    skriv('ventestatus', by.startet && !by.vundet ? 'Tiden står stille ved ' + ur(by.tid) + '.' : '');
    return;
  }
  w = innerWidth;
  h = innerHeight;
  dpr = Math.min(devicePixelRatio || 1, 2);
  verden.width = Math.round(w * dpr);
  verden.height = Math.round(h * dpr);
  mini.width = Math.round(mini.clientWidth * dpr);
  mini.height = Math.round(mini.clientHeight * dpr);
  topkant = document.querySelector('header').offsetHeight;
  bundkant = document.querySelector('footer').offsetTop;
  grund = Math.min(Math.max(w / bredde, (h - topkant) / hoejde), w / 1350, (bundkant - topkant) / 365);
  centrum = Math.min((h + topkant) / 2, bundkant - 153 * grund - 9);
  graenser();
  forrigeMini = placeringFoer = '';
  havnetekst();
}
function nulstil() {
  if (hoejformat()) return;
  Object.assign(camera, { x: halv, y: 470, z: 1 });
  graenser();
}
function zoom(trin, x = w / 2, y = centrum) {
  const [u, v] = lokalt(x, y);
  camera.z = afgraens(camera.z + trin * 0.25, 0.5, 3);
  camera.x = u - (x - w / 2) / skala();
  camera.y = v - (y - centrum) / skala();
  graenser();
}
function centrer(x, y) {
  camera.x = x;
  camera.y = y;
  graenser();
}
function billede(b) {
  let [x, y] = hjem[b.id - 1],
    [sx, sy] = skov[b.plads],
    t = b.vej;
  if (b.job === 'bygger') return [1169, 547];
  if (b.job === 'skov' && b.vej < 4) t += resttid;
  if (b.job === 'hjem') t -= resttid;
  const r = t / 4;
  return [x + (sx - x) * r, y + (sy - y) * r + (b.id === 4 ? -39 : -14) * Math.sin(Math.PI * r)];
}
function form(farve, streg, tyk = 1.6) {
  if (farve) {
    ctx.fillStyle = farve;
    ctx.fill();
  }
  if (streg) {
    ctx.strokeStyle = streg;
    ctx.lineWidth = tyk;
    ctx.stroke();
  }
}
function oval(x, y, rx, ry, f, s, a = 1.6) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  form(f, s, a);
}
function linje(p, s, a, f) {
  ctx.beginPath();
  ctx.moveTo(p[0], p[1]);
  for (let i = 2; i < p.length; i += 2) ctx.lineTo(p[i], p[i + 1]);
  if (f) ctx.closePath();
  form(f, s, a);
}
function skygge(x, y, x2, y2, ...farver) {
  const g = ctx.createLinearGradient(x, y, x2, y2);
  farver.forEach((f, i) => g.addColorStop(i / (farver.length - 1), f));
  return g;
}
const dragter = [
  ['#538fcd', '#245789', '#102b50', '#a34817', '#d77c39'],
  ['#8bc6e0', '#307caa', '#113d64', '#c3872e', '#ffd16b'],
  ['#cf5940', '#a03828', '#5b2524', '#b0aaa1', '#efe3c8'],
  ['#89a46c', '#537648', '#254731', '#64311d', '#95512a'],
];
function bonde(b, xy, valgt, t) {
  const [x, y] = xy,
    [lys, midt, moerk, haar, lok] = dragter[b.id - 1],
    streg = '#422817';
  const kvinde = b.id % 2 === 0,
    byg = b.job === 'bygger',
    hug = b.job === 'skov' && b.vej === 4;
  const gaar = b.job === 'hjem' || (b.job === 'skov' && !hug);
  const retning = b.job === 'hjem' || byg || (b.job === 'ledig' && [1, 4].includes(b.id)) ? 1 : -1;
  const takt = rolig ? 0 : Math.sin(11 * t + b.id * 2.4),
    sving = (byg || hug) && !rolig ? (1 + Math.cos(6.7 * t + b.id)) / 2 : 0;
  ctx.save();
  ctx.translate(x, y);
  const stoerrelse = afgraens(0.98 / Math.sqrt(skala()), 0.86, 1.32);
  ctx.scale(stoerrelse, stoerrelse);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  oval(10, 0, 32, 8, '#25160e49');
  oval(3, 0, 22, 6, '#25160e85');
  if (valgt) {
    oval(0, 0, 32, 12, '#86d2ff28', '#0c364cdb', 5);
    oval(0, 0, 32, 12, null, '#88ddff', 3.3);
    oval(0, 0, 28.5, 9.5, null, '#f3ffe6', 1.25);
  }
  ctx.scale(retning, 1);
  // To særskilte ben bevæger sig i modfase. Hælene løftes i skridtet.
  for (const a of [-1, 1]) {
    const gang = gaar ? takt * a : 0,
      dx = 7 * a + gang * 9,
      dy = -3 - Math.max(0, gang) * 6;
    linje([6 * a, -31, dx + 2, -17, dx, dy - 1], streg, 10);
    linje([6 * a, -31, dx + 2, -17, dx, dy - 1], '#6c5240', 7);
    linje([dx, -12, dx, dy, dx + 6, dy], '#462815', 7);
    linje([dx - 3, dy - 7, dx + 3, dy - 7], '#d19153', 1.7);
  }
  ctx.translate(0, gaar ? -Math.abs(takt) * 3 : !rolig ? Math.sin(t * 2 + b.id) * 0.75 : 0);
  const arm = gaar ? -takt * 5 : 0;
  linje([7, -48, 14, -37, 15 + arm, -31], streg, 11);
  linje([7, -48, 14, -37, 15 + arm, -31], moerk, 8);
  oval(15 + arm, -30, 4, 5, '#ce8153', streg);
  const faa = kvinde ? -12 : -22;
  linje(
    [-12, -48, -8, -53, 7, -54, 13, -46, 10, -36, 15, faa, 3, faa + 2, -16, faa, -11, -35],
    streg,
    2,
    skygge(-13, -40, 13, -40, lys, midt, moerk),
  );
  linje([-13, faa - 2, 1, faa, 13, faa - 2], '#ddb266', 2);
  linje([-11, -36, 2, -34, 11, -36], '#452715', 5);
  linje([-10, -38, 3, -36, 10, -37], '#a66836', 1.4);
  oval(4, -35, 2.4, 2.3, '#f5cb6a', '#694212', 1);
  linje([-8, -53, 2, -44, 11, -52], '#ffda88', 2);
  linje([3, -48, 6, -44, 3, -40, 0, -44, 3, -48], '#f4e3b4', 1, '#61b8f4');
  ctx.save();
  ctx.translate(0, -56 + sving * 1.6);
  oval(-2, -6, 12, 12, haar, streg);
  oval(2, -5, 10, 12, skygge(-6, -9, 10, 0, '#ffd397', '#efa76e', '#b8592e'), streg, 1.35);
  linje([11, -7, 14, -3, 10, -2], '#a25427', 1, '#f3b577');
  if (!kvinde) {
    linje([-6, -5, 1, 1, 6, -2, 12, 0, 11, 6, 6, 11, -1, 9, -7, 3], streg, 1.25, haar);
    linje([-2, 3, 2, 7, 3, 5], lok, 1.6);
  } else {
    linje([5, 2, 9, 1], '#823d29', 1.4);
    for (let i = 0; i < 5; i++) oval(-10 - i * 0.9, -4 + 4 * i, 4, 4.2, i % 2 ? haar : lok, '#693619', 1);
  }
  oval(-6, -3, 2.5, 3.8, '#ecaa72', '#a1512a', 0.9);
  linje([3, -9, 9, -8], haar, 2.1);
  oval(7, -6, 1.2, 1.6, '#21160f');
  if (b.id === 1 || b.id === 4) {
    const fed = b.id === 1 ? '#18365c' : '#ac5d1d',
      glimt = b.id === 1 ? '#507aa0' : '#fac45c';
    linje(
      [-13, -4, -16, -11, -11, -18, 0, -21, 9, -17, 13, -11, 0, -10, -9, -5],
      streg,
      1.8,
      skygge(-8, -20, 4, -7, glimt, fed),
    );
    linje([-12, -5, -3, -10, 11, -12], glimt, 3);
  } else if (b.id === 2) {
    linje([-13, -5, -13, -13, -7, -19, 2, -20, 11, -15, 13, -9, 4, -13, -7, -6], streg, 1.6, lok);
    linje([-11, -9, -5, -16, 3, -17], '#fff4bf', 1.7);
  } else {
    oval(1, -13, 8, 5.6, '#fac394');
    linje([-11, -12, -12, -6, -9, -1], lok, 4);
  }
  ctx.restore();
  // En økse og en hammer har forskellige hoveder og svinger om håndleddet.
  const arbejder = hug || byg,
    haand = arbejder ? [15 + sving * 9, -54 + sving * 18] : [-5 - arm, -30];
  const aerm = kvinde ? '#ead6a4' : midt;
  linje([-10, -46, -6, -36, ...haand], streg, 11);
  linje([-10, -46, -6, -36, ...haand], aerm, 8);
  linje([-12, -46, -8, -37], kvinde ? '#fff1c5' : lys, 2);
  if (arbejder || b.id === 1 || b.job === 'skov') {
    ctx.save();
    ctx.translate(...haand);
    ctx.rotate(arbejder ? -0.69 + sving * 2.65 : 1.05 + arm * 0.03);
    linje([0, 8, 0, -26], streg, 5);
    linje([0, 8, 0, -26], '#d29046', 2.4);
    if (byg) linje([-7, -27, 9, -27, 9, -19, -7, -19], '#4b2915', 1.5, '#c18241');
    else {
      linje([-4, -26, 4, -26, 9, -30, 14, -18, 4, -20, -4, -19], '#382b21', 1.6, '#82909a');
      linje([9, -29, 13, -19], '#f7faf1', 2);
    }
    ctx.restore();
    if (arbejder && sving > 0.87)
      for (let f = 0; f < 3; f++) oval(44 + f * 7, -26 + 6 * f + sving * 6, 2.6, 1, '#ffeaaa');
  }
  oval(...haand, 4, 4.6, '#f0af71', '#6d351f', 1.3);
  if (valgt) {
    const yy = -92 + (rolig ? 0 : Math.sin(t * 3) * 2.1);
    linje([0, yy - 7, 6, yy, 0, yy + 8, -6, yy], '#123650', 2, '#83deff');
    linje([0, yy - 5, 0, yy + 5, -4, yy], null, 0, '#efffff');
  }
  ctx.restore();
}
function kaj(t) {
  const niveau = by.havn,
    omrids = [1158, 530, 1258, 476, 1407, 554, 1305, 611, 1158, 530];
  ctx.save();
  ctx.lineJoin = 'round';
  if (niveau === null) {
    ctx.setLineDash([12, 8]);
    ctx.lineDashOffset = -t * 8;
    linje(omrids, '#123b4f99', 6, '#e1e9ce39');
    linje(omrids, '#fff0bb', 3);
    ctx.setLineDash([]);
    ctx.drawImage(redskaber, 627, 627, 627, 627, 1249, 506, 64, 64);
  } else {
    oval(1306, 586, 117, 43, '#0925235e');
    if (niveau < 12) {
      linje(omrids, '#5b402caa', 4, '#65352144');
      for (const [x, y] of [
        [1177, 530],
        [1263, 485],
        [1395, 553],
        [1308, 602],
      ]) {
        linje([x, y + 26, x, y - 24], '#392118', 18);
        linje([x - 3, y + 22, x - 3, y - 24], '#90603a', 10);
        oval(x, y - 24, 9, 4, '#fccb7a', '#4c2814');
      }
      if (niveau >= 3) {
        linje([1180, 524, 1310, 593], '#673b22', 13);
        linje([1265, 479, 1391, 548], '#673b22', 13);
        for (let i = 0; i < niveau - 3; i++) {
          const x = 1176 + i * 15,
            y = 516 + i * 8;
          linje([x, y, x + 87, y - 44], '#43291c', 15);
          linje([x, y, x + 87, y - 44], i % 2 ? '#cf8851' : '#e3a15e', 12);
        }
      }
    } else {
      // Den eksisterende bro ses fra den modsatte bred.
      ctx.save();
      ctx.translate(1281, 436);
      ctx.scale(-1, 1);
      ctx.drawImage(bro, -151, 0, 302, 227);
      ctx.restore();
      linje([1267, 498, 1267, 387], '#412713', 8);
      linje([1265, 498, 1265, 387], '#cf9257', 3);
      linje([1269, 391, 1320, 398, 1314, 430, 1269, 420], '#123956', 1.5, '#255991');
      linje([1291, 397, 1299, 409, 1291, 419, 1283, 408, 1291, 397], '#ffe8ab', 3);
      if (by.koe.length) {
        for (let i = 0; i <= by.koe[0]; i++) {
          linje(
            [1372 + 13 * i, 617 - 6 * i, 1398 + 13 * i, 640 - 6 * i, 1426 + 13 * i, 640 - 6 * i],
            '#603818',
            6,
          );
          linje(
            [1372 + 13 * i, 615 - 6 * i, 1398 + 13 * i, 638 - 6 * i, 1426 + 13 * i, 638 - 6 * i],
            '#ecac6a',
            2,
          );
        }
      }
    }
  }
  if (by.vundet) {
    oval(1461, 613, 124, 39, '#071e21a1');
    oval(1460, 614, 141, 48, null, '#defbf8b3', 3);
    ctx.drawImage(redskaber, 0, 627, 625, 627, 1312, 374, 297, 297);
  }
  ctx.restore();
}
function liv(t) {
  if (rolig) return;
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < 90; i++) {
    const x = 1340 + ((i * 53) % 335) + 6 * Math.cos(t + i),
      y = (i * 107) % 941;
    ctx.globalAlpha = 0.38 * Math.pow(Math.max(0, Math.sin(i * 42 + t * 2)), 4);
    linje([x - 5, y + 1, x, y, x + 6, y + 1], '#fffde6', 1.8);
  }
  for (let i = 0; i < 22; i++) {
    ctx.globalAlpha = Math.max(0, 0.64 * Math.sin(t + i));
    oval(
      144 + ((i * 171) % 815) + Math.sin(t * 0.6 + i) * 19,
      435 + ((i * 49) % 243) + Math.sin(i * 34 + t * 0.37) * 45,
      1.9,
      1.3,
      '#ffec91',
    );
  }
  ctx.restore();
}
function anbring(id, x, y, extra = 0) {
  let [a, b] = skaerm(x, y);
  const tag = el(id),
    ruim = tag.offsetWidth / 2 + 6;
  if (id === 'skovsted' && camera.z <= 1) {
    const opgave = el('opgave').getBoundingClientRect();
    const fri = opgave.bottom + tag.offsetHeight + 5;
    if (a - ruim < opgave.right && b < fri) {
      a = Math.min(a, opgave.left + ruim);
      b = fri;
    }
  }
  if (camera.z <= 1) a = afgraens(a, ruim, w - ruim);
  tag.style.left = Math.round(a) + 'px';
  tag.style.top = Math.round(b + extra) + 'px';
}
function steder() {
  const nu = [camera.x, camera.y, camera.z, by.havn, by.koe.length, by.skov, by.startet].join(',');
  if (nu === placeringFoer) return;
  placeringFoer = nu;
  const lille = h < 500;
  anbring('skovsted', 283, lille ? 425 : 403);
  if (el('gevinst').classList.contains('vis')) placeringGevinst();
  anbring('hussted', 813, lille ? 332 : 284);
  anbring('havnsted', 1294, by.havn === 12 ? 365 : 442);
  if (!el('produktion').hidden) anbring('produktion', 1305, 653);
}
function miniature() {
  if (!mini.width) return;
  const key = [camera.x, camera.y, camera.z, by.tid, by.vundet, valg].join(',');
  if (key === forrigeMini) return;
  forrigeMini = key;
  const m = mini.getContext('2d'),
    mx = mini.width / bredde,
    my = mini.height / hoejde;
  m.drawImage(land, 0, 0, mini.width, mini.height);
  m.fillStyle = '#06182043';
  m.fillRect(0, 0, mini.width, mini.height);
  m.lineWidth = dpr * 1.2;
  m.strokeStyle = '#fff3c7';
  const [x, y] = lokalt(0, topkant),
    [x2, y2] = lokalt(w, h);
  const l = Math.max(dpr, x * mx),
    u = Math.max(dpr, y * my);
  m.strokeRect(l, u, Math.min(mini.width - dpr, x2 * mx) - l, Math.min(mini.height - dpr, y2 * my) - u);
  folkXY.forEach(([a, b], i) => {
    m.beginPath();
    m.arc(a * mx, b * my, 3.3 * dpr, 0, 2 * Math.PI);
    m.fillStyle = valg & (1 << i) ? '#ffed8a' : '#6dcaff';
    m.strokeStyle = '#121f26';
    m.stroke();
    m.fill();
  });
}
function tegn() {
  if (hoejformat() || !grund) return;
  const s = skala(),
    [x, y] = skaerm(0, 0),
    t = tidAnimation;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (x > 0.1 || y > topkant + 0.1 || y + s * hoejde < h - 0.1) {
    ctx.fillStyle = skygge(0, 0, w, h, '#142d33', '#1d4041', '#153338', '#0e252d');
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#c19f5d';
    ctx.lineWidth = 2;
    ctx.strokeRect(x - 2, y - 2, bredde * s + 4, hoejde * s + 4);
  }
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.drawImage(land, 0, 0);
  liv(t);
  kaj(t);
  folkXY = by.folk.map(billede);
  by.folk
    .slice()
    .sort((a, b) => folkXY[a.id - 1][1] - folkXY[b.id - 1][1])
    .forEach((b) => bonde(b, folkXY[b.id - 1], valg & (1 << (b.id - 1)), t));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (ramme) {
    const [x, y, a, b] = ramme;
    ctx.fillStyle = '#67ceff2e';
    ctx.strokeStyle = '#b9eaff';
    ctx.lineWidth = 1.5;
    ctx.fillRect(x, y, a - x, b - y);
    ctx.strokeRect(x, y, a - x, b - y);
  }
  steder();
  miniature();
}
