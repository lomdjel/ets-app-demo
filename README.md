# ets-app-demo

Application web de gestion des check-in et de suivi des normes de conformité pour emplacements à caractère commercial.

Construite avec une stack moderne orientée **temps réel** : Vue.js 3, GraphQL via Hasura et authentification Firebase.

---

## Stack technique

| Couche | Technologie |
|--------|-------------|
| Frontend | Vue.js 3, Vite |
| State management | Pinia |
| API | GraphQL (Hasura) |
| Client GraphQL | Apollo Client |
| Authentification | Firebase Auth |
| Base de données | PostgreSQL (via Hasura) |
| Styling | CSS3 / Tailwind |

---

## Fonctionnalités principales

- 🔐 **Authentification sécurisée** via Firebase (email/password, session persistante)
- ✅ **Check-in de conformité** par emplacement commercial
- 📊 **Suivi en temps réel** des statuts de conformité via subscriptions GraphQL
- 🏪 **Gestion des emplacements** : création, modification, archivage
- 👤 **Gestion des utilisateurs** et des rôles
- 📋 **Historique des check-ins** par emplacement et par période
- 🔔 **Alertes** sur les non-conformités détectées

---

## Architecture

```
src/
├── components/        # Composants Vue.js réutilisables
├── views/             # Pages de l'application
├── stores/            # State management Pinia
├── graphql/           # Queries, mutations et subscriptions Apollo
│   ├── queries/
│   ├── mutations/
│   └── subscriptions/
├── firebase/          # Configuration et helpers Firebase Auth
├── router/            # Vue Router (routes protégées)
└── utils/             # Helpers et fonctions utilitaires
```

**Flux de données :**
```
Vue.js 3 (Apollo Client) ──► Hasura GraphQL Engine ──► PostgreSQL
                                        │
                               Subscriptions temps réel
                                        │
                              ◄── Mise à jour UI réactive
```

---

## Lancer le projet

### Prérequis
- Node.js 18+
- Instance Hasura (cloud ou locale via Docker)
- Projet Firebase configuré

### Installation

```bash
# Cloner le repo
git clone https://github.com/lomdjel/lolo_ets_app.git
cd lolo_ets_app

# Installer les dépendances
npm install

# Configurer les variables d'environnement
cp .env.example .env
# Renseigner VITE_HASURA_URL, VITE_HASURA_ADMIN_SECRET, VITE_FIREBASE_*
```

### Démarrage

```bash
# Développement
npm run dev

# Build production
npm run build

# Preview production
npm run preview
```

### Hasura (via Docker)

```bash
docker-compose up -d
# Accéder à la console Hasura : http://localhost:8080
```

---

## Variables d'environnement

```env
VITE_HASURA_URL=https://your-hasura-instance.hasura.app/v1/graphql
VITE_HASURA_WS_URL=wss://your-hasura-instance.hasura.app/v1/graphql
VITE_HASURA_ADMIN_SECRET=your-admin-secret
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
```

---

## Choix techniques

**Pourquoi Hasura ?**
Hasura génère automatiquement une API GraphQL complète sur PostgreSQL avec gestion des permissions par rôle, subscriptions temps réel et zero boilerplate. 
Idéal pour un projet avec des besoins de données réactives.

**Pourquoi Apollo Client ?**
Apollo Client s'intègre nativement avec Vue.js 3 via `@apollo/client` et gère le cache, les subscriptions WebSocket et la gestion d'état des requêtes de 
manière élégante.

**Pourquoi Firebase Auth ?**
Authentification robuste, gestion des sessions, sans serveur à maintenir. Le token JWT Firebase est transmis à Hasura pour la validation des permissions.

---

## Auteur

**Lomdjel Mawo** — Développeur Full Stack Senior  
PHP/Symfony · Vue.js · NestJS · Flutter  
[github.com/lomdjel](https://github.com/lomdjel)
