# API Inventaire

## Présentation du projet

API Inventaire est une API REST développée avec Node.js et Express.js. Elle permet de gérer les produits et les commandes d'un système de gestion de stock.

Le projet utilise MongoDB pour assurer la persistance des données et intègre des mécanismes de validation afin de garantir la cohérence des informations.

## Technologies utilisées

- **Node.js** : environnement d'exécution JavaScript.
- **Express.js** : framework pour la création de l'API REST.
- **MongoDB** : base de données NoSQL.
- **Mongoose** : ODM pour interagir avec MongoDB.
- **Zod** : validation des données.
- **Supertest** : tests des routes HTTP.
- **Docker** : conteneurisation de l'application.

## Fonctionnalités

### Gestion des produits
- Ajouter un produit.
- Consulter la liste des produits.
- Consulter un produit par son identifiant.
- Modifier un produit.
- Supprimer un produit.
- Rechercher des produits.
- Effectuer une recherche avec pagination.
- Ajouter plusieurs produits.

### Gestion des commandes
- Créer une commande.
- Consulter les commandes.
- Consulter une commande par son identifiant.
- Modifier une commande.
- Supprimer une commande.
- Gérer les statuts des commandes.
- Mettre à jour automatiquement le stock lors des opérations sur les commandes.

## Installation

### 1. Cloner le projet

```bash
git clone URL_DU_DEPOT
```

### 2. Accéder au dossier

```bash
cd API-Inventaire
```

### 3. Installer les dépendances

```bash
npm install
```

## Configuration

Créer un fichier `.env` à la racine du projet et y ajouter les variables suivantes :

```env
PORT=3000
MONGO_URI=votre_chaine_de_connexion_mongodb
```

Remplacer `votre_chaine_de_connexion_mongodb` par votre propre chaîne de connexion MongoDB.

## Démarrage du serveur

Pour lancer le serveur en mode développement :

```bash
npm run dev
```

L'API sera accessible à l'adresse :

```text
http://localhost:3000
```

## Tests

Pour exécuter les tests :

```bash
node --test
```

Les tests permettent notamment de vérifier les réponses des routes de consultation des produits.

## Structure du projet

## Structure du projet

```text
API-Inventaire/
│
├── config/
│   └── database.js
│
├── controllers/
│
├── models/
│
├── routes/
│
├── services/
│
├── validations/
│
├── tests/
│
├── app.js
├── index.js
├── Dockerfile
├── package.json
└── .env
```

## Conteneurisation avec Docker

Le projet dispose d'un Dockerfile permettant de construire une image Docker.

Pour construire l'image :

```bash
docker build -t api-inventaire .
```

Le démarrage du conteneur et la configuration des ports restent à finaliser.
