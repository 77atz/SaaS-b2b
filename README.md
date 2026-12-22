# Nexus B2B — Front-end interactif

Prototype **front-end uniquement** construit avec Next.js 16, React 19, TypeScript et CSS.

## Fonctionnalités de la démo

- Page d’accueil responsive avec preview produit, sidebar glassmorphism et cartes interactives
- Interface inspirée de ChatGPT avec suggestions, messages et composer flottant
- Navigation entre l’accueil, la connexion, l’inscription et le dashboard
- Session de démonstration simulée dans le navigateur
- Dashboard avec statistiques et activité récente
- Création, liste et suppression de clients locaux
- Génération et révocation de clés API **factices**
- Enregistrement local des messages du chat
- Thème sombre violet/cyan, glassmorphism et respect de `prefers-reduced-motion`

## Limitation importante

Ce projet ne contient **ni backend, ni base PostgreSQL, ni API réelle**.

- La connexion et l’inscription sont simulées avec `localStorage`.
- Les clients et messages sont stockés uniquement dans le navigateur.
- Les clés générées sont des valeurs factices et ne fonctionnent sur aucun serveur.
- Aucun appel IA n’est effectué et aucune réponse IA n’est simulée.

## Installation locale

Prérequis : Node.js 20.9 ou supérieur et npm.

```bash
npm install
npm run dev
```

Ouvrez `http://127.0.0.1:3000`.

## Vérifications

```bash
npm run typecheck
npm run build
```

Pour tester le build de production en loopback :

```bash
npm run start -- --hostname 127.0.0.1 --port 3000
```

## Déploiement gratuit

Le dépôt peut être importé dans **Vercel**, **Netlify** ou **Cloudflare Pages** avec l’offre gratuite, sous réserve des limites du service.

Pour Vercel :

1. Pousser ce dépôt sur GitHub.
2. Importer le repository dans Vercel.
3. Laisser le framework détecté sur **Next.js**.
4. Ne configurer aucune variable d’environnement : cette version front-end n’en utilise pas.

## Structure

- `app/` : pages publiques, authentification de démo et dashboard
- `components/` : provider de démo, formulaires, navigation et composants interactifs
- `lib/types.ts` : types partagés
- `app/globals.css` : design responsive et animations

## Archive

`SaaS-b2b.zip` contient le code source front-end, en excluant `node_modules`, `.next`, `.git`, les fichiers `.env` et les secrets.
