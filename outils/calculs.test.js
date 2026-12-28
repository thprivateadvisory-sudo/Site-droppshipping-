import test from 'node:test'; import assert from 'node:assert/strict'; import { benefice, REGLAGES_DEFAUT as R } from '../worker/calculs.js';
test('micro-entreprise : 990 € vendu, 340 € de coût', () => {
  const b = benefice({ montant: 99000, cout: 34000, statut: 'livree' }, R);
  assert.deepEqual(b, { ht: 99000, frais: 1510, cotisations: 12276, cout: 34000, net: 51214 });
});
test('société : la TVA est retirée du chiffre d’affaires', () => {
  const b = benefice({ montant: 99000, cout: 34000, statut: 'livree' }, { ...R, taux_tva: 20, taux_cotisations: 0 });
  assert.equal(b.ht, 82500); assert.equal(b.net, 82500 - 1510 - 34000);
});
test('remboursement : on perd le coût et les frais', () => assert.equal(benefice({ montant: 99000, cout: 34000, statut: 'remboursee' }, R).net, -35510));
