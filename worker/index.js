import { DurableObject } from 'cloudflare:workers';
import PRODUITS from '../produits.json';
import CONFIG from '../config.json';
import { REGLAGES_DEFAUT, benefice } from './calculs.js';
import { servir, existe } from './fichiers.js';
import { pageEspace, pageConnexion } from './espace.js';

const enc = new TextEncoder();
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
async function hmac(cle, msg) {
  const k = await crypto.subtle.importKey('raw', enc.encode(cle), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', k, enc.encode(msg)));
}
function egal(a, b) {
  const x = enc.encode(a), y = enc.encode(b);
  return x.length === y.length && crypto.subtle.timingSafeEqual(x, y);
}
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const court = (v, n) => String(v ?? '').trim().slice(0, n);
const mailOk = m => /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/.test(m);

// Coûts tout compris estimés (achat, transport, import), à remplacer par les vrais devis dans l'espace.
const COUTS = { 'aurouge-47': 19000, 'aurouge-91': 34000, 'aurouge-duo': 70000 };

export class Registre extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec(`
      CREATE TABLE IF NOT EXISTS commandes (id TEXT PRIMARY KEY, le INTEGER, produit TEXT, montant INTEGER, cout INTEGER, statut TEXT,
        nom TEXT, email TEXT, tel TEXT, adresse TEXT, paiement TEXT, suivi TEXT DEFAULT '', note TEXT DEFAULT '');
      CREATE TABLE IF NOT EXISTS couts (produit TEXT PRIMARY KEY, cout INTEGER, lien TEXT DEFAULT '', estime INTEGER DEFAULT 1);
      CREATE TABLE IF NOT EXISTS reglages (cle TEXT PRIMARY KEY, valeur TEXT);
      CREATE TABLE IF NOT EXISTS depenses (id INTEGER PRIMARY KEY, le INTEGER, libelle TEXT, montant INTEGER);
      CREATE TABLE IF NOT EXISTS messages (id INTEGER PRIMARY KEY, le INTEGER, type TEXT, email TEXT, nom TEXT, texte TEXT, traite INTEGER DEFAULT 0);
      CREATE TABLE IF NOT EXISTS vues (jour TEXT, page TEXT, n INTEGER, PRIMARY KEY (jour, page));
      CREATE TABLE IF NOT EXISTS essais (ip TEXT, le INTEGER);`);
    for (const p of PRODUITS) this.sql.exec('INSERT OR IGNORE INTO couts (produit, cout) VALUES (?, ?)', p.id, COUTS[p.id]);
  }
  reglages() {
    const r = { ...REGLAGES_DEFAUT };
    for (const l of this.sql.exec('SELECT cle, valeur FROM reglages')) if (l.cle in r) r[l.cle] = typeof REGLAGES_DEFAUT[l.cle] === 'number' ? Number(l.valeur) : l.valeur;
    return r;
  }
  // Limite d'envois par adresse et par tranche de 10 minutes
  permis(ip, max) {
    const t = Date.now() - 600000;
    this.sql.exec('DELETE FROM essais WHERE le < ?', t);
    const { n } = this.sql.exec('SELECT COUNT(*) n FROM essais WHERE ip = ?', ip).one();
    if (n >= max) return false;
    this.sql.exec('INSERT INTO essais VALUES (?, ?)', ip, Date.now()); return true;
  }
  message(type, email, nom, texte) {
    if (type === 'liste' && this.sql.exec("SELECT 1 FROM messages WHERE type = 'liste' AND email = ? AND texte = ?", email, texte).toArray().length) return;
    this.sql.exec('INSERT INTO messages (le, type, email, nom, texte) VALUES (?, ?, ?, ?, ?)', Date.now(), type, email, nom, texte);
  }
  vue(page) {
    this.sql.exec('INSERT INTO vues VALUES (?, ?, 1) ON CONFLICT (jour, page) DO UPDATE SET n = n + 1', new Date().toISOString().slice(0, 10), page);
  }
  // Renvoie la commande si elle est nouvelle, null si Stripe la renvoie une deuxième fois
  commande(c) {
    if (this.sql.exec('SELECT 1 FROM commandes WHERE id = ?', c.id).toArray().length) return null;
    const l = this.sql.exec('SELECT cout FROM couts WHERE produit = ?', c.produit).toArray()[0];
    this.sql.exec('INSERT INTO commandes (id, le, produit, montant, cout, statut, nom, email, tel, adresse, paiement) VALUES (?,?,?,?,?,?,?,?,?,?,?)',
      c.id, c.le || Date.now(), c.produit, c.montant, l?.cout ?? 0, 'a_commander', c.nom, c.email, c.tel, c.adresse, c.paiement);
    return { ...c, reglages: this.reglages() };
  }
  remboursement(paiement) { this.sql.exec("UPDATE commandes SET statut = 'remboursee' WHERE paiement = ? AND paiement <> ''", paiement); }
  statutAuto(id, statut, note) { this.sql.exec('UPDATE commandes SET statut = ?, note = ? WHERE id = ?', statut, note, id); }
  tout() {
    const r = this.reglages(), t = q => this.sql.exec(q).toArray();
    return {
      reglages: r, couts: t('SELECT * FROM couts'), depenses: t('SELECT * FROM depenses ORDER BY le DESC'),
      commandes: t('SELECT * FROM commandes ORDER BY le DESC').map(c => ({ ...c, calcul: benefice(c, r) })),
      messages: t('SELECT * FROM messages ORDER BY le DESC LIMIT 2000'),
      vues: t("SELECT jour, page, n FROM vues WHERE jour >= date('now', '-90 days')"),
    };
  }
  modifier(a) {
    const e = v => { const n = Math.round(Number(v)); if (!Number.isFinite(n)) throw new Error('Montant invalide'); return n; };
    if (a.quoi === 'cout') this.sql.exec('UPDATE couts SET cout = ?, lien = ?, estime = 0 WHERE produit = ?', e(a.cout), /^https:\/\//.test(a.lien) ? court(a.lien, 500) : '', a.produit);
    else if (a.quoi === 'commande') {
      if (!['a_commander', 'commandee', 'expediee', 'livree', 'remboursee'].includes(a.statut)) throw new Error('Statut inconnu');
      this.sql.exec('UPDATE commandes SET statut = ?, suivi = ?, cout = ?, note = ? WHERE id = ?', a.statut, court(a.suivi, 200), e(a.cout), court(a.note, 500), a.id);
    } else if (a.quoi === 'depense') this.sql.exec('INSERT INTO depenses (le, libelle, montant) VALUES (?, ?, ?)', Date.now(), court(a.libelle, 100), e(a.montant));
    else if (a.quoi === 'depense-suppr') this.sql.exec('DELETE FROM depenses WHERE id = ?', a.id);
    else if (a.quoi === 'message') this.sql.exec('UPDATE messages SET traite = ? WHERE id = ?', a.traite ? 1 : 0, a.id);
    else if (a.quoi === 'message-suppr') this.sql.exec('DELETE FROM messages WHERE id = ?', a.id);
    else if (a.quoi === 'reglages') {
      for (const k in REGLAGES_DEFAUT) if (k in a) {
        const num = typeof REGLAGES_DEFAUT[k] === 'number', v = num ? Number(a[k]) : court(a[k], 200);
        if (num && !(v >= 0 && v <= 100)) throw new Error('Valeur invalide : ' + k);
        this.sql.exec('INSERT OR REPLACE INTO reglages VALUES (?, ?)', k, String(v));
      }
    } else if (a.quoi === 'vente') {
      const p = PRODUITS.find(x => x.id === a.produit); if (!p) throw new Error('Produit inconnu');
      this.commande({ id: 'manuel-' + crypto.randomUUID(), produit: p.id, montant: e(a.montant), nom: court(a.nom, 100), email: court(a.email, 200), tel: court(a.tel, 40), adresse: court(a.adresse, 500), paiement: '' });
    } else throw new Error('Action inconnue');
  }
}

