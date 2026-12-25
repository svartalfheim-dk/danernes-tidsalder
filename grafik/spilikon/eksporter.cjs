// Kør kun ved skift af original. Spilbygningen bruger de færdige filer.
const { execFileSync } = require('node:child_process');
const { writeFileSync } = require('node:fs');
const path = require('node:path');
const original = path.join(__dirname, '../../kilder/grafik/DT-Spilikon.png');
const gem = (navn, data) => writeFileSync(path.join(__dirname, navn), data);
const png = new Map();
for (const n of [16, 24, 32, 48, 64, 128, 180, 192, 256, 512, 1024]) {
  const data = execFileSync('ffmpeg', [
    '-v', 'error', '-i', original, '-vf', 'scale=' + n + ':' + n + ':flags=lanczos,format=rgba',
    '-frames:v', '1', '-c:v', 'png', '-f', 'image2pipe', 'pipe:1',
  ], { maxBuffer: 8 * 1024 * 1024 });
  png.set(n, data);
}
gem('32.png', png.get(32));
gem('180.png', png.get(180));
gem('192.png', png.get(192));
gem('Danernes-Tidsalder.png', png.get(512));

// Hver ICNS-post har et firetegnsnavn og en længde inklusive de otte hovedbytes.
function post(navn, data) {
  const hoved = Buffer.alloc(8);
  hoved.write(navn, 'ascii');
  hoved.writeUInt32BE(8 + data.length, 4);
  return Buffer.concat([hoved, data]);
}
const mac = { icp4: 16, icp5: 32, icp6: 64, ic07: 128, ic08: 256, ic09: 512,
  ic11: 32, ic12: 64, ic13: 256, ic14: 512, ic10: 1024 };
const poster = Object.entries(mac).map(([id, n]) => post(id, png.get(n)));
gem('Danernes-Tidsalder.icns', post('icns', Buffer.concat(poster)));

// ICO har en tabel med længde og placering for hvert PNG-billede. 0 angiver 256 px.
const maal = [16, 24, 32, 48, 64, 128, 256];
const tabel = Buffer.alloc(6 + 16 * maal.length);
tabel.writeUInt16LE(1, 2);
tabel.writeUInt16LE(maal.length, 4);
let start = tabel.length;
for (const [i, n] of maal.entries()) {
  const pos = 6 + 16 * i;
  tabel[pos] = tabel[pos + 1] = n === 256 ? 0 : n;
  tabel.writeUInt16LE(1, pos + 4);
  tabel.writeUInt16LE(32, pos + 6);
  tabel.writeUInt32LE(png.get(n).length, pos + 8);
  tabel.writeUInt32LE(start, pos + 12);
  start += png.get(n).length;
}
gem('Danernes-Tidsalder.ico', Buffer.concat([tabel, ...maal.map((n) => png.get(n))]));
