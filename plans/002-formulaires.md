# 002 — Rendre les demandes accessibles et fiables

Base `29d2d52` · 28 novembre 2026 · P1 · effort M · risque moyen · confiance élevée · indépendant du lot 001.

## Résultat attendu

Le visiteur sait ce qui lui est demandé, comprend le résultat de l’envoi et garde sa saisie s’il doit corriger une erreur. Les quatre intentions restent distinctes : contact général, demande de rappel, devis de formation, devis de conférence.

## État vérifié

- `components/contact-form.tsx:25–64` et `components/consultations/consultation-contact-form.tsx:29–59` utilisent des placeholders comme seuls libellés. Le formulaire de consultation avait cinq contrôles sans `labels` associés. Le contact général utilise des demi-largeurs sur petit écran.
- `components/devis-form.tsx:102–144` affiche `htmlFor="formationType"` et `htmlFor="audienceSize"`, sans identifiant correspondant sur les déclencheurs. Les deux associations manquent dans le DOM. Des identifiants génériques de devis et de contact, comme `name` et `email`, cohabitent sous le même layout.
- Les trois formulaires gèrent l’attente avec `useTransition`, puis affichent un toast et ciblent le formulaire par son identifiant pour le réinitialiser. Les actions `app/actions/send-*.action.ts` renvoient parfois le message brut de l’exception SMTP.
- `app/actions/send-consultation-email.action.ts:17–32` attend une chaîne optionnelle pour `message` alors que `FormData.get` renvoie `null` si la clé est absente. `app/actions/send-devis-request.action.ts:17–42` vérifie des chaînes non vides pour les choix de devis, alors que l’affichage fournit des options déterminées. La page de consultation explique qu’Anne recontacte le visiteur pour convenir d’un créneau (`app/consultations/page.tsx:208–217`).

## Périmètre et repères

Modifier les trois formulaires, les actions d’envoi associées et les éventuels tests de ces comportements. `DevisForm` est déjà utilisé par les deux pages de devis. Reprendre le modèle `label htmlFor` / `Input id` de `components/devis-form.tsx:48–70`, avec des identifiants uniques par formulaire. Conserver les noms de données, les options valides, les tarifs, les destinataires configurés et les deux chemins de devis. Le libellé de la section de consultation et l’ancre d’arrivée relèvent du lot 003.

## Mise en œuvre

1. Associer un libellé visible à chaque champ, y compris aux sélecteurs. Donner aux champs contact, consultation et devis des identifiants uniques. Utiliser `type="tel"` avec l’autocomplétion adaptée et les champs en pleine largeur sur mobile. Clarifier les champs facultatifs. **Vérifier** qu’un clic sur chaque libellé active le champ attendu et que les listes restent utilisables au clavier. Aucune collision d’identifiant sur les pages de devis. [UI Skills, libellés](https://www.ui-skills.com/playbook/label-every-form-field)
2. Afficher les erreurs près des champs et un état de traitement/réussite persistant dans le formulaire, annoncé aux technologies d’assistance. Préserver la saisie après erreur, empêcher les doubles envois pendant l’attente et effacer le formulaire uniquement après confirmation réelle de l’action. Employer « Demander un rappel » pour la consultation. **Vérifier** avec une action simulée que le formulaire attend, garde les valeurs après échec et affiche la confirmation après réussite.
3. Vérifier la cohérence serveur pour les options de devis, accepter l’absence du message facultatif en consultation et présenter une erreur générique en cas d’échec SMTP. Employer les libellés existants dans le mail de devis. Relire le rendu des champs saisis dans les messages HTML et appliquer un échappement adapté aux valeurs textuelles. **Vérifier** les quatre intentions avec des données fictives, en simulant le transport. Un choix invalide n’entraîne aucun envoi. Les formats texte et HTML reflètent la même demande.
4. Réutiliser la logique déjà commune aux deux devis. Les décisions sur un module partagé de traitement de toutes les demandes et son seam font l’objet de la revue d’architecture. Une factorisation des actions peut suivre les tests caractérisant les résultats actuels.

## Vérification de sortie

- Avec Node.js 24 et pnpm 9.15.2, `pnpm lint`, `pnpm exec tsc --noEmit --incremental false` et `pnpm build` sortent avec le code 0. Turbopack doit pouvoir ouvrir son port local de compilation.
- Parcourir `/#footer`, `/consultations`, `/formations/devis` et `/conferences/devis` à 320 et 390 px, au clavier. Vérifier les noms accessibles, la conservation de saisie et la confirmation avec un transport de test. Le dépôt ne contient actuellement aucun test d’envoi. Les vérifications d’échec et de réussite utilisent un envoi simulé, sans identifiants Gmail ni destinataire réel.
- En cas de divergence, relire `git diff --stat 29d2d52..HEAD -- components app/actions`. Reconfirmer tout changement de champs requis, de collecte ou de promesse de délai avec Anne avant de l’introduire.

## Validation locale

Les quatre demandes ont été testées dans le navigateur avec des données fictives. Les contrôles sont associés à leur libellé, les listes de devis sont accessibles au clavier et les pages testées s’affichent sans défilement horizontal à des largeurs mobiles de 320 et 390 px. Un e-mail invalide et un public manquant ont déclenché une erreur près du champ, conservé la saisie et déplacé le focus sur le contrôle à corriger. Après la réussite simulée, le formulaire s’est vidé et la confirmation est restée visible.

`pnpm test` vérifie le contenu des quatre e-mails en mémoire, l’absence de tentative de transport sur une demande invalide et la réponse à un échec simulé du transport. Le lint, TypeScript et la compilation de production passent. Tous les essais ont utilisé la simulation locale, sans connexion SMTP.
