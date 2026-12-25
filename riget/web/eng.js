// Udsnit af det originale gennemsigtige billedark. Fodpunktet er midt under figuren.
const brikker6 = {
  langhus: [8, 20, 430, 360],
  gaard: [435, 49, 390, 343],
  vagtstue: [851, 29, 400, 356],
  taarn: [70, 399, 235, 380],
  vaern: [376, 429, 484, 331],
  byg: [867, 411, 376, 353],
  bonde: [32, 785, 314, 453],
  okse: [375, 794, 421, 451],
  bue: [845, 767, 381, 481],
};
function malBrik6(g, navn, x, y, str, omvendt = false) {
  const r = brikker6[navn],
    k = str / Math.max(r[2], r[3]);
  g.save();
  g.translate(x, y);
  if (omvendt) g.scale(-1, 1);
  g.drawImage(el('ark6'), ...r, (-k * r[2]) / 2, -k * r[3], k * r[2], k * r[3]);
  g.restore();
}
function slagmark6(kald) {
  const c = el('flade6'),
    g = c.getContext('2d', { alpha: false }),
    bag = document.createElement('canvas'),
    b = bag.getContext('2d'),
    taage = document.createElement('canvas'),
    m = taage.getContext('2d');
  let w = 1,
    h = 1,
    z = 1,
    cx = 0.5,
    cy = 0.5,
    f = 1,
    dpi = 1,
    ny = true,
    seneste = null,
    tid = -1,
    rammer = [],
    træk,
    knib,
    peger = new Map(),
    nu = 0,
    foer = null,
    syn;
  const punkt = ([x, y]) => [w * (0.5 + z * ((x + 0.5) / 33 - cx)), h * (0.5 + z * ((y + 0.5) / 19 - cy))];
  const felt = ([x, y]) => [
    Math.floor((cx + (x / w - 0.5) / z) * 33),
    Math.floor((cy + (y / h - 0.5) / z) * 19),
  ];
  const sted = (e) => {
    const r = c.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  const mini = el('mini6'),
    mg = mini.getContext('2d');
  function minikort(d) {
    mini.hidden = z <= 1;
    if (mini.hidden) return;
    mg.drawImage(el('eng6'), 0, 0, 330, 190);
    mg.fillStyle = '#06182670';
    mg.fillRect(0, 0, 330, 190);
    const port = d.forsvar || (d.m7 && !d.m7.maal) ? [] : [{ p: d.torv, fjende: !d.ur }];
    for (const a of [...d.huse, ...d.folk, ...d.fjender, ...port]) {
      const [x, y] = a.p;
      const r = a.job || (a.fjende && a.id) ? 5 : 8;
      mg.fillStyle = '#0a181e';
      mg.fillRect(10 * x + 3 - r, 10 * y + 3 - r, 2 * r + 4, 2 * r + 4);
      mg.fillStyle = a.fjende ? '#ff785f' : '#74dbff';
      mg.fillRect(10 * x + 5 - r, 10 * y + 5 - r, 2 * r, 2 * r);
    }
    mg.strokeStyle = '#ffeca1';
    mg.lineWidth = 4;
    mg.strokeRect(330 * (cx - 0.5 / z), 190 * (cy - 0.5 / z), 330 / z, 190 / z);
  }
  function flytMini(e) {
    const r = mini.getBoundingClientRect();
    kamera((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
  }
  mini.onpointerdown = (e) => {
    mini.setPointerCapture(e.pointerId);
    flytMini(e);
  };
  mini.onpointermove = (e) => {
    if (mini.hasPointerCapture(e.pointerId)) flytMini(e);
  };
  function format() {
    const r = c.getBoundingClientRect();
    w = Math.max(1, r.width);
    h = Math.max(1, r.height);
    dpi = Math.min(2, window.devicePixelRatio || 1);
    for (const a of [c, bag, taage]) {
      a.width = Math.round(w * dpi);
      a.height = Math.round(h * dpi);
      a.getContext('2d').setTransform(dpi, 0, 0, dpi, 0, 0);
    }
    ny = true;
  }
  function kamera(x, y, zoom = z) {
    z = hold(zoom, 0.5, 3);
    const kant = Math.min(0.5, 0.5 / z);
    cx = hold(x, kant, 1 - kant);
    cy = hold(y, kant, 1 - kant);
    ny = true;
  }
  function zoom(n, x = w / 2, y = h / 2) {
    const v = 1 / z - 1 / hold(n, 0.5, 3);
    kamera(cx + (x / w - 0.5) * v, cy + (y / h - 0.5) * v, n);
  }
  function centrer(p) {
    kamera((p[0] + 0.5) / 33, (p[1] + 0.5) / 19, Math.max(1.5, z));
  }
  function gulv(ctx, x, y, r, l, farve, kant, bred = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, r, l, 0, 0, Math.PI * 2);
    ctx.fillStyle = farve;
    ctx.fill();
    if (kant) {
      ctx.strokeStyle = kant;
      ctx.lineWidth = bred;
      ctx.stroke();
    }
  }
  function skrift(t, x, y, size, farve = '#fff7d5') {
    g.font = `bold ${size}px Arial`;
    g.fillStyle = farve;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(t, x, y);
  }
  function skilt(t, x, y, side = '', lille = false) {
    if (x < 0 || x > w || y < 0 || y > h) return;
    let s = hold(f * (lille ? 0.32 : 0.41), w < 660 ? 10 : 12, lille ? 14 : 17);
    g.font = `bold ${s}px Georgia`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const a = g.measureText(t).width / 2 + s * 0.65;
    x = hold(x, a + 3, w - a - 3);
    y = hold(y, s + 2, h - s - 2);
    g.beginPath();
    g.roundRect(x - a, y - s * 0.83, a * 2, s * 1.66, 4);
    g.fillStyle = side === 'rod' ? '#611f16ee' : side === 'blaa' ? '#0c344ced' : '#162619e8';
    g.fill();
    g.lineWidth = 1;
    g.strokeStyle = side === 'blaa' ? '#b4e6f9' : '#f3d288';
    g.stroke();
    g.fillStyle = '#ffedbd';
    g.fillText(t, x, y + 0.5);
  }
  function bane(d) {
    const x = w * (0.5 - z * cx),
      y = h * (0.5 - z * cy);
    b.fillStyle = '#081f25';
    b.fillRect(0, 0, w, h);
    b.drawImage(el('eng6'), x, y, w * z, h * z);
    const gradient = b.createRadialGradient(w / 2, h / 2, 0.27 * h, w / 2, h / 2, 0.64 * w);
    gradient.addColorStop(0, '#1b261400');
    gradient.addColorStop(1, '#0e271a52');
    b.fillStyle = gradient;
    b.fillRect(0, 0, w, h);
    // Krigståge bevarer det kendte landskab. Rust bestemmer hvilke fjender der kan tegnes.
    m.globalCompositeOperation = 'source-over';
    m.clearRect(0, 0, w, h);
    m.fillStyle = '#04142be0';
    m.globalAlpha = 0.55;
    m.fillRect(x, y, w * z, h * z);
    m.globalAlpha = 1;
    m.globalCompositeOperation = 'destination-out';
    for (const [p, r] of [
      [d.hjem, 6],
      ...d.folk.map((a) => [a.p, a.job === 'vagt' && !a.vej.length ? 10 : 4]),
    ]) {
      const [u, v] = punkt(p);
      const rad = Math.max(w / 33, h / 19) * z * r;
      const q = m.createRadialGradient(u, v, rad * 0.48, u, v, rad * 1.22);
      q.addColorStop(0, 'black');
      q.addColorStop(1, 'transparent');
      gulv(m, u, v, rad * 1.23, rad * 1.23, q);
    }
    b.drawImage(taage, 0, 0, w, h);
    minikort(d);
    ny = false;
  }
  function fane(x, y, rod) {
    g.lineWidth = 2;
    g.strokeStyle = '#503510';
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x, y - f * 1.3);
    g.stroke();
    let top = y - f * 1.33,
      s = f * 0.78;
    g.beginPath();
    g.moveTo(x, top);
    g.lineTo(x + s, top + 0.07 * s);
    g.lineTo(x + s * 0.69, top + s * 0.35);
    g.lineTo(x + s, top + s * 0.64);
    g.lineTo(x, top + s * 0.59);
    g.closePath();
    g.lineWidth = 1;
    g.strokeStyle = '#ffdc8a';
    g.fillStyle = rod ? '#b62d21' : '#145c92';
    g.fill();
    g.stroke();
    skrift(rod ? 'Ⅱ' : '◆', x + s * 0.37, top + s * 0.32, f * 0.29);
  }
  function liv(x, y, u, r, rod = false) {
    const a = hold(r, 0, 1);
    g.fillStyle = '#0c191c';
    g.fillRect(x - u / 2 - 1, y - 1, u + 2, 5);
    g.fillStyle = rod ? '#ff785f' : a < 0.32 ? '#ffbf57' : '#7fe7ae';
    g.fillRect(x - u / 2, y, u * a, 3);
  }
  function ring(x, y, r) {
    gulv(g, x, y, r, r * 0.44, '#ffd65945', '#273529', 4.5);
    gulv(g, x, y, r, r * 0.44, 'transparent', '#ffe88f', 2.4);
  }
  function objekt(o, x, y, bred, hoej) {
    rammer.push({ o, x, y, bred, hoej });
  }
  function bygning(a, d, s) {
    const [x, y] = punkt(a.p),
      port = a.slags === 'vaern',
      valgt = s.hus === a.id;
    const str =
        f *
        (a.rest ? 2.45 : { langhus: 3.85, vagtstue: 3.1, taarn: 3.15, gaard: 2.86, vaern: 4.15 }[a.slags]),
      bund = y + f * 0.42;
    const bred = a.slags === 'taarn' ? str * 0.58 : str,
      hoej = str * (port ? 0.67 : 0.84);
    gulv(g, x, bund - 0.26 * f, bred * 0.51, 0.42 * f, '#26190768');
    if (valgt) ring(x, bund - f * 0.28, bred * 0.53);
    if (!port || a.liv !== 0) {
      malBrik6(g, a.rest ? 'byg' : a.slags, x, bund, str);
      if (!a.rest && a.slags !== 'gaard') fane(x + bred * 0.32, bund - hoej * 0.68, port);
    } else {
      gulv(g, x, y, f * 1.48, f * 0.7, '#6e563393', '#ffd891', 1.8);
      fane(x, y, !d.ur);
    }
    if (a.slags === 'langhus' && a.liv > 0) {
      for (let i = 0; i < 5; i++) {
        const t = (nu / 4400 + i * 0.2) % 1;
        gulv(
          g,
          x + f * (0.65 + t * 0.62),
          bund - str * 0.71 - t * f * 1.7,
          f * (0.06 + 0.23 * t),
          f * (0.06 + 0.19 * t),
          'rgba(245,238,205,' + 0.35 * (1 - t) + ')',
        );
      }
    }
    const folkVedHus = d.folk.some((f) => samme6(f.p, a.p));
    const tekstY = folkVedHus ? bund - hoej - f * 0.65 : bund + f * 0.35;
    if (d.forsvar && a.slags === 'langhus')
      skilt(
        d.ur ? 'Under angreb · ' + d.ur + '/45' : d.m7.by + ' · Værn ' + d.vaern,
        x,
        bund - hoej - f * 0.45,
        d.ur ? 'rod' : 'blaa',
        true,
      );
    else if (a.rest) skilt('Bygger · ' + a.rest + ' s', x, tekstY, '', true);
    else if (a.ko?.length) skilt('Kø ' + a.ko.length + ' · ' + a.ko[0].tid + ' s', x, tekstY, 'blaa', true);
    else if (port || (!oevelse86.aktiv && a.slags === 'langhus' && f > 25 && !folkVedHus)) {
      let titel = port
        ? d.ur
          ? 'Overtagelse ' + d.ur + '/45'
          : a.liv === 0
            ? 'Åbent torv'
            : d.m7?.maal || 'Østtorvet'
        : d.m7?.by || navne6[a.slags];
      const besat =
        port && (d.ur || d.folk.some((f) => Math.abs(f.p[0] - a.p[0]) + Math.abs(f.p[1] - a.p[1]) <= 2));
      skilt(titel, x, besat ? y - f * 2.85 : bund + Math.max(12, f * 0.36), port && !d.ur ? 'rod' : 'blaa');
    }
    const fuld = port && d.m7 ? 12 : max6[a.slags];
    if (a.liv != null && a.liv > 0 && !a.rest && (valgt || a.liv < fuld))
      liv(x, bund - hoej - f * 0.18, f * 1.95, a.liv / fuld, port);
    objekt(a, x, bund - hoej * 0.36, bred * 0.91, hoej + f * 0.6);
  }
  function mand(a, d, s, andre, i) {
    const [x0, y0] = punkt(a.p),
      b = foer?.get(a.id);
    const [x1, y1] = b ? punkt(b) : [x0, y0];
    const ro = d.m8 && liv85.ro;
    const frem = ro ? 1 : Math.min(1, s.del * 1.35);
    const gaar = b && (b[0] !== a.p[0] || b[1] !== a.p[1]) && frem < 1;
    const vedHus = d.huse.some((h) => samme6(h.p, a.p)) || samme6(a.p, d.torv);
    const v = andre > 1 ? (i * Math.PI * 2) / andre : 0,
      r = andre > 1 ? f * Math.min(1.75, 0.48 + andre * 0.14) : 0;
    const x = x1 + (x0 - x1) * frem + Math.cos(v) * r,
      y = y1 + (y0 - y1) * frem + Math.sin(v) * r * 0.69 + (vedHus ? 0.62 * f : 0);
    const valgt = s.valgte.includes(a.id),
      u = f * (a.slags === 'bonde' ? 1.31 : 1.55) * (andre > 2 ? 0.82 : 1),
      farve = a.fjende ? '#ff7053' : '#59c1fa';
    const job = ['skov', 'sten', 'byg', 'lap', 'mark'].includes(a.job) && !a.vej.length;
    const aktiv = !ro && !d.slut;
    const slag = s.slag.find((t) => t[4] === a.id);
    const skub = slag ? Math.sin(frem * Math.PI) * u * 0.13 * Math.sign(slag[1][0] - a.p[0]) : 0;
    gulv(g, x, y, u * 0.45, u * 0.19, '#24130075', farve, 1.8);
    if (valgt) ring(x, y, u * 0.54);
    const hop = gaar ? Math.abs(Math.sin(4 * Math.PI * frem)) * u * 0.07 : 0;
    const vender = gaar ? x0 > x1 : a.fjende ? false : true;
    if (d.m8) {
      const ramt = s.slag.some((t) => t[5] === a.id);
      const pose = figurer85.positur(a, b, slag, ramt, s.del, ro);
      figurer85.mal(g, a, x, y, u, ...pose, ro ? null : s);
    } else malBrik6(g, a.slags, x + skub, y + u * 0.06 - hop, u, a.slags === 'bue' ? !vender : vender);
    if (job && aktiv) {
      const t = d.m8 ? Math.max(0, (s.del - 0.6) / 0.4) : (nu / 1250 + a.id / 3) % 1;
      for (let j = 0; j < 3; j++)
        gulv(
          g,
          x + u * (0.24 + 0.19 * j * t),
          y - u * (0.2 + 0.65 * t * (1 - t) * 2.1 + j * 0.14),
          f * 0.05,
          f * 0.05,
          'rgba(255,232,152,' + (t > 0 ? 1 - t : 0) + ')',
        );
    }
    const haut = y - u * 1.04;
    if (valgt || a.liv < max6[a.slags] || a.fjende) liv(x, haut, u * 0.71, a.liv / max6[a.slags], a.fjende);
    const badge = a.proviant ? '4' : a.fjende ? '▼' : a.job === 'fri' && a.slags === 'bonde' ? '!' : '';
    if (badge) {
      const rad = hold(f * 0.2, 6, 12);
      gulv(
        g,
        x + u * 0.29,
        haut + rad,
        rad,
        rad,
        a.proviant ? '#8f5607' : a.fjende ? '#a22214' : '#00557c',
        '#ffe8a6',
      );
      skrift(badge, x + u * 0.29, haut + rad, rad * 1.42);
    }
    objekt(a, x, y - u * 0.42, Math.max(u * 0.85, 20), Math.max(u * 1.1, 22));
  }
  function spor(liste, farve) {
    if (liste.length < 2) return;
    g.beginPath();
    for (const p of liste) g.lineTo(...punkt(p));
    g.strokeStyle = '#101e21ad';
    g.lineWidth = 4;
    g.stroke();
    g.setLineDash([5, 4]);
    g.strokeStyle = farve;
    g.lineWidth = 2;
    g.stroke();
    g.setLineDash([]);
    gulv(g, ...punkt(liste.at(-1)), f * 0.19, f * 0.19, farve, '#202821', 1.5);
  }
  function billede(d, s) {
    if (!d) return;
    if (tid !== d.tid || seneste !== d) {
      if (tid !== d.tid) foer = tid + 1 === d.tid ? sidsteFolk(seneste) : null;
      tid = d.tid;
      seneste = d;
      ny = true;
    }
    syn = s;
    const ro = d.m8 && liv85.ro;
    nu = ro ? 0 : s.nu;
    s.slag = d.tid === s.indlaest || ro ? [] : d.traef;
    f = Math.max(15, Math.min(w / 33, h / 18) * 1.02) * z;
    if (oevelse86.nr === 2) {
      const hus = d.huse.find((a) => a.slags === 'vagtstue');
      const skilt = el('hus87');
      skilt.hidden = hus.id === s.hus || !!plan85.antal || oevelse86.traener;
      if (!skilt.hidden) {
        const [x, y] = punkt(hus.p);
        skilt.style.left = hold(x, 66, w - 66) + 'px';
        skilt.style.top = hold(y - 2.25 * f - 54, 6, h - 54) + 'px';
      }
    }
    if (ny) bane(d);
    g.drawImage(bag, 0, 0, w, h);
    rammer = [];
    for (let i = 0; i < 25; i++) {
      const y = ((nu / 1900 + i * 1.373) % 19) - 0.5;
      if (Math.abs(y - 4) < 0.85 || Math.abs(y - 13) < 0.8) continue;
      const [a, b] = punkt([16 + 0.84 * Math.sin(i * 9.851), y]);
      gulv(g, a, b, f * 0.076, f * 0.017, '#ebffff70');
    }
    if (s.grunde)
      for (const p of s.grunde) {
        const [x, y] = punkt(p);
        gulv(g, x, y, 0.28 * f, 0.21 * f, '#103b33a8', '#dcfbb9', 1.15);
      }
    for (const a of d.folk) if (s.valgte.includes(a.id)) spor([a.p, ...a.vej], '#ffe994');
    if (s.sti) spor(s.sti, '#ceffcf');
    for (const [i, p] of [d.skov, d.brud].entries()) {
      const [x, y] = punkt(p);
      for (let j = 0; j < 5; j++) {
        const u = f * (1.12 - (j % 2) * 0.15);
        g.drawImage(
          el('ress6'),
          i * 128,
          0,
          64,
          64,
          x + f * (0.44 * Math.cos(j * 2.6) - 0.62),
          y + f * (0.4 * Math.sin(j * 2.6) - 0.86),
          u,
          u,
        );
      }
      if (oevelse86.nr !== 2) skilt((i ? 'Sten · ' : 'Skov · ') + d.rest[i], x, y + f * 0.61, '', true);
      objekt({ ress: i, p }, x, y, 2.4 * f, 2.4 * f);
    }
    const bygninger = [...d.huse];
    if (!d.forsvar && (!d.m7 || d.m7.maal))
      bygninger.push({ slags: 'vaern', id: 3, p: d.torv, liv: d.vaern });
    for (const a of bygninger.sort((a, b) => a.p[1] - b.p[1])) bygning(a, d, s);
    if (s.placering) {
      const [x, y] = punkt(s.placering);
      ring(x, y, f);
      if (s.grunde) {
        g.globalAlpha = 0.69;
        malBrik6(g, s.ordre, x, y + f * 0.25, 2.7 * f);
        g.globalAlpha = 1;
      }
    }
    for (const [, slags, p, t] of d.sidst)
      if (t < d.tid) {
        const [x, y] = punkt(p);
        g.globalAlpha = 0.47;
        g.filter = 'grayscale(1)';
        malBrik6(g, slags, x, y, f);
        g.filter = 'none';
        g.globalAlpha = 1;
        skrift('?', x, y, 12);
      }
    const grupper = new Map();
    for (const a of [...d.folk, ...d.fjender]) {
      if (a.job === 'vagt' && !a.vej.length) continue;
      const id = a.p.join();
      if (!grupper.has(id)) grupper.set(id, []);
      grupper.get(id).push(a);
    }
    for (const flok of grupper.values()) flok.forEach((a, i) => mand(a, d, s, flok.length, i));
    if (d.m8 && !ro && d.tid !== s.indlaest && s.del < 0.8) {
      for (const [p, slags, fjende] of d.fald) {
        const [x, y] = punkt(p);
        figurer85.mal(g, { slags, fjende }, x, y, 1.45 * f, 'fald', Math.floor(s.del * 10), fjende ? 5 : 3);
      }
    }
    for (const [fra, til, bue, fjende] of s.slag) {
      if (d.m8 && s.del < (bue ? 0.25 : 0.38)) continue;
      const [x, y] = punkt(fra),
        [u, v] = punkt(til),
        t = Math.min(1, d.m8 ? (s.del - 0.25) / 0.29 : s.del * 2.2);
      if (t < 1 && bue) {
        const a = x + t * (u - x),
          b = y + t * (v - y) - f * (0.44 + 0.54 * Math.sin(Math.PI * t));
        g.strokeStyle = fjende ? '#ff8964' : '#fff1c0';
        g.lineWidth = 2.3;
        g.beginPath();
        g.moveTo(a, b);
        g.lineTo(a + (u - x) * 0.13, b + (v - y) * 0.13);
        g.stroke();
      } else if (s.del < 0.7) {
        for (let i = 0; i < 6; i++)
          gulv(
            g,
            u + Math.cos(i) * f * 0.37,
            v - f * (0.52 - 0.36 * Math.sin(i)),
            f * 0.055,
            f * 0.055,
            '#fff0ab',
          );
      }
    }
    if (træk?.ramme && træk.slut) {
      const [x, y] = træk.start,
        [u, v] = træk.slut;
      g.fillStyle = '#72ddff30';
      g.fillRect(x, y, u - x, v - y);
      g.strokeStyle = '#ffed99';
      g.strokeRect(x, y, u - x, v - y);
    }
  }
  function sidsteFolk(d) {
    return d ? new Map([...d.folk, ...d.fjender].map((a) => [a.id, a.p])) : null;
  }
  function find([x, y]) {
    return rammer
      .filter((r) => Math.abs(r.x - x) < r.bred * 0.52 && Math.abs(r.y - y) < r.hoej * 0.53)
      .sort((a, b) => (a.x - x) ** 2 + (a.y - y) ** 2 - ((b.x - x) ** 2 + (b.y - y) ** 2))[0]?.o;
  }
  c.oncontextmenu = (e) => e.preventDefault();
  c.onwheel = (e) => {
    e.preventDefault();
    zoom(z + (e.deltaY > 0 ? -0.25 : 0.25), ...sted(e));
  };
  c.onpointerdown = (e) => {
    if (!syn) return;
    c.focus({ preventScroll: true });
    c.setPointerCapture(e.pointerId);
    const p = sted(e);
    peger.set(e.pointerId, p);
    if (peger.size > 1) {
      træk = null;
      const [a, b] = [...peger.values()];
      knib = [Math.hypot(a[0] - b[0], a[1] - b[1]), z];
      return;
    }
    const ramme =
      (e.pointerType === 'mouse' && e.button === 0 && !e.altKey && !syn.pan && !syn.ordre) || syn.ramme;
    træk = { start: p, ramme, center: [cx, cy], knap: e.button, skift: e.shiftKey };
  };
  c.onpointermove = (e) => {
    if (!peger.has(e.pointerId)) return;
    const p = sted(e);
    peger.set(e.pointerId, p);
    if (peger.size === 2 && knib) {
      const [a, b] = [...peger.values()];
      const radius = Math.hypot(a[0] - b[0], a[1] - b[1]);
      zoom(
        Math.round(((knib[1] * radius) / Math.max(1, knib[0])) * 4) / 4,
        (a[0] + b[0]) / 2,
        (a[1] + b[1]) / 2,
      );
      return;
    }
    if (!træk) return;
    let dx = p[0] - træk.start[0],
      dy = p[1] - træk.start[1];
    if (Math.hypot(dx, dy) > 6 || træk.slut) {
      træk.slut = p;
      if (!træk.ramme) kamera(træk.center[0] - dx / w / z, træk.center[1] - dy / h / z);
    }
  };
  c.onpointercancel = (e) => {
    peger.delete(e.pointerId);
    træk = null;
    knib = null;
  };
  c.onpointerup = (e) => {
    peger.delete(e.pointerId);
    knib = null;
    const t = træk;
    træk = null;
    if (!t) return;
    const [x, y] = sted(e);
    if (!t.slut) {
      kald({ p: felt([x, y]), o: find([x, y]), højre: t.knap === 2, skift: t.skift });
      return;
    }
    if (t.ramme) {
      const [u, v] = t.start;
      kald({
        valgte: rammer
          .filter((r) => r.o.job && !r.o.fjende && (r.x - x) * (r.x - u) <= 0 && (r.y - y) * (r.y - v) <= 0)
          .map((r) => r.o.id),
        skift: t.skift,
      });
    }
  };
  return {
    format,
    billede,
    centrer,
    fokus: ([x, y]) => kamera((x + 0.5) / 33, (y + 0.5) / 19 - 0.09, 2.2),
    punkt,
    zoom: (n) => zoom(z + n),
    nul: () => kamera(0.5, 0.5, 1),
    pil: (x, y) => kamera(cx + (x / z) * 0.09, cy + (y / z) * 0.09),
    glem: () => {
      seneste = foer = null;
      tid = -1;
      peger.clear();
      træk = null;
      kamera(0.5, 0.5, 1);
    },
  };
}
