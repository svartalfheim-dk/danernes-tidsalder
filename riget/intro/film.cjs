// Byg et lokalt, redigerbart HyperFrames-projekt fra præcis samme scene som spillet.
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { execFileSync } = require('node:child_process');
const { chromium } = require('playwright-core');
const riget = path.join(__dirname, '..');
const ud = path.resolve(process.argv[2] || path.join(riget, 'target', 'film'));
const fil = (navn) => path.join(ud, navn);

async function klargoer() {
  fs.mkdirSync(fil('assets'), { recursive: true });
  fs.copyFileSync(require.resolve('gsap/dist/gsap.min.js'), fil('assets/gsap.min.js'));
  for (const navn of fs.readdirSync(__dirname).filter((n) => !/^bro\d/.test(n) && /\.(webp|woff2|md|js)$/.test(n)))
    fs.copyFileSync(path.join(__dirname, navn), fil('assets/' + navn));
  fs.copyFileSync(path.join(riget, 'assets', 'steder.png'), fil('assets/steder.png'));
  const optagelser = path.join(riget, 'lyd', 'klip');
  fs.copyFileSync(path.join(optagelser, 'fortaeller.mp3'), fil('assets/fortaeller.mp3'));
  const browser = await chromium.launch();
  let spor;
  try {
    const p = await browser.newPage({ offline: true });
    await p.goto(pathToFileURL(path.join(riget, 'dist', 'Danernes-Tidsalder.html')).href);
    await p.waitForSelector('#rivalspil');
    const kort = await p.evaluate(() => bag.toDataURL('image/png').split(',')[1]);
    fs.writeFileSync(fil('assets/kort.png'), Buffer.from(kort, 'base64'));
    spor = await p.evaluate(() => baelt86.spor);
  } finally {
    await browser.close();
  }

  const klip = spor.map(([fra, til, id, start, gain], i) => {
    const kilde =
      id === 'tale' ? fil('assets/fortaeller.mp3') : path.join(optagelser, id + '.mp3');
    const lyd = 'assets/' + id + i + '.wav',
      varighed = (til - fra).toFixed(3);
    const niveau = gain * (id === 'tale' ? 0.8 : 0.36);
    execFileSync('ffmpeg', [
      '-v',
      'error',
      '-y',
      '-stream_loop',
      '-1',
      '-i',
      kilde,
      '-t',
      varighed,
      '-af',
      'atrim=start=' +
        start +
        ',asetpts=PTS-STARTPTS,volume=' +
        niveau +
        ',afade=t=in:d=0.008,afade=t=out:st=' +
        (varighed - 0.05) +
        ':d=0.05',
      '-ar',
      '48000',
      '-c:a',
      'pcm_s16le',
      fil(lyd),
    ]);
    return `<audio id="${id + i}" data-track-index="${id === 'tale' ? 3 : i + 1}" data-start="${fra}" data-duration="${varighed}" src="${lyd}" preload="auto"></audio>`;
  });
  fs.writeFileSync(
    fil('index.html'),
    `<!doctype html>
<html lang="da"><head><meta charset="utf-8"><title>Danernes Tidsalder · Vejen til kronen</title>
<style>
@font-face{font-family:Cinzel;src:url(assets/cinzel.woff2);font-weight:600}
body{margin:0;background:#06151a}
#film{width:1600px;height:900px;position:relative;overflow:hidden}
</style></head>
<body><main id="film" data-composition-id="kronen" data-width="1600" data-height="900" data-start="0" data-duration="18" data-fps="30">
<canvas id="billede" width="1600" height="900"></canvas>
${klip.join('\n')}
</main>
<script src="assets/gsap.min.js"></script>
<script src="assets/bro.js"></script>
<script src="assets/scene.js"></script>
<script>
const c=document.getElementById('billede'),lag=document.createElement('canvas');
lag.width=1600;lag.height=900;
const hent=(navn)=>{const a=new Image();a.src='assets/'+navn;return a;};
const a={lag,kyst:hent('baeltet.webp'),steder:hent('steder.png'),kort:hent('kort.png'),bro:anloebsbro(Uint8Array.from(atob('${fs.readFileSync(path.join(__dirname, 'bro.bin')).toString('base64')}'),c=>c.charCodeAt(0)).buffer)};
let tidspunkt=0;
function tegn(t) {
  baelt86.tegn(c,t,a);
  const linje=baelt86.linjer.find(([fra,til])=>t>=fra && t<til);
  if(!linje)return;
  const g=c.getContext('2d');
  g.save();g.font='600 38px Georgia, serif';g.textAlign='center';
  const w=g.measureText(linje[2]).width+52;
  g.fillStyle='#03131de3';g.fillRect(800-w/2,777,w,68);
  g.fillStyle='#fff7e2';g.fillText(linje[2],800,823);g.restore();
}
window.__hf??={};window.__hf.buildReady??={};
const klar=window.__hf.buildReady.kort=Promise.all([document.fonts.load('600 53px Cinzel'),...[a.kyst,a.steder,a.kort].map(i=>i.decode())]).then(()=>tegn(tidspunkt));
window.__timelines??={};
klar.then(()=>{
  const scene={tid:0};
  const tl=gsap.timeline({paused:true});
  tl.to(scene,{tid:18,duration:18,ease:'none',onUpdate:()=>tegn(scene.tid)});
  window.__timelines["kronen"]=tl;
});
</script></body></html>\n`,
  );
  console.log(ud);
}
klargoer().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