async function courriel(env, m) {
  if (!env.RESEND_API_KEY) return false;
  const r = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { authorization: 'Bearer ' + env.RESEND_API_KEY, 'content-type': 'application/json' },
    body: JSON.stringify({ from: env.EXPEDITEUR || `${CONFIG.marque} <${CONFIG.email}>`, reply_to: CONFIG.email, ...m }) });
  if (!r.ok) console.error('Resend', r.status, await r.text());
  return r.ok;
}
export function bonDeCommande(c) {
  const p = PRODUITS.find(x => x.id === c.produit);
  return `Hello,\n\nNew dropship order ${c.id.slice(-10)}.\n\nItem: LED panel ${p.h > 100 ? 91 : p.h} x ${p.l} x ${p.e} cm, ${p.led / p.panneaux} LEDs, EU plug\nQuantity: ${p.panneaux}${p.panneaux > 1 ? ' + vertical stand for two panels' : ' + floor feet'}\nInclude: 1 pair of protective goggles per order, French manual\n\nShip to:\n${c.nom}\n${c.adresse}\nPhone: ${c.tel || '-'}\n\nNo invoice and no price in the parcel. Please reply with the tracking number.\n\nThank you,\n${CONFIG.marque}`;
}

async function stripe(req, env, reg) {
  const corps = await req.text(), sig = req.headers.get('stripe-signature') || '';
  if (!env.STRIPE_WEBHOOK_SECRET) return json({ erreur: 'non configuré' }, 503);
  const t = sig.match(/(?:^|,)t=(\d+)/)?.[1], v1 = [...sig.matchAll(/v1=([0-9a-f]+)/g)].map(x => x[1]);
  if (!t || Math.abs(Date.now() / 1000 - t) > 300) return json({ erreur: 'signature' }, 400);
  const attendu = await hmac(env.STRIPE_WEBHOOK_SECRET, `${t}.${corps}`);
  if (!v1.some(v => egal(v, attendu))) return json({ erreur: 'signature' }, 400);
  const ev = JSON.parse(corps), o = ev.data.object;
  if (ev.type === 'charge.refunded' && o.refunded) await reg.remboursement(String(o.payment_intent || ''));
  // Le compte Stripe sert à d'autres boutiques : on ne garde que les ventes Aurouge payées.
  if (/^checkout\.session\.(completed|async_payment_succeeded)$/.test(ev.type) && o.metadata?.site === 'aurouge' && o.payment_status === 'paid') {
    const liv = o.collected_information?.shipping_details || o.shipping_details || {}, a = liv.address || o.customer_details?.address || {};
    const c = await reg.commande({ id: o.id, le: o.created * 1000, produit: o.metadata.produit, montant: o.amount_total,
      nom: liv.name || o.customer_details?.name || '', email: o.customer_details?.email || '', tel: o.customer_details?.phone || '',
      adresse: [a.line1, a.line2, [a.postal_code, a.city].filter(Boolean).join(' '), a.country].filter(Boolean).join('\n'), paiement: String(o.payment_intent || '') });
    if (c) {
      const p = PRODUITS.find(x => x.id === c.produit), r = c.reglages;
      if (r.fournisseur_auto && r.fournisseur_email && await courriel(env, { to: r.fournisseur_email, subject: `Dropship order ${c.id.slice(-10)}`, text: bonDeCommande(c) }))
        await reg.statutAuto(c.id, 'commandee', 'Bon de commande envoyé automatiquement au fournisseur');
      await courriel(env, { to: CONFIG.email, subject: `Nouvelle vente : ${p?.nom}, ${(c.montant / 100).toFixed(2)} €`, text: `${c.nom}\n${c.adresse}\n${c.tel}\n\nÀ traiter : ${CONFIG.url}/espace` });
      if (mailOk(c.email)) await courriel(env, { to: c.email, subject: `Votre commande ${p?.nom} est confirmée`, text: `Bonjour ${c.nom},\n\nVotre commande ${p?.nom} est bien enregistrée. Vous recevrez le numéro de suivi dès l'expédition.\n\nAdresse de livraison :\n${c.adresse}\n\nVous pouvez vous rétracter jusqu'à 14 jours après la réception : ${CONFIG.url}/retractation/\n\nUne question ? Répondez à cet e-mail.\n\n${CONFIG.marque}` });
    }
  }
  return json({ recu: true });
}

