# 003 — Rendre les offres et leurs prochaines étapes faciles à trouver

Base `29d2d52` · 28 novembre 2026 · P2 · effort M · risque faible à moyen · confiance élevée · finaliser après les lots 001 et 002.

## Résultat attendu

En arrivant directement sur une offre, le visiteur comprend à qui elle s’adresse, ce qu’elle propose et quelle étape suivre. Il passe au bon devis ou à la demande de rappel en une action, et revient à l’offre depuis un devis.

## État vérifié

- `app/formations/page.tsx:66–92` affiche le catalogue, puis un lien de devis qui contient un bouton. En mobile, ce lien commençait à 2 069 px sur la page mesurée. `app/conferences/page.tsx:82–129` partage cette structure et précise déjà ses publics.
- `app/consultations/page.tsx:12–19,164–217` affiche les tarifs puis le formulaire. Au viewport de l’audit, le formulaire commençait à environ 3 165 px et aucun lien principal n’y menait directement. Le texte explique le rappel nécessaire à la prise de rendez-vous.
- `app/layout.tsx:32` fournit un `main`. Les pages offre et devis en ajoutent un autre. Deux zones `main` ont été observées sur formation et les deux devis.
- `components/formations/formation-card.tsx` et `components/conferences/conference-card.tsx` rendent la même structure, en changeant uniquement les noms des props et des exports.

## Périmètre et repères

Les pages formations, conférences, consultations, les deux devis, les cartes associées, et les racines de contenu dans `app/mandataire/client-page.tsx` et `app/partenaires/page.tsx`. Conserver les routes, tarifs, durées, publics, exemples et contraintes métier publiés. Réutiliser `Button asChild` de `components/ui/button.tsx:39–57` si un lien doit recevoir le style du bouton. S’inspirer du passage dédié aux publics dans `app/conferences/page.tsx:89–100`.

## Mise en œuvre

1. Donner à chaque page offre un titre textuel, une introduction courte et une action principale en haut. Sur formation et conférences, « Demander un devis » mène au devis correspondant. Sur consultation, « Demander un rappel » mène à une ancre de formulaire et « Voir les tarifs » à une ancre stable. Compléter les pages de devis par un lien de retour explicite et une étape suivante qui correspond au traitement réel. **Vérifier** les liens et ancres depuis une entrée directe, sans passer par l’accueil.
2. Transformer tout couple lien/bouton imbriqué sur ces parcours en une seule cible clavier. Donner au layout la responsabilité de l’unique repère principal et remplacer les `main` secondaires dans les pages identifiées. Conserver un seul `h1` textuel par route. **Vérifier** que `document.querySelectorAll("main").length` et `document.querySelectorAll("h1").length` valent chacun 1 sur toutes les routes publiques de contenu et que chaque action donne un seul arrêt Tab.
3. Présenter les mêmes repères visuels pour les offres, dont le public, un aperçu et l’action. Garder les contenus spécialisés dans leur page. Envisager le regroupement des deux cartes identiques seulement si cela concentre une règle utile et réduit la duplication observée. **Vérifier** la cohérence visuelle et la lisibilité en mobile et bureau, avec les mêmes intitulés sur l’accueil, dans le menu et sur les pages.

## Vérification de sortie

- Avec Node.js 24 et pnpm 9.15.2, `pnpm lint`, `pnpm exec tsc --noEmit --incremental false` et `pnpm build` sortent avec le code 0. Turbopack doit pouvoir ouvrir son port local de compilation.
- Vérifier les cinq destinations à 320, 390 et 1280 px. Depuis chaque offre, le lien visible mène à la bonne page ou à la bonne ancre. Le retour depuis le devis ramène à l’offre. Les détails des consultations et tarifs restent accessibles. Vérifier aussi `/partenaires` et `/mandataire` pour les repères de page.
- Revoir `git diff --stat 29d2d52..HEAD -- app components/formations components/conferences components/ui/button.tsx`. Les changements des lots 001 et 002 sont attendus, notamment les repères, les libellés et les formulaires. Reconfirmer les extraits affectés avant de travailler sur ces fichiers.

## Validation locale

Les pages Formations et Conférences et ateliers proposent un lien vers le devis dès leur introduction. Les deux devis affichent le formulaire correspondant et un retour explicite à l’offre. La page Consultations propose des liens vers `#tarifs` et `#rappel`. Les tarifs reprennent 80 € pour une séance d’une heure et 250 € pour les trois séances de 45 minutes du pack aidant / aidé.

Les accès aux devis et leurs retours, les liens vers les tarifs et le rappel, le focus à l’arrivée des ancres et le premier champ du formulaire ont été vérifiés au clavier à 320, 390 et 1280 px. Les huit pages publiques répondent 200 avec un seul repère `main` et un seul titre `h1`. Le lint, TypeScript, les tests de formulaires et la compilation de production passent.
