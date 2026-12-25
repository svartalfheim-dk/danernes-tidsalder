// Et lokalt koordinatsystem på 100 enheder fra støvle til isse.
// Retning 0 er nord. Skærmens y-akse vender nedad. Tegn armene i
// dybderækkefølge og behold våbnet i samme hånd ved retningsskift.
const figurer85 = (() => {
  const tau = Math.PI * 2;
  // De fire handlinger er samplet ved 60 Hz. Den sidste prøve glider over i
  // den første. Arbejde og angreb følger spilsekundet, hvile følger tiden.
  function kurve(navn, tid) {
    const k = kurver87[navn];
    const pos = (tid % k.seconds) * 60;
    const i = Math.min(Math.floor(pos), Math.round(k.seconds * 60) - 1);
    return (kanal) => {
      const v = k.channels[kanal];
      return v[i] + (v[(i + 1) % v.length] - v[i]) * (pos - i);
    };
  }
  function takt(t, kontakt, sek, slut, varighed) {
    return t < kontakt ? (t / kontakt) * sek : sek + ((t - kontakt) / (slut - kontakt)) * (varighed - sek);
  }
  const gang = [0, 0.7, 1, 0.7, 0, -0.7, -1, -0.7];
  const retning = (dx, dy) => (Math.round((Math.atan2(dx, -dy) * 8) / tau) + 8) % 8;
  function positur(a, b, slag, ramt, del, ro) {
    const gaar = b && !samme6(a.p, b) && del < 0.75;
    const job = ['skov', 'sten', 'byg', 'lap', 'mark'].includes(a.job) && !a.vej.length;
    const vej = slag?.[1] || a.vej?.[0] || a.maal;
    const ret = gaar
      ? retning(a.p[0] - b[0], a.p[1] - b[1])
      : vej && !samme6(vej, a.p)
        ? retning(vej[0] - a.p[0], vej[1] - a.p[1])
        : a.fjende
          ? 5
          : 3;
    if (ro) return ['hvile', 0, ret];
    if (ramt && del >= 0.54 && del < 0.79) return ['ramt', Math.floor((del - 0.54) * 12), ret];
    if (slag && del < 0.75) return ['angreb', Math.floor((del * 8) / 0.75), ret];
    if (gaar) return ['gang', Math.floor((del * 8) / 0.75), ret];
    if (job) return ['arbejde', Math.floor(del * 10), ret];
    return ['hvile', (Math.floor(6 * del) + a.id) % 6, ret];
  }
  function mal(g, a, x, y, u, klip, i, ret, tid) {
    const dx = Math.sin((ret * tau) / 8),
      dy = -Math.cos((ret * tau) / 8),
      side = dx < -0.01 ? -1 : 1;
    const soldat = a.slags === 'okse',
      bue = a.slags === 'bue',
      bonde = !soldat && !bue;
    const gaar = klip === 'gang',
      arbejde = klip === 'arbejde',
      slaar = klip === 'angreb',
      fald = klip === 'fald';
    const skridt = gaar ? gang[i] : 0,
      faldtid = fald ? i / 7 : 0;
    const stoed = klip === 'ramt' ? [0.86, 1, 0.35][i] : 0;
    const t = tid?.del ?? i / (arbejde ? 10 : 8 / 0.75);
    const hvile =
      klip === 'hvile' && tid
        ? kurve('Hvile', (tid.nu / 1000) * (0.95 + (a.id % 7) * 0.017) + a.id * 1.77)
        : () => 0;
    const hug = arbejde
      ? kurve('Hug', takt(t, 0.6, 0.98, 1, 1.65))
      : slaar && !bue
        ? kurve('Udfald', takt(t, 0.38, 0.8, 0.75, 1.56))
        : null;
    const skud = slaar && bue ? kurve('Bueskud', takt(t, 0.25, 1.52, 0.75, 2.8)) : null;
    const spaend = skud ? skud('traek') : 0;
    const knae = hug ? hug('knae') : 0;
    const laen = (hug ? hug('frem') : skud ? skud('frem') : 0) - stoed * 8;
    const hofte = -31 + 2 * Math.abs(skridt) + knae + faldtid * 14;
    const skulder = hofte - 30 + stoed * 4 - hvile('bryst');
    const kant = '#261b17',
      hud = '#f4bf80',
      skygge = '#9b4c29',
      staal = '#c3d6d4',
      lys = '#ffdda0';
    const farve = a.fjende ? '#bc3d29' : bonde ? '#197580' : '#2472a1';
    const moerk = a.fjende ? '#681f23' : '#153353',
      sol = a.fjende ? '#ff8b45' : '#69c8d9';
    g.save();
    g.translate(x, y);
    g.scale(u / 100, u / 100);
    g.lineJoin = g.lineCap = 'round';
    if (fald) {
      g.globalAlpha *= Math.min(1, (1 - faldtid) * 2.7);
      g.rotate(-side * faldtid ** 1.5 * 1.35);
    }
    function streg(p, c, bred) {
      g.strokeStyle = c;
      g.lineWidth = bred;
      g.beginPath();
      for (let j = 0; j < p.length; j += 2) g.lineTo(p[j], p[j + 1]);
      g.stroke();
    }
    function form(p, c, bred = 0) {
      g.beginPath();
      for (let j = 0; j < p.length; j += 2) g.lineTo(p[j], p[j + 1]);
      g.closePath();
      g.fillStyle = c;
      g.fill();
      if (bred) {
        g.strokeStyle = kant;
        g.lineWidth = bred;
        g.stroke();
      }
    }
    function oval(x, y, w, h, c, bred = 0) {
      g.beginPath();
      g.ellipse(x, y, w, h, 0, 0, tau);
      g.fillStyle = c;
      g.fill();
      if (bred) {
        g.strokeStyle = kant;
        g.lineWidth = bred;
        g.stroke();
      }
    }
    function ben(k) {
      const frem = skridt * k * 14,
        loft = gaar ? Math.max(0, gang[(i + 2) % 8] * k) * 7 : 0;
      const fod = k * (6 + Math.abs(dy) * 5) + dx * frem,
        bund = dy * frem * 0.33 - k * dx * 2 - loft - 4;
      const led = [
        k * 7 + hvile('hofte'),
        hofte,
        fod * 0.7 + dx * (4 + loft + knae * 0.65),
        hofte * 0.5 - loft,
        fod,
        bund,
      ];
      streg(led, kant, 13);
      streg(led, k < 0 ? '#61452e' : '#96633e', 8);
      streg([fod, bund - 6, fod, bund, fod + dx * 6, bund], kant, 9);
      streg([fod - 1, bund - 7, fod - 1, bund - 2], '#af7542', 3);
    }
    ben(-side);
    ben(side);
    g.save();
    g.translate(dx * laen + hvile('skulder'), skulder + dy * laen * 0.22);
    function arm(k) {
      const v = k === 1,
        venstre = !v;
      const sx = -k * dy * 14,
        sy = dx * k * 3;
      const frem = hug && v ? hug('arm_x') : 14 + (gaar ? -skridt * k * 16 : 0);
      let haand = sx + dx * frem,
        hy = sy + 17 + dy * frem * 0.38;
      if (hug && v) hy = sy + hug('arm_y') + dy * 9;
      if (venstre && soldat) hy += slaar ? hug('skjold') : -stoed * 12;
      if (bue) {
        const rekyl = skud ? skud('rekyl') : 0;
        haand = (venstre ? 32 : 23 - 21 * spaend - 9 * rekyl) * dx + sx * 0.62;
        hy = sy + 12 - (skud ? 11 * skud('loeft') : 0) + dy * (venstre ? 16 : 6);
      }
      const albue = [sx, sy, (sx + haand) / 2 - k * dy * 6, Math.max(8, hy * 0.6) + 6, haand, hy];
      streg(albue, kant, 13);
      streg(albue, bonde ? '#e4be80' : farve, 9);
      streg(albue.slice(2), skygge, 6);
      if (v && !bue) {
        const h = hug ? hug('vinkel') : -1.29 + 0.17 * skridt + hvile('vaaben');
        g.save();
        g.translate(haand, hy);
        g.rotate(side * h);
        streg([-side * 9, 0, side * 27, 0], kant, 7);
        streg([-side * 9, 0, side * 27, 0], '#cd8b41', 3);
        if (soldat || arbejde) {
          if (a.job === 'mark') {
            streg([side * 25, -2, side * 31, 3, side * 29, 10, side * 19, 14], staal, 4);
          } else if (['byg', 'lap', 'sten'].includes(a.job)) {
            form([19 * side, -8, 30 * side, -8, 30 * side, 10, 19 * side, 10], staal, 2.7);
          } else {
            form([20 * side, -5, 28 * side, -6, 32 * side, 10, 17 * side, 14, 21 * side, 4], '#83969b', 3);
            streg([19 * side, 12, 30 * side, 9], '#fff4d8', 3);
          }
        }
        g.restore();
      }
      if (venstre && bue) {
        const boej = side * (8 + 3 * spaend);
        g.save();
        g.translate(haand, hy);
        g.rotate(slaar ? dx * 0.1 : side * 0.31);
        streg([-boej, -26, -side * (8 + 21 * spaend), 0, -boej, 26], '#fff3b7', 1.8);
        const b = [-boej, -26, -1, -14, 0, 0, -1, 14, -boej, 26];
        streg(b, kant, 6);
        streg(b, '#efb45e', 3.3);
        if (spaend) streg([-side * (8 + 21 * spaend), 0, side * 10, 0], '#fbdfa3', 2.5);
        g.restore();
      }
      oval(haand, hy, 5, 5, hud, 2);
      if (venstre && soldat) {
        const w = 20 - 6 * Math.abs(dx);
        oval(haand, hy, w, 21, '#c7984d', 3);
        oval(haand, hy, w - 3, 18, moerk);
        streg([haand, hy - 16, haand, hy + 16], farve, 6);
        streg([haand - w + 4, hy, haand + w - 4, hy], lys, 3);
        oval(haand, hy, 6, 6, '#91a7a5', 2);
        oval(haand - 1, hy - 2, 3, 2, '#fff9ce');
      }
    }
    const forrest = dx < 0 ? -1 : 1;
    if (dy <= 0.8) arm(-forrest);
    form(
      [-14, -5, 11, -7, 16, 5, 12, 17, 18 - dx * laen, 34, -18 - dx * laen, 34, -13, 15, -18, 4],
      moerk,
      3.8,
    );
    form([-13, -4, 5, -4, 7, 18, 3 - dx * laen, 30, -15 - dx * laen, 30, -10, 11], bonde ? '#c79358' : farve);
    streg([-13, -1, -7, -4, 6, -3], sol, 4);
    streg([-12, 19, 12, 19], kant, 6);
    streg([-4, 19, 1, 19], lys, 4);
    if (bue) {
      streg([-10 * side, 12, -20 * side, -14], '#603922', 9);
      for (let j = 0; j < 3; j++)
        streg([-(18 + j * 2) * side, -9, -(18 + j * 3) * side, -20 + j * 2], lys, 2);
    }
    if (dy > 0.8) arm(-forrest);
    const cx = dx * 4 + hvile('blik') * 2,
      cy = -14 + dy * 2;
    oval(cx, cy, 14, 15, bonde ? '#84402a' : bue ? moerk : '#687984', 3.7);
    if (dy > -0.8) {
      const tx = cx + dx * 5;
      oval(tx, cy + 3, 10, 10, hud, 2);
      form(
        [tx - 10, cy + 5, tx + 9, cy + 6, tx + 6, cy + 13, tx + dx * 3, cy + 17, tx - 9, cy + 10],
        bonde ? '#74371a' : kant,
      );
      oval(tx + dx * 6 - 1, cy + 1, 2.1, 2.1 - 1.9 * hvile('blink'), kant);
      if (Math.abs(dx) < 0.3) oval(tx + 5, cy + 1, 2.1, 2.1 - 1.9 * hvile('blink'), kant);
    }
    if (soldat) {
      form(
        [cx - 15, cy, cx - 13, cy - 10, cx - 4, cy - 17, cx + 3, cy - 18, cx + 13, cy - 10, cx + 15, cy],
        '#758992',
        3,
      );
      streg([cx - 12, cy - 5, cx - 8, cy - 12, cx - 2, cy - 14], staal, 4);
      streg([cx - 14, cy - 2, cx + 14, cy - 2], lys, 3.4);
      if (dy > -0.8) streg([cx + dx * 11, cy - 3, cx + dx * 11, cy + 5], staal, 3.5);
    } else {
      form(
        [cx - 14, cy, cx - 15, cy - 12, cx - 9, cy - 17, cx + 8, cy - 16, cx + 14, cy - 5, cx + 14, cy - 1],
        bonde ? '#974425' : farve,
        2.5,
      );
      streg([cx - 12, cy - 4, cx - 1, cy - 6, cx + 12, cy - 5], bonde ? '#f1bd76' : sol, 4);
    }
    if (dy >= -0.8) arm(forrest);
    g.restore();
    g.restore();
  }
  function aarer(g, x, y, u, t) {
    if (liv85.ro) return;
    g.save();
    g.translate(x, y);
    g.scale(u, u);
    const fase = Math.floor(t * 8) % 8;
    for (let i = -1; i <= 1; i++) {
      const bund = 0.38 - 0.06 * gang[(fase + 2) % 8],
        spids = i * 0.16 + gang[fase] * 0.13;
      g.beginPath();
      g.moveTo(i * 0.16, 0.07);
      g.lineTo(spids, bund);
      g.strokeStyle = '#e7b970';
      g.lineWidth = 0.037;
      g.stroke();
      if (fase > 1 && fase < 6) {
        g.beginPath();
        g.ellipse(spids, bund, 0.075, 0.026, 0, 0, tau);
        g.strokeStyle = '#c9f5fc';
        g.lineWidth = 0.018;
        g.stroke();
      }
    }
    g.restore();
  }
  return { mal, positur, retning, aarer };
})();