async function formulaire(req, env, reg) {
  if ((req.headers.get('content-length') || 0) > 20000) return json({ erreur: 'Message trop long.' }, 413);
  const d = await req.json().catch(() => null); if (!d) return json({ erreur: 'Envoi illisible.' }, 400);
  if (d.site_web) return json({ ok: true }); // champ piège, rempli par les robots
  const type = ['liste', 'contact', 'retractation'].includes(d.type) ? d.type : null, email = court(d.email, 200).toLowerCase();
  if (!type || !mailOk(email)) return json({ erreur: 'Vérifiez l’adresse e-mail.' }, 400);
  if (type !== 'liste' && !court(d.texte, 10)) return json({ erreur: type === 'contact' ? 'Écrivez votre message.' : 'Indiquez votre numéro ou votre date de commande.' }, 400);
  if (!await reg.permis(req.headers.get('cf-connecting-ip') || '?', 8)) return json({ erreur: 'Trop d’envois. Réessayez dans dix minutes.' }, 429);
  const nom = court(d.nom, 100), texte = court(d.texte, 4000);
  await reg.message(type, email, nom, texte);
  if (type !== 'liste') await courriel(env, { to: CONFIG.email, reply_to: email, subject: `[${type}] ${nom || email}`, text: texte });
  const le = new Date().toLocaleString('fr-FR', { timeZone: 'Europe/Paris' });
  if (type === 'retractation') await courriel(env, { to: email, subject: 'Accusé de réception de votre rétractation', text: `Bonjour ${nom},\n\nNous avons reçu votre déclaration de rétractation le ${le} (heure de Paris).\n\nVotre déclaration :\n${texte}\n\nNous vous écrivons sous deux jours ouvrés pour organiser le retour.\n\n${CONFIG.marque}` });
  return json({ ok: true, le });
}

