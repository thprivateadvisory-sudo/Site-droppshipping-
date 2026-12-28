// Bénéfice d'une commande. Montants en centimes, taux en %.
export const REGLAGES_DEFAUT = {
  taux_tva: 0,            // 0 = franchise en base de TVA ; 20 = TVA collectée
  taux_cotisations: 12.4, // micro-entreprise, vente de marchandises (à vérifier chaque année) ; 0 en société
  frais_pct: 1.5, frais_fixe: 25, // estimation des frais Stripe, carte européenne
  fournisseur_email: '', fournisseur_auto: 0,
};
export function benefice(c, r) {
  if (c.statut === 'remboursee') return { ht: 0, frais: Math.round(c.montant * r.frais_pct / 100) + r.frais_fixe, cotisations: 0, cout: c.cout, net: -c.cout - Math.round(c.montant * r.frais_pct / 100) - r.frais_fixe };
  const ht = Math.round(c.montant / (1 + r.taux_tva / 100));
  const frais = Math.round(c.montant * r.frais_pct / 100) + r.frais_fixe;
  const cotisations = Math.round(ht * r.taux_cotisations / 100);
  return { ht, frais, cotisations, cout: c.cout, net: ht - frais - cotisations - c.cout };
}
