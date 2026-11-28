# 001 — Clarifier l’accueil et la navigation

Base `29d2d52` · 28 novembre 2026 · P1 · effort M · risque moyen · confiance élevée · aucune dépendance.

## Résultat attendu

Un visiteur identifie Anne Géron et son activité sans interaction. Il distingue les offres pour les organisations des consultations, puis accède au contact depuis n’importe quelle page. Le clavier permet d’utiliser la navigation mobile et le texte essentiel reste stable.

## État vérifié

- `app/page.tsx:9–14` enchaîne `Hero`, `TextScrollSection`, `BentoSection`, les logos puis les travaux. Au viewport mesuré de 354 × 767 px, le premier lien d’offre dans le contenu était à 2 933 px.
- `components/my-hero.tsx:39–127` fait tourner les citations avec `setInterval(..., 5000)` et ouvre la biographie par un bouton sur le portrait. Le document d’accueil ne comporte pas de `h1`.
- `components/my-header.tsx:25–40` utilise `router.push("/")` puis `setTimeout(..., 100)` pour les sections. L’en-tête n’affiche aucun lien lorsque le menu est replié. Après ouverture par Entrée, Échap ne fermait pas le menu. Le bouton n’a pas d’attribut `aria-expanded`.
- `app/layout.tsx:31–34` rend `Header`, le contenu et `Footer` sur chaque page. `components/my-footer.tsx:9` fournit déjà la cible `id="footer"`.
- `components/ui/text-gradient-scroll.tsx:134–156` rend deux couches de lettres. `app/globals.css:27–37` anime les logos en continu. Le contraste mesuré pour le blanc sur le taupe de l’en-tête est de 3,61:1.

## Périmètre et repères

Routes existantes : `/`, `/formations`, `/conferences`, `/consultations`, `/mandataire`, `/partenaires`, `/formations/devis`, `/conferences/devis`. Conserver les liens entrants, le portrait, le logo, les coordonnées et les crédits. S’inspirer des liens `next/link` de `components/bento/formations-card.tsx` et de la palette vert profond/fond clair déjà utilisée. Les tarifs et le traitement des demandes relèvent des lots suivants.

Modifier l’en-tête, l’accueil, le portrait, les cartes d’accueil, la présentation animée, les logos et les styles strictement nécessaires. Toucher au layout racine seulement pour les repères communs, comme la cible du lien d’évitement. Garder `#footer` et `#projects-section` comme destinations adressables.

## Mise en œuvre

1. Rendre le nom d’Anne cliquable vers l’accueil, afficher les destinations prioritaires sur grand écran et rendre « Contact » identifiable. Utiliser `#footer` sur la page courante et `/#projects-section` pour les travaux. Marquer la page courante avec `aria-current` et gérer le cas des sous-pages de devis. Supprimer la temporisation de navigation. **Vérifier** que « Contact » depuis `/formations/devis` conserve le chemin et produit `/formations/devis#footer`. Vérifier aussi le lien direct `/#projects-section`.
2. Sur mobile, faire du menu une divulgation de navigation native. Exposer le nom, l’état et la relation de contrôle. Fermer par Échap et replacer le focus sur le déclencheur. Fermer lors de l’activation d’un lien et vérifier que le focus reste utilisable. Ajouter un lien d’évitement vers le contenu et un focus clavier visible sur les deux fonds. **Vérifier** Entrée, Tab, Maj+Tab, Échap, activation et retour à 320 et 390 px. Les commandes principales offrent une zone tactile de 44 px au moins.
3. En haut de l’accueil, placer un `h1` textuel, un résumé de l’activité et des actions vers les offres et le contact. Décrire brièvement à qui s’adresse chaque offre. Faire suivre de la présentation, des partenaires et des réalisations. Rendre la biographie trouvable par un lien explicite. Retirer la rotation du texte principal et rendre le texte long lisible dès son affichage. Garder les logos stables ou fournir une pause et respecter la préférence de mouvement réduit. **Vérifier** que le titre, le métier et au moins un accès explicite aux offres sont visibles sans défiler à 390 × 844 px. Les informations essentielles sont présentes à 320 px, avec réduction de mouvement et sans défilement horizontal.
4. Vérifier le contraste de l’en-tête, des liens et des textes de taille normale. Relever au moins 4,5:1 pour le texte courant. **Vérifier** le rendu par défaut et les états de focus/survol, en conservant un indicateur de focus indépendant de la couleur du texte. [W3C, contraste minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum)

## Vérification de sortie

- Avec Node.js 24 et pnpm 9.15.2, `pnpm lint`, `pnpm exec tsc --noEmit --incremental false` et `pnpm build` sortent avec le code 0. Turbopack doit pouvoir ouvrir son port local de compilation.
- Démarrer `pnpm dev --hostname 127.0.0.1`. Les routes ci-dessus répondent 200, les liens du menu et les ancres arrivent à la cible annoncée. Vérifier le clavier et les largeurs 320, 390 et 1280 px. Le dépôt ne contient actuellement aucun test navigateur.
- Les changements restent dans le périmètre. En cas de divergence avec la base, relire `git diff --stat 29d2d52..HEAD -- app/page.tsx app/layout.tsx app/globals.css components` et reconfirmer les états avant de modifier le code. Revalider avec Anne toute affirmation métier nouvelle.

## Références

[UI Skills, zones tactiles](https://www.ui-skills.com/) · [WCAG 2.2](https://www.w3.org/TR/wcag/)

## Validation locale

L’accueil a été vérifié à 320, 390 et 1280 px. À 390 × 844 px, le bouton « Découvrir les offres » et le premier intitulé d’offre sont visibles sans défiler. Le contrôle mobile mesure 44 px de haut et le menu revient au déclencheur après Échap. Le lien d’évitement place le focus sur le contenu. Depuis le devis formation, « Contact » mène à `/formations/devis#footer` et place le focus sur le pied de page. « Réalisations » mène à `/#projects-section`, et l’ancien lien `/qui-suis-je` redirige vers `/#a-propos`.

Les huit pages publiques répondent 200. La compilation Turbopack, le lint et la vérification TypeScript passent. Le contraste calculé des nouvelles paires de texte et de fond est compris entre 6,76:1 et 13,79:1.
