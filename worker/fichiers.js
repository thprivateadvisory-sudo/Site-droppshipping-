import SITE from './site.bin';
const n = new DataView(SITE).getUint32(0, true), IDX = JSON.parse(new TextDecoder().decode(new Uint8Array(SITE, 4, n))), BASE = 4 + n;
const SECU = { 'x-content-type-options': 'nosniff', 'referrer-policy': 'strict-origin-when-cross-origin', 'x-frame-options': 'SAMEORIGIN', 'permissions-policy': 'camera=(), microphone=(), geolocation=()', 'strict-transport-security': 'max-age=31536000' };
export const existe = p => Object.hasOwn(IDX, p.endsWith('/') ? p + 'index.html' : p);
export function servir(req) {
  const u = new URL(req.url); let p = u.pathname, statut = 200;
  if (req.method !== 'GET' && req.method !== 'HEAD') return new Response('Méthode refusée', { status: 405, headers: { allow: 'GET, HEAD' } });
  if (p.endsWith('/index.html')) return Response.redirect(u.origin + p.slice(0, -10) + u.search, 301);
  if (!p.endsWith('/') && !existe(p) && existe(p + '/')) return Response.redirect(u.origin + p + '/' + u.search, 301);
  if (p.endsWith('/')) p += 'index.html';
  if (!Object.hasOwn(IDX, p) || p === '/404.html') { p = '/404.html'; statut = 404; }
  const [pos, long, type, hash] = IDX[p], etag = `W/"${hash}"`;
  const cache = /^\/polices\//.test(p) || u.searchParams.has('v') ? 'public, max-age=31536000, immutable' : /^\/(img|og)\//.test(p) ? 'public, max-age=2592000' : 'public, max-age=0, must-revalidate';
  const h = { ...SECU, 'content-type': type, 'cache-control': statut === 404 ? 'no-store' : cache, etag };
  if (statut === 200 && req.headers.get('if-none-match')?.includes(hash)) return new Response(null, { status: 304, headers: h });
  return new Response(req.method === 'HEAD' ? null : new Uint8Array(SITE, BASE + pos, long), { status: statut, headers: h });
}
