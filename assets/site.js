document.documentElement.classList.add('js');
const $ = (s, e = document) => e.querySelector(s), eur = n => n.toLocaleString('fr-FR') + ' €';
navigator.sendBeacon?.('/api/vue', location.pathname);

const bm = $('.menu'), nav = $('nav.p');
bm?.addEventListener('click', () => { const o = nav.classList.toggle('ouvert'); bm.setAttribute('aria-expanded', o); bm.textContent = o ? 'Fermer' : 'Menu'; });

// Formulaires (liste d'attente, contact, rétractation)
for (const f of document.querySelectorAll('form.f')) f.addEventListener('submit', async e => {
  e.preventDefault();
  const b = $('button', f), r = $('.retour', f), d = Object.fromEntries(new FormData(f));
  if (d.type === 'retractation') d.texte = `Je me rétracte de la commande ${d.commande}, reçue ou passée le ${d.date}.\n${d.texte || ''}`.trim();
  b.disabled = true; r.textContent = 'Envoi…';
  try {
    const x = await fetch('/api/formulaire', { method: 'POST', body: JSON.stringify(d) }), j = await x.json();
    if (!x.ok) throw new Error(j.erreur);
    r.textContent = d.type === 'liste' ? 'C’est noté. Vous recevrez un e-mail à l’ouverture.' : d.type === 'contact' ? 'Message envoyé. Nous vous répondons par e-mail.' : `Rétractation enregistrée le ${j.le}. Gardez une copie de cette page.`;
    if (d.type !== 'retractation') f.reset();
  } catch (err) { r.textContent = err.message && !/fetch|JSON/.test(err.message) ? err.message : 'L’envoi a échoué. Vérifiez votre connexion et réessayez.'; }
  b.disabled = false;
});

// Calculateur de dose
const C = $('#calc');
if (C) {
  const maj = () => {
    const i = +$('#irr').value, m = +$('#min').value, d = i * m * 60 / 1000, n = +$('#sem').value;
    $('#irrv').textContent = i + ' mW/cm²'; $('#minv').textContent = String(m).replace('.', ',') + (m >= 2 ? ' minutes' : ' minute');
    $('#dose').textContent = d.toLocaleString('fr-FR', { maximumFractionDigits: 1 }) + ' J/cm²';
    $('#hebdo').textContent = `Soit ${Math.round(d * n)} J/cm² par semaine et par zone, pour ${n} séances.`;
    $('#equiv').textContent = `Pour recevoir 10 J/cm² à cette irradiance, il faut ${(10000 / i / 60).toLocaleString('fr-FR', { maximumFractionDigits: 1 })} minutes.`;
  };
  C.addEventListener('input', maj); maj();
}
const q = new URLSearchParams(location.search).get('modele'); if (q) for (const s of document.querySelectorAll('select[name=texte]')) if ([...s.options].some(o => o.value === q)) s.value = q;
