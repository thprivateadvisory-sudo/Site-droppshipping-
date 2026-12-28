// Réunit dist/ en un seul fichier embarqué dans le Worker : index JSON (taille sur 4 octets), puis contenus.
import fs from 'node:fs'; import path from 'node:path'; import { createHash } from 'node:crypto';
const T = { html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', js: 'text/javascript; charset=utf-8', svg: 'image/svg+xml', webp: 'image/webp', jpg: 'image/jpeg', png: 'image/png', woff2: 'font/woff2', xml: 'application/xml; charset=utf-8', txt: 'text/plain; charset=utf-8', json: 'application/json', webmanifest: 'application/manifest+json' };
const idx = {}, morceaux = []; let pos = 0;
for (const f of fs.readdirSync('dist', { recursive: true })) {
  const c = path.join('dist', f); if (!fs.statSync(c).isFile()) continue;
  const b = fs.readFileSync(c), type = T[f.split('.').pop()]; if (!type) throw new Error('Type inconnu : ' + f);
  idx['/' + f.split(path.sep).join('/')] = [pos, b.length, type, createHash('sha256').update(b).digest('hex').slice(0, 16)]; morceaux.push(b); pos += b.length;
}
const j = Buffer.from(JSON.stringify(idx)), n = Buffer.alloc(4); n.writeUInt32LE(j.length);
fs.writeFileSync('worker/site.bin', Buffer.concat([n, j, ...morceaux])); console.log(`${morceaux.length} fichiers, ${(pos / 1e6).toFixed(1)} Mo emballés`);
