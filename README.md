# Anne Géron

Site d’Anne Géron. Le projet utilise Next.js, React et Tailwind CSS.

## Démarrer en local

Utiliser Node.js 24 et pnpm 9.15.2.

```bash
pnpm install --frozen-lockfile
pnpm dev --hostname 127.0.0.1
```

Le site est accessible sur [localhost:3000](http://localhost:3000).

Les formulaires d’envoi d’e-mails utilisent `GMAIL_USER`, `GMAIL_APPLICATION_SECRET` et `EMAIL_TO` dans `.env.local`. Ces variables sont nécessaires à l’envoi des messages. Les pages peuvent être consultées sans elles.

## Vérifier le projet

```bash
pnpm lint
pnpm build
```
