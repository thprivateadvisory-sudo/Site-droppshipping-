// Montage des vidéos TikTok 1080x1920. Usage : node outils/tiktok.mjs <dossier des plans> (Playwright et ffmpeg requis)
import fs from 'node:fs'; import { createRequire } from 'node:module'; import { execSync, execFile } from 'node:child_process'; import { promisify } from 'node:util';
let pw; try { pw = createRequire(import.meta.url)('playwright'); } catch { pw = createRequire(execSync('npm root -g').toString().trim() + '/')('playwright'); }
const X = promisify(execFile), R = process.argv[2], T = `${R}/montage`, O = 'marketing/tiktok'; fs.mkdirSync(T, { recursive: true }); fs.mkdirSync(O, { recursive: true });
const b64 = f => fs.readFileSync(f).toString('base64'), trace = fs.readFileSync('assets/logo.svg', 'utf8').match(/ d="([^"]+)"/)[1];
const css = `@font-face{font-family:B;src:url(data:font/woff2;base64,${b64('assets/polices/bricolage.woff2')});font-weight:200 800;font-stretch:75% 100%}*{box-sizing:border-box;margin:0}html,body{background:transparent}body{font-family:B;color:#fff;width:1080px;height:1920px;position:relative;overflow:hidden}h1{font-stretch:77%;line-height:1.03;letter-spacing:-.01em;text-wrap:balance;font-size:124px}p{font-size:50px;line-height:1.3;margin-top:26px;text-wrap:balance}.o{position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,8,16,.8),rgba(20,8,16,.5) 24%,transparent 42%)}body.gros .o{background:linear-gradient(180deg,rgba(20,8,16,.9),rgba(20,8,16,.8) 28%,transparent 50%)}.h{position:absolute;left:72px;right:150px;top:215px}.l{display:flex;align-items:center;gap:.32em;font-weight:700;font-stretch:78%;font-size:120px;letter-spacing:-.02em}.l svg{height:.78em;width:.78em;fill:#E5142F}`;
const L = `<div class="l"><svg viewBox="0 0 100 100"><path d="${trace}"/></svg>Aurouge</div>`;
const nav = await pw.chromium.launch(), pg = await nav.newPage({ viewport: { width: 1080, height: 1920 } });
async function carte(n, html) { await pg.setContent(`<style>${css}</style>${html}`); await pg.evaluate(g => document.body.classList.toggle('gros', g), /^2-watts-[01]-/.test(n)); await pg.evaluate(() => document.fonts.ready); await pg.screenshot({ path: `${T}/${n}.png`, omitBackground: true }); }
const txt = (t, s = '') => `<div class="o"></div><div class="h"><h1>${t}</h1>${s ? `<p>${s}</p>` : ''}</div>`;
const fin = (t, s) => `<div style="position:absolute;inset:0;background:#190A13"></div><div style="position:absolute;left:72px;right:150px;top:640px">${L}<h1 style="margin-top:70px;font-size:104px">${t}</h1><p>${s}</p></div>`;
// Chaque plan : source, début, durée, zoom des images fixes [de, à, x, y], textes [html, début, fin]
const V = {
  '1-allumage': { clic: 1.9, plans: [
    { s: 'off.png', b: 110, d: 1.9, z: [1, 1.03, .5, .5], t: [[txt('6 h 45.'), 0, 9]] },
    { s: '0.mp4', b: 110, a: 0, d: 4.4, t: [[txt('Clic.'), 0, 1.3], [txt('La pièce change de couleur.'), 1.5, 9]] },
    { s: '1.mp4', b: 150, a: 0, d: 4.6, t: [[txt('Dix minutes debout. C’est tout.'), .2, 9]] },
    { f: fin('Le panneau de lumière rouge, pour la maison.', 'Trois tailles, du visage au corps entier.'), d: 2.6 }] },
  '2-watts': { plans: [
    { s: '4.mp4', a: 0, d: 4.9, t: [[txt('« 1 500 W »', 'C’est écrit sur presque tous les panneaux de 90 cm.'), 0, 2.4], [txt('À la prise : environ 460 W.', 'D’après les fabricants qui publient la mesure.'), 2.5, 9]] },
    { s: 'macro.png', d: 4.6, z: [1.7, 1.45, .35, .55], t: [[txt('Et ces LED éteintes ?'), 0, 1.8], [txt('Elles marchent.', 'C’est de l’infrarouge. Votre œil le voit à peine.'), 1.9, 9]] },
    { s: '0.mp4', b: 110, a: 1.5, d: 2.8, t: [[txt('Avant d’acheter, lisez la fiche.'), .1, 9]] },
    { f: fin('On vous explique comment la lire.', 'Guide gratuit sur notre site.'), d: 2.6 }] },
  '3-tailles': { plans: [
    { f: `<div style="position:absolute;inset:0;background:#EFEBED"></div><img src="data:image/webp;base64,${b64('assets/img/gamme-1600.webp')}" style="position:absolute;left:0;top:760px;width:1080px"><div class="h" style="color:#24101B"><h1>47, 91 ou 182 cm ?</h1><p>Quelle taille pour vous ?</p></div>`, d: 2.4 },
    { s: '2.mp4', a: 0, d: 3.6, t: [[txt('47 cm : le visage.'), .1, 9]] },
    { s: '3.mp4', a: 0, d: 3.6, t: [[txt('91 cm : le dos ou les jambes.'), .1, 9]] },
    { s: '1.mp4', b: 150, a: .3, d: 3.6, t: [[txt('182 cm : le corps entier.'), .1, 9]] },
    { f: fin('Et vous, laquelle ?', 'De 590 à 1 890 €, livraison comprise.'), d: 2.6 }] },
};
const A = [];
for (const [n, v] of Object.entries(V)) for (const [i, p] of v.plans.entries()) {
  p.o = `${T}/${n}-${i}.mp4`; const en = [], fl = []; const N = Math.round(p.d * 30); let base = '[0:v]';
  if (p.f) { await carte(`${n}-${i}-f`, p.f); en.push('-loop', '1', '-framerate', '30', '-i', `${T}/${n}-${i}-f.png`); fl.push('[0:v]scale=1080:1920,setsar=1,format=yuv420p[v0]'); }
  else if (p.s.endsWith('.png')) { const [z0, z1, x, y] = p.z; en.push('-i', `${R}/${p.s}`); fl.push(`[0:v]scale=2160:3840:force_original_aspect_ratio=increase,crop=2160:3840,zoompan=z='${z0}+(${z1 - z0})*on/${N}':x='(iw-iw/zoom)*${x}':y='(ih-ih/zoom)*${y}':d=${N}:s=1080x1920:fps=30,setsar=1[v0]`); }
  else { en.push('-ss', `${p.a}`, '-i', `${R}/${p.s}`); fl.push('[0:v]fps=30,scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,unsharp=5:5:0.4,setsar=1[v0]'); }
  if (p.b) { fl[0] = fl[0].replace('[v0]', '[u]'); fl.push(`[u]split[u1][u2];[u1]crop=1080:${p.b}:0:0,vflip[u3];[u2]crop=1080:${1920 - p.b}:0:0[u4];[u3][u4]vstack[v0]`); } // image descendue de b px, haut prolongé en miroir
  let k = 0; for (const [h, a, b] of p.t || []) { await carte(`${n}-${i}-${k}`, h); en.push('-loop', '1', '-framerate', '30', '-t', `${p.d}`, '-i', `${T}/${n}-${i}-${k}.png`); const e = Math.min(b, p.d + 1); fl.push(`[${k + 1}:v]format=rgba,fade=in:st=${a}:d=${a ? .2 : .01}:alpha=1${e < p.d ? `,fade=out:st=${(e - .15).toFixed(2)}:d=0.15:alpha=1` : ''}[t${k}]`, `[v${k}][t${k}]overlay=0:0[v${k + 1}]`); k++; }
  A.push(['-y', '-v', 'error', ...en, '-filter_complex', fl.join(';'), '-map', `[v${k}]`, '-t', `${p.d}`, '-r', '30', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-pix_fmt', 'yuv420p', '-threads', '2', p.o]);
}
await nav.close();
while (A.length) await Promise.all(A.splice(0, 2).map(a => X('ffmpeg', a)));
for (const [n, v] of Object.entries(V)) {
  const D = v.plans.reduce((s, p) => s + p.d, 0); let c = 0; const coupes = v.plans.slice(0, -1).map(p => (c += p.d).toFixed(2)).join(',');
  fs.writeFileSync(`${T}/${n}.txt`, v.plans.map(p => `file '${p.o}'`).join('\n'));
  await X('python3', ['-I', 'outils/son.py', `${T}/${n}.wav`, `${D}`, `${v.clic || 0}`, coupes]);
  await X('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', `${T}/${n}.txt`, '-i', `${T}/${n}.wav`, '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', `${O}/${n}.mp4`]);
  console.log(n, D.toFixed(1) + ' s');
}