async function espace(req, env, reg, chemin) {
  const entetes = { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex, nofollow', 'x-frame-options': 'DENY', 'referrer-policy': 'same-origin' };
  if (!env.ESPACE_MDP) return new Response('Espace non configuré : ajoutez le secret ESPACE_MDP.', { status: 503 });
  const origineOk = req.method === 'GET' || req.headers.get('origin') === new URL(req.url).origin;
  if (!origineOk) return json({ erreur: 'Origine refusée' }, 403);
  if (chemin === '/espace/connexion' && req.method === 'POST') {
    if (!await reg.permis('mdp:' + (req.headers.get('cf-connecting-ip') || '?'), 6)) return new Response(pageConnexion('Trop d’essais. Réessayez dans dix minutes.'), { status: 429, headers: entetes });
    const f = await req.formData();
    if (!egal(await hmac('mdp', String(f.get('mdp') || '')), await hmac('mdp', env.ESPACE_MDP))) return new Response(pageConnexion('Mot de passe incorrect.'), { status: 401, headers: entetes });
    const fin = Date.now() + 30 * 864e5;
    return new Response(null, { status: 303, headers: { location: '/espace', 'set-cookie': `aurouge_espace=${fin}.${await hmac(env.ESPACE_MDP, 'session' + fin)}; Path=/espace; Max-Age=2592000; HttpOnly; Secure; SameSite=Strict` } });
  }
  const [fin, s] = (req.headers.get('cookie')?.match(/aurouge_espace=([^;]+)/)?.[1] || '').split('.');
  const connecte = fin && s && Number(fin) > Date.now() && egal(s, await hmac(env.ESPACE_MDP, 'session' + fin));
  if (!connecte) return chemin.startsWith('/espace/api') ? json({ erreur: 'Session expirée' }, 401) : new Response(pageConnexion(), { headers: entetes });
  if (chemin === '/espace/deconnexion') return new Response(null, { status: 303, headers: { location: '/espace', 'set-cookie': 'aurouge_espace=; Path=/espace; Max-Age=0; HttpOnly; Secure; SameSite=Strict' } });
  if (chemin === '/espace/api') {
    if (req.method === 'POST') { try { await reg.modifier(await req.json()); } catch (e) { return json({ erreur: e.message }, 400); } }
    const d = await reg.tout(), pret = { ventes: CONFIG.ventes_ouvertes, stripe: !!env.STRIPE_WEBHOOK_SECRET, mail: !!env.RESEND_API_KEY, fournisseur: CONFIG.fournisseur_valide, domaine: CONFIG.indexable };
    return json({ ...d, pret, produits: PRODUITS.map(({ id, nom, prix }) => ({ id, nom, prix })), bons: Object.fromEntries(d.commandes.map(c => [c.id, PRODUITS.some(p => p.id === c.produit) ? bonDeCommande(c) : ''])) });
  }
  return new Response(pageEspace(), { headers: entetes });
}

export default {
  async fetch(req, env) {
    const chemin = new URL(req.url).pathname.replace(/\/$/, '') || '/';
    if (!/^\/(api|espace)(\/|$)/.test(chemin)) return servir(req);
    const reg = env.REGISTRE.get(env.REGISTRE.idFromName('aurouge'));
    if (chemin === '/api/stripe' && req.method === 'POST') return stripe(req, env, reg);
    if (chemin === '/api/formulaire' && req.method === 'POST') return formulaire(req, env, reg);
    if (chemin === '/api/vue' && req.method === 'POST') {
      const p = court(await req.text(), 80); // seules les vraies pages sont comptées, sans adresse IP ni cookie
      if (p.endsWith('/') && existe(p)) await reg.vue(p);
      return new Response(null, { status: 204 });
    }
    if (chemin === '/espace' || chemin.startsWith('/espace/')) return espace(req, env, reg, chemin);
    return json({ erreur: 'introuvable' }, 404);
  },
};
