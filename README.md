# Aurouge

Boutique de panneaux de lumière rouge. Site statique généré par `build.mjs`, servi par un Worker Cloudflare qui gère aussi les formulaires, les commandes Stripe et l'espace privé.

| Fichier | Rôle |
|---|---|
| `config.json` | Adresse du site, éditeur, ouverture des ventes, liens de paiement |
| `produits.json` | Noms, prix, dimensions, textes des fiches |
| `contenu/` | Guides, questions, pages légales |
| `worker/` | Serveur : formulaires, webhook Stripe, espace privé, calcul du bénéfice |
| `outils/` | Images, création des liens Stripe, tests |
| `visuels/rendu.py` | Scènes 3D (Blender), qui ont servi de modèle aux images du site (générées ensuite avec Higgsfield) |
| `marketing/` | Étude, fournisseurs, publicités, plan de 90 jours |

```
npm install
npm test
npm run deploy     # construit et met en ligne
```

## Ouvrir les ventes
1. Brancher le domaine dans Cloudflare, mettre son adresse dans `url`, puis `indexable: true`.
2. Remplir `delai_livraison`, relire `editeur`, passer `identite_confirmee` et `fournisseur_valide` à `true`.
3. Ajouter le secret `RESEND_API_KEY` (et la variable `EXPEDITEUR`).
4. `node outils/ouvrir-ventes.mjs` montre ce qui sera créé ; avec `--reel`, il le crée dans Stripe.
5. `ventes_ouvertes: true`, puis `npm run deploy`. Le build refuse de sortir s'il manque quelque chose.

Le compte Stripe est partagé avec d'autres boutiques : leurs webhooks recevront aussi les ventes Aurouge (`metadata.site = aurouge`). Vérifier qu'elles ignorent les paiements qu'elles ne connaissent pas avant l'étape 4.
