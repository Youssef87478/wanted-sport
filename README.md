# WANTED SPORT — site

Site statique original (code propre, aucune copie du repo GitHub sans licence) :
`index.html` + `app.js` + `logo.jpg` / `logo-full.jpg`. Aucune dépendance, aucun build.

## Contenu
- Catégories : **Tonyat** (S–XXL), **Godasat** (40–45), **Survets** (S–XXL)
  — d'après la description de la chaîne fournisseur Jemla sport (vêtements de sport en gros).
- **Aucun prix, photo ou stock inventé** : cartes « Prix bientôt / Photo bientôt »,
  prix + photo du modèle confirmés sur WhatsApp (0708 787 459) avant commande.
- Commande : COMMANDER → taille/pointure + nom + téléphone + ville → message WhatsApp pré-rempli.
- Paiement à la livraison, Laâyoune + Maroc.

## Ajouter un vrai produit
Dans `app.js`, tableau `PRODUCTS` : remplir `name`, `price` (DH), `photo`
(fichier image déposé dans ce dossier) et garder `cat` = tonyat/godasat/survets.

## Déploiement gratuit (à faire par l'agent principal / navigateur)
État vérifié le 2026-12-19 : connecteur Cloudflare `not_connected`,
connecteur Vercel `not_connected`, `gh` non authentifié → pas de déploiement
direct possible depuis ce sous-agent.
Route recommandée (même que WANTED STYLE) :
1. Nouveau repo GitHub `wanted-sport` avec ces fichiers (index.html à la racine).
2. Cloudflare Pages → connecter le repo → domaine `wanted-sport.pages.dev` si libre.
Alternative : connecter le compte via https://agent.meta.ai/connectors/connect/cloudflare
ou https://agent.meta.ai/connectors/connect/vercel puis déployer ce dossier.
