# 🎅 Secret Santa App

Application web pour organiser un échange de cadeaux Secret Santa (Amis Invisibles) au sein d'une équipe.

## ✨ Fonctionnalités

- **Création d'événements** : Créez un Secret Santa pour votre équipe
- **Gestion des participants** : Invitez par email, attribution automatique des rôles
- **Tirage au sort intelligent** : Algorithme respectant les exclusions définies
- **Listes de souhaits** : Chaque participant peut créer sa wishlist
- **Vue admin complète** : Visualisez tous les tirages et statuts
- **Bilingue** : Interface en français et anglais
- **Sécurisé** : Authentification par magic link, restriction par domaine email

## 🛠 Stack technique

- **Framework** : Next.js 14 (App Router)
- **Base de données** : PostgreSQL (Supabase recommandé)
- **ORM** : Prisma
- **Emails** : Resend
- **Styling** : Tailwind CSS
- **i18n** : next-intl
- **Déploiement** : Vercel

## 🚀 Déploiement

### Prérequis

1. Un compte [Vercel](https://vercel.com)
2. Une base de données PostgreSQL ([Supabase](https://supabase.com) gratuit recommandé)
3. Un compte [Resend](https://resend.com) pour les emails

### Étapes

#### 1. Créer la base de données Supabase

1. Créez un projet sur [Supabase](https://supabase.com)
2. Récupérez l'URL de connexion dans **Settings > Database > Connection string (URI)**
3. Notez cette URL, elle servira pour `DATABASE_URL`

#### 2. Configurer Resend

1. Créez un compte sur [Resend](https://resend.com)
2. Créez une API Key dans **API Keys**
3. (Optionnel) Ajoutez et vérifiez votre domaine pour personnaliser l'expéditeur

#### 3. Déployer sur Vercel

1. Forkez ou pushez ce repo sur GitHub
2. Importez le projet dans Vercel
3. Configurez les variables d'environnement :

```
DATABASE_URL=postgresql://...
RESEND_API_KEY=re_...
FROM_EMAIL=Secret Santa <noreply@votredomaine.com>
NEXT_PUBLIC_APP_URL=https://votre-app.vercel.app
```

4. Déployez !

#### 4. Initialiser la base de données

Après le premier déploiement, exécutez dans le terminal Vercel ou localement :

```bash
npx prisma db push
```

## 💻 Développement local

```bash
# Installer les dépendances
npm install

# Copier et configurer les variables d'environnement
cp .env.example .env
# Éditez .env avec vos valeurs

# Initialiser la base de données
npx prisma generate
npx prisma db push

# Lancer le serveur de développement
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000)

## 📁 Structure du projet

```
src/
├── app/                    # Pages et routes API (App Router)
│   ├── api/               # Routes API
│   ├── create/            # Page création d'événement
│   ├── event/[eventId]/   # Pages événement (participant & admin)
│   └── join/[token]/      # Page d'authentification magic link
├── components/            # Composants React
├── lib/                   # Utilitaires (auth, email, db, draw)
└── messages/              # Traductions (fr.json, en.json)
```

## 🔐 Sécurité

- **Magic Links** : Authentification sans mot de passe via liens email uniques
- **Tokens sécurisés** : Générés avec nanoid (32 caractères)
- **Restriction domaine** : Seules les adresses @aglgroup.com sont acceptées
- **Sessions** : Cookies httpOnly avec expiration (30j participants, 90j admins)

## 🎨 Personnalisation

### Changer le domaine email autorisé

Dans `src/lib/auth.ts`, modifiez :
```typescript
export const ALLOWED_EMAIL_DOMAINS = ['votredomaine.com'];
```

### Modifier les couleurs

Les couleurs sont définies dans `tailwind.config.ts` sous `theme.extend.colors.santa`

## 📝 Licence

MIT - Fait avec ❤️ pour AGL Group
