// Samme komposition i spillet og i den redigerbare film. Tiden er i sekunder.
// Kun den offentlige geografi indgår. Ingen læsning af spillerens eller rivalernes log.
const baelt86 = (() => {
  const tau = 2 * Math.PI;
  const spor = [
    // fra i film, til i film, kilde, fra i kilde, styrke
    [0, 18, 'kyst', 0, 0.72],
    [0.35, 5.4, 'aarer', 0, 0.48],
    [3.1, 4.76, 'tale', 0, 1.08],
    [6.45, 8.48, 'tale', 1.8, 0.93],
    [9.6, 11.06, 'tale', 3.98, 0.93],
    [13.35, 15.791, 'tale', 5.39, 0.95],
  ];
  const linjer = [
    [3.1, 5.86, 'Der er ikke langt til Fyn.'],
    [6.48, 9.52, 'Men sejler hæren mod Middelfart …'],
    [9.65, 12.76, 'hvem vogter så Kolding?'],
    [13.36, 17.4, 'Din første ordre venter i Fredericia.'],
  ];
  function glid(t, a, b) {
    const f = Math.max(0, Math.min(1, (t - a) / (b - a)));
    return f * f * (3 - 2 * f);
  }
  function kyst(c, img, t) {
    const g = c.getContext('2d'),
      w = c.width,
      h = c.height;
    const z = Math.max(w / 1672, h / 941);
    g.save();
    g.translate((w - 1672 * z) * 0.68, (h - 941 * z) * 0.52);
    g.scale(z, z);
    g.drawImage(img, 0, 0, 1672, 941);
    // Lyspunkterne følger vind og afstand til horisonten.
    g.lineCap = 'round';
    for (let i = 1; i <= 200; i++) {
      const d = (i * 0.618034) % 1,
        p = t * (1.9 + d) + i * 14.35;
      const x = 1412 + Math.cos(i * 25.55) * (48 + 228 * d) + Math.sin(p) * 6;
      g.globalAlpha = (0.28 + 0.58 * d) * Math.pow(0.5 + 0.5 * Math.cos(p * 1.38), 3);
      g.strokeStyle = i % 4 ? '#ffe695' : '#fffde5';
      const y = 610 + d * 325 + Math.sin(p) * 3 * d;
      g.lineWidth = 0.8 + 2.25 * d;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + 2 + d * 17, y);
      g.stroke();
    }
    for (let i = 0; i < 6; i++) {
      const x = 1672 - ((t * 37 + i * 22 + 354) % 1800);
      const y = 186 + Math.sin(i * 3.7) * 16 + Math.sin(t * 0.8 + i) * 5;
      const dy = Math.sin(t * 5 + i * 2.7) * 5;
      g.globalAlpha = 0.72;
      g.strokeStyle = '#20262a';
      g.lineWidth = 1.6;
      g.beginPath();
      g.moveTo(x - 9, y + dy);
      g.quadraticCurveTo(x - 4, y - 4, x, y);
      g.quadraticCurveTo(x + 4, y - 4, x + 9, y + dy);
      g.stroke();
    }
    g.restore();
  }
  function kort(g, t, a) {
    const v = glid(t, 5.1, 9),
      j = glid(t, 8.1, 11.6),
      f = glid(t, 11.5, 16.3);
    const z = 2.8 + v * 2.2 - j * 0.68 + f * 0.42;
    const cx = 486 - 48 * v - 62 * j + 42 * f,
      cy = 598 - 6 * v - 12 * j + 3 * f;
    g.save();
    g.translate(800, 450);
    g.scale(z, z);
    g.translate(-cx, -cy);
    g.drawImage(a.kort, 0, 0, 1400, 900);
    g.fillStyle = 'rgba(6,25,32,.26)';
    g.fillRect(0, 0, 1400, 900);
    g.restore();
    // Fra spillets kystlinjer til de forskudte brikker i kort.js.
    const punkter = [
      [449, 608, 1, 'Middelfart', 7.46],
      [338, 603, 0, 'Kolding', 10.18],
      [421, 536, 4, 'Fredericia', 14.13],
    ];
    for (const [x, y, i, navn, start] of punkter) {
      const vx = 800 + (x - cx) * z,
        vy = 450 + (y - cy) * z;
      const maal = glid(t, start - 0.57, start);
      g.save();
      g.translate(vx, vy);
      if (maal > 0) {
        const fase = (t - start + 1) % 1;
        g.lineWidth = 3;
        g.strokeStyle = '#fff4a8';
        g.globalAlpha = (1 - fase) * maal;
        g.beginPath();
        g.arc(0, 0, 76 + fase * 45, 0, tau);
        g.stroke();
      }
      g.globalAlpha = 1;
      const del = a.steder.naturalWidth / 3;
      g.drawImage(a.steder, (i % 3) * del, Math.floor(i / 3) * del, del, del, -74, -95, 148, 148);
      g.globalAlpha = maal;
      const w = navn.length * 22 + 60;
      g.fillStyle = i === 1 ? '#572349' : '#082c43';
      g.strokeStyle = '#ebcc8d';
      g.lineWidth = 2;
      g.beginPath();
      g.roundRect(-w / 2, 36, w, 52, 5);
      g.fill();
      g.stroke();
      g.font = '600 33px Georgia, serif';
      g.fillStyle = '#ffedb9';
      g.textAlign = 'center';
      g.fillText(navn, 0, 73);
      g.restore();
    }
    const skygge = g.createRadialGradient(800, 421, 235, 800, 450, 970);
    skygge.addColorStop(0, '#0000');
    skygge.addColorStop(1, '#021324bd');
    g.fillStyle = skygge;
    g.fillRect(0, 0, 1600, 900);
  }
  function tegn(c, t, a, ro = false) {
    const g = c.getContext('2d');
    if (ro) {
      kyst(c, a.kyst, 0);
      return;
    }
    if (t < 6.45) {
      kyst(c, a.kyst, t);
      const n = Math.floor(20 * t),
        flise = a.bro[Math.floor(n / 9)];
      if (flise?.naturalWidth) {
        const j = n % 9;
        g.drawImage(flise, (j % 3) * 960, Math.floor(j / 3) * 324, 960, 324, 0, 360, 1600, 540);
      }
    }
    g.save();
    g.scale(c.width / 1600, c.height / 900);
    if (t > 5.3) {
      if (t < 6.45) {
        const felt = a.lag;
        kort(felt.getContext('2d'), t, a);
        g.globalAlpha = glid(t, 5.3, 6.45);
        g.drawImage(felt, 0, 0);
        g.globalAlpha = 1;
      } else kort(g, t, a);
    }
    const skilt = t < 5.4 ? 'Lillebælt' : 'Striden om Lillebælt';
    const f =
      t < 5.4 ? glid(t, 0.3, 1.5) * (1 - glid(t, 4.1, 5.25)) : glid(t, 6.7, 7.8) * (1 - glid(t, 11.4, 12.8));
    g.globalAlpha = f;
    g.shadowColor = '#081920';
    g.shadowBlur = 15;
    g.fillStyle = '#ffe2a5';
    g.font = t < 5.4 ? '600 53px Cinzel, Georgia, serif' : '600 40px Cinzel, Georgia, serif';
    g.fillText(skilt, 82, 120);
    g.font = 'italic 31px Georgia, serif';
    g.fillStyle = '#fff0d6';
    g.fillText(t < 5.4 ? 'Mellem Jylland og Fyn' : 'Et opdigtet felttog', 84, 164);
    g.restore();
  }
  return { tegn, kyst, spor, linjer };
})();
