# Image de base Node.js
FROM node:22

# Répertoire de travail dans le conteneur
WORKDIR /app

# Copier les fichiers de dépendances
COPY package*.json ./

# Installer les dépendances
RUN npm install

# Copier le reste du projet
COPY . .

# Port utilisé par l'API
EXPOSE 3000

# Démarrer le serveur
CMD ["node", "index.js"]