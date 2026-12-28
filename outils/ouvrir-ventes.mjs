// Crée dans Stripe les produits, les prix, les liens de paiement et le webhook, puis remplit config.json.
// Essai sans rien créer : node outils/ouvrir-ventes.mjs        Pour de vrai : node outils/ouvrir-ventes.mjs --reel
import fs from 'node:fs'; import { spawnSync } from 'node:child_process';
const reel = process.argv.includes('--reel'), C = JSON.parse(fs.readFileSync('config.json')), P = JSON.parse(fs.readFileSync('produits.json'));
const manque = ['fournisseur_valide', 'identite_confirmee', 'delai_livraison', 'indexable'].filter(k => !C[k]);
if (manque.length) { console.log('À remplir d’abord dans config.json : ' + manque.join(', ')); if (reel) process.exit(1); }
const plat = (o, pre = '') => Object.entries(o).flatMap(([k, v]) => { const n = pre ? `${pre}[${k}]` : k; return v !== null && typeof v === 'object' ? plat(v, n) : [[n, String(v)]]; });
async function api(chemin, o, cle) {
  if (!reel) { console.log('\nPOST /v1/' + chemin + '\n  ' + plat(o).map(x => x.join(' = ')).join('\n  ')); return { id: 'essai', url: 'https://buy.stripe.com/essai', secret: '' }; }
  const r = await fetch('https://api.stripe.com/v1/' + chemin, { method: 'POST', headers: { authorization: 'Bearer ' + (process.env.STRIPE_KEY || 'proxy'), 'content-type': 'application/x-www-form-urlencoded', 'idempotency-key': cle }, body: new URLSearchParams(plat(o)) });
  const j = await r.json(); if (!r.ok) throw new Error(chemin + ' : ' + j.error.message); return j;
}
for (const p of P) {
  if (C.liens_paiement[p.id]) { console.log('Lien déjà présent : ' + p.id); continue; }
  const meta = { site: 'aurouge', produit: p.id }, k = `aurouge-${p.id}-${p.prix}`;
  const prod = await api('products', { name: p.nom, description: p.desc, images: [`${C.url}/img/${p.id}-1200.webp`], metadata: meta }, k + '-produit');
  const prix = await api('prices', { product: prod.id, currency: 'eur', unit_amount: p.prix * 100 }, k + '-prix');
  const lien = await api('payment_links', { line_items: { 0: { price: prix.id, quantity: 1 } }, metadata: meta, payment_intent_data: { metadata: meta }, shipping_address_collection: { allowed_countries: { 0: 'FR' } }, phone_number_collection: { enabled: true }, billing_address_collection: 'auto', custom_text: { submit: { message: `Livraison comprise. ${C.delai_livraison}. En payant, vous acceptez les conditions de vente : ${C.url}/cgv/` } }, after_completion: { type: 'hosted_confirmation', hosted_confirmation: { custom_message: 'Merci. Votre numéro de suivi arrivera par e-mail dès l’expédition.' } } }, k + '-lien');
  if (reel) { C.liens_paiement[p.id] = lien.url; fs.writeFileSync('config.json', JSON.stringify(C, null, 2) + '\n'); console.log(p.nom, lien.url); }
}
const wh = await api('webhook_endpoints', { url: C.url + '/api/stripe', enabled_events: { 0: 'checkout.session.completed', 1: 'checkout.session.async_payment_succeeded', 2: 'charge.refunded' }, description: 'Aurouge' }, 'aurouge-webhook-' + C.url);
if (reel) { const r = spawnSync('npx', ['wrangler', 'secret', 'put', 'STRIPE_WEBHOOK_SECRET'], { input: wh.secret, stdio: ['pipe', 'inherit', 'inherit'] }); if (r.status) throw new Error('Secret du webhook non enregistré : à copier depuis Stripe'); console.log('Terminé. Passez ventes_ouvertes à true puis : npm run deploy'); }
