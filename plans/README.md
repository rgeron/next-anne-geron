# Améliorer le site Anne Géron

Étude du 28 novembre 2026 sur le commit `29d2d52`. Périmètre prioritaire : prise de repères, navigation, offres et demandes. Les observations combinent lecture du code, contrôle au clavier sur localhost et inspection à un viewport mobile mesuré à 354 × 767 px. Le lint et la vérification TypeScript passent sur la base auditée. Les mesures de position sont des points de comparaison locaux, sans données de fréquentation ni étude utilisateur. L’envoi réel, le widget en production et l’accessibilité complète restent à vérifier.

## Ce qui gêne les visiteurs

1. **Comprendre ce que propose Anne.** L’accueil présente une citation tournante et un long texte animé avant les offres. Le premier lien d’offre dans le contenu commençait à 2 933 px lors de la mesure mobile. Le portrait ouvre la biographie et l’accueil ne contient aucun `h1`. Effort M · risque moyen · confiance élevée. [Ordre de l’accueil](../app/page.tsx#L7) · [Portrait et citations](../components/my-hero.tsx#L39)
2. **Se déplacer d’une page à l’autre.** L’en-tête réduit la navigation à « Menu », même hors mobile. Entrée l’ouvre, Échap le laisse ouvert. Le bouton n’annonce pas son état. Depuis le devis formation, « Contact » ramène à `/` sans ancre alors que le pied de page existe déjà sous le devis. Effort S–M · risque faible · confiance élevée. [Menu](../components/my-header.tsx#L8) · [Pied de page partagé](../app/layout.tsx#L31)
3. **Lire et remplir les formulaires.** Les cinq champs de consultation ont zéro libellé associé. Les deux listes des devis ont un libellé visible dissocié du contrôle. Les statuts de demande passent par des notifications temporaires. Effort M · risque moyen · confiance élevée. [Contact](../components/contact-form.tsx#L25) · [Consultation](../components/consultations/consultation-contact-form.tsx#L29) · [Devis](../components/devis-form.tsx#L102)
4. **Passer à l’action au bon moment.** Sur formation, le lien de devis était à 2 069 px et contenait un bouton. La consultation propose son formulaire en bas, sans raccourci depuis le haut. Le formulaire promet une prise de rendez-vous alors que le texte décrit un rappel. Les pages de devis observées contiennent deux éléments `main`. Effort M · risque faible à moyen · confiance élevée. [Formation](../app/formations/page.tsx#L64) · [Conférences](../app/conferences/page.tsx#L115) · [Consultation](../app/consultations/page.tsx#L164) · [Layout](../app/layout.tsx#L31)
5. **Lire confortablement.** Le blanc sur le taupe de l’en-tête donne un contraste calculé de 3,61:1, sous le repère de 4,5:1 du texte courant. Dans l’arbre d’accessibilité, des lettres du texte animé apparaissent en double. Les citations changent toutes les cinq secondes et les logos défilent en boucle. Effort S–M, intégré au lot 001 · risque faible · confiance élevée. [En-tête audité](https://github.com/rgeron/next-anne-geron/blob/29d2d52908e67de95bd381829ffa797cfb2a8b95/components/my-header.tsx#L44) · [Texte animé audité](https://github.com/rgeron/next-anne-geron/blob/29d2d52908e67de95bd381829ffa797cfb2a8b95/components/ui/text-gradient-scroll.tsx#L134) · [W3C, contraste minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum)

## Ordre de mise en œuvre

1. [001 — Clarifier l’accueil et la navigation](001-accueil-navigation.md) — **Implémenté et vérifié localement**. Les offres sont repérables dès l’arrivée et le contact conserve la page en cours.
2. [002 — Fiabiliser l’expérience des formulaires](002-formulaires.md) — **Implémenté et vérifié localement**. Les quatre demandes ont des libellés accessibles, des retours visibles et un transport simulé en développement.
3. [003 — Rendre les offres et leurs prochaines étapes comparables](003-pages-offres.md) — **Implémenté et vérifié localement**. Les devis, les tarifs et le rappel sont accessibles dès le haut des pages d’offre.

### Direction éditoriale à valider

- Distinguer en premier **organisations** (formations, conférences et ateliers) et **particuliers ou aidants** (consultations). Présenter la protection juridique comme un accès identifié. Le site confirme l’existence de ces publics et de ces missions. Leur ordre commercial reste à valider.
- Mettre les réalisations et les partenaires au service de la confiance, en réemployant les projets et logos déjà publiés. Un témoignage, une promesse de délai ou une nouvelle photo de marque demande une validation éditoriale.
- Partir des éléments existants, portrait, logo, vert profond et fond clair. Préférer une typographie stable et des actions cohérentes. Tester la compréhension avec trois scénarios : trouver une consultation et son tarif, trouver le devis adapté, joindre Anne depuis une sous-page.

### Choix écartés à ce stade

Une refonte de marque, un CMS et un nouveau moteur de prise de rendez-vous ajoutent chacun un chantier entier. Aucun constat prioritaire ne les exige. Un score de conversion ou de performance requiert une mesure dédiée.

## Références

- [UI Skills, improve](https://www.ui-skills.com/skills/shadcn/improve)
- [UI Skills, improve-ui](https://www.ui-skills.com/skills/ibelick/improve-ui)
- [UI Skills, libellés de formulaire](https://www.ui-skills.com/playbook/label-every-form-field)
- [W3C, WCAG 2.2](https://www.w3.org/TR/wcag/)
