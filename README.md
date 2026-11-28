# Anne Géron

Site d’Anne Géron. Le projet utilise Next.js, React et Tailwind CSS.

## Démarrer en local

Utiliser Node.js 24 et pnpm 9.15.2.

```bash
pnpm install --frozen-lockfile
pnpm dev --hostname 127.0.0.1
```

Le site est accessible sur [localhost:3000](http://localhost:3000).

Avec `pnpm dev`, les formulaires simulent les envois en mémoire. Pour utiliser aussi la simulation dans une compilation de production lancée en local, démarrer le serveur avec `MAIL_DELIVERY=preview pnpm start`. Le site en production utilise `GMAIL_USER`, `GMAIL_APPLICATION_SECRET` et `EMAIL_TO` pour les envois SMTP.

## Vérifier le projet

```bash
pnpm lint
pnpm test
pnpm build
```
