# Application de Suivi de Production - Cimenterie

Application web complète pour le suivi de production d'une cimenterie avec backend Node.js (Express + MongoDB) et frontend React.

## Fonctionnalités

### Tableau de Bord
- Vue d'ensemble de la production journalière
- Taux d'utilisation des lignes de production
- Alertes sur les arrêts en cours
- Alertes sur les stocks de matières premières
- Statistiques de production par ligne et par type de ciment

### Gestion de la Production
- Enregistrement de la production par ligne, shift et type de ciment
- Calcul automatique du taux d'utilisation
- Suivi des quantités produites vs prévues
- Historique complet des productions

### Gestion des Stocks
- Suivi des matières premières (Clinker, Gypse, Calcaire, Pouzzolane, Additifs)
- Gestion des stocks avec alertes automatiques
- Opérations d'approvisionnement et de consommation
- Seuils de stock minimum et maximum

### Gestion des Arrêts
- Enregistrement des arrêts de production
- Classification par type (Panne, Maintenance, etc.)
- Suivi de la durée et de l'impact
- Gestion des actions correctives

### Authentification
- Système de connexion sécurisé
- Gestion des rôles (Admin, Superviseur, Opérateur)
- Protection des routes selon les permissions

## Architecture Technique

### Backend
- **Framework**: Express.js
- **Base de données**: MongoDB avec Mongoose
- **Authentification**: JWT (JSON Web Tokens)
- **Sécurité**: bcryptjs pour le hashing des mots de passe
- **Validation**: express-validator

### Frontend
- **Framework**: React 18
- **Routage**: React Router v6
- **HTTP Client**: Axios
- **Gestion d'état**: Context API
- **Style**: CSS personnalisé

## Structure du Projet

```
coum mbaye/
├── backend/
│   ├── controllers/       # Logique métier
│   ├── models/           # Modèles MongoDB
│   ├── routes/           # Routes API
│   ├── middleware/       # Middlewares (auth, etc.)
│   ├── .env              # Variables d'environnement
│   ├── server.js         # Point d'entrée du serveur
│   └── package.json
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/   # Composants réutilisables
    │   ├── pages/        # Pages de l'application
    │   ├── context/      # Context API (AuthContext)
    │   ├── services/     # Services API
    │   ├── App.js
    │   └── index.js
    └── package.json
```

## Installation

### Prérequis
- Node.js (v14 ou supérieur)
- MongoDB (v4.4 ou supérieur)
- npm ou yarn

### Étape 1: Cloner le projet
```bash
cd "C:\Users\bassirou.loum\Downloads\coum mbaye"
```

### Étape 2: Installer MongoDB
Assurez-vous que MongoDB est installé et en cours d'exécution sur votre machine.

**Windows:**
```bash
# Télécharger depuis https://www.mongodb.com/try/download/community
# Démarrer le service MongoDB
net start MongoDB
```

**Alternative: MongoDB Atlas (Cloud)**
Vous pouvez utiliser MongoDB Atlas gratuitement:
1. Créer un compte sur https://www.mongodb.com/cloud/atlas
2. Créer un cluster gratuit
3. Obtenir votre URI de connexion
4. Mettre à jour la variable MONGODB_URI dans backend/.env

### Étape 3: Configurer le Backend
```bash
cd backend
npm install

# Créer le fichier .env (déjà créé, mais vérifier les valeurs)
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/cimenterie
# JWT_SECRET=cimenterie_secret_key_2024
# NODE_ENV=development
```

### Étape 4: Configurer le Frontend
```bash
cd ../frontend
npm install
```

## Lancement de l'application

### Option 1: Lancement manuel (2 terminaux)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
# Le serveur démarre sur http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
# L'application s'ouvre sur http://localhost:3000
```

### Option 2: Lancement rapide (Windows)
Créer un fichier `start.bat` à la racine:
```batch
@echo off
start cmd /k "cd backend && npm run dev"
start cmd /k "cd frontend && npm start"
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion
- `GET /api/auth/me` - Profil utilisateur (protégé)

### Production
- `GET /api/production` - Liste des productions
- `POST /api/production` - Créer une production
- `GET /api/production/:id` - Détails d'une production
- `PUT /api/production/:id` - Modifier une production
- `DELETE /api/production/:id` - Supprimer une production (admin/superviseur)
- `GET /api/production/stats/summary` - Statistiques

### Matières Premières
- `GET /api/matieres-premieres` - Liste des matières
- `POST /api/matieres-premieres` - Créer une matière (admin/superviseur)
- `GET /api/matieres-premieres/:id` - Détails
- `PUT /api/matieres-premieres/:id` - Modifier
- `DELETE /api/matieres-premieres/:id` - Supprimer (admin)
- `GET /api/matieres-premieres/alerts/stock` - Alertes de stock
- `POST /api/matieres-premieres/:id/stock` - Gérer le stock

### Arrêts
- `GET /api/arrets` - Liste des arrêts
- `POST /api/arrets` - Créer un arrêt
- `GET /api/arrets/:id` - Détails
- `PUT /api/arrets/:id` - Modifier
- `DELETE /api/arrets/:id` - Supprimer (admin/superviseur)
- `GET /api/arrets/stats/summary` - Statistiques

### Dashboard
- `GET /api/dashboard` - Statistiques globales

## Utilisation

### Première connexion

1. Démarrer l'application (backend + frontend)
2. Accéder à http://localhost:3000
3. Cliquer sur "S'inscrire"
4. Créer un compte avec les informations suivantes:
   - Prénom et Nom
   - Email
   - Mot de passe (minimum 6 caractères)
   - Rôle (Opérateur, Superviseur, ou Admin)

### Créer un utilisateur Admin par défaut (Optionnel)

Vous pouvez créer un utilisateur admin via MongoDB ou une requête API:

```bash
# Via curl (Windows PowerShell)
Invoke-RestMethod -Uri "http://localhost:5000/api/auth/register" -Method POST -Body (@{
    nom="Admin"
    prenom="Super"
    email="admin@cimenterie.com"
    password="admin123"
    role="admin"
} | ConvertTo-Json) -ContentType "application/json"
```

### Workflow typique

1. **Connexion** - Se connecter avec vos identifiants
2. **Dashboard** - Consulter les statistiques du jour
3. **Production** - Enregistrer la production de chaque shift
4. **Stocks** - Vérifier les niveaux de stock et effectuer des approvisionnements
5. **Arrêts** - Déclarer les arrêts de production avec leurs causes

## Rôles et Permissions

### Opérateur
- Consulter le dashboard
- Ajouter/modifier des productions
- Consulter les stocks
- Déclarer des arrêts

### Superviseur
- Toutes les permissions Opérateur
- Ajouter des matières premières
- Supprimer des productions et arrêts

### Admin
- Toutes les permissions
- Supprimer des matières premières
- Gestion complète du système

## Configuration Avancée

### Variables d'environnement Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/cimenterie
JWT_SECRET=votre_secret_très_sécurisé
NODE_ENV=development
```

### Variables d'environnement Frontend
Créer un fichier `.env` dans le dossier frontend:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## Dépannage

### Le backend ne démarre pas
- Vérifier que MongoDB est en cours d'exécution
- Vérifier les variables dans le fichier .env
- Vérifier que le port 5000 n'est pas déjà utilisé

### Le frontend ne se connecte pas au backend
- Vérifier que le backend est démarré sur le port 5000
- Vérifier la configuration CORS dans server.js
- Vérifier la configuration proxy dans frontend/package.json

### Erreur de connexion MongoDB
- Vérifier que MongoDB est installé et démarré
- Vérifier l'URI de connexion dans .env
- Si vous utilisez MongoDB Atlas, vérifier les whitelist IP

## Améliorations Futures

- [ ] Export des données en Excel/PDF
- [ ] Graphiques interactifs avec Recharts
- [ ] Notifications en temps réel
- [ ] Module de rapports personnalisés
- [ ] Gestion des maintenances préventives
- [ ] Application mobile
- [ ] Intégration avec des capteurs IoT
- [ ] Backup automatique de la base de données

## Technologies Utilisées

- **Backend**: Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs
- **Frontend**: React, React Router, Axios, Context API
- **Outils**: nodemon, create-react-app

## Support

Pour toute question ou problème, contactez l'équipe de développement.

## Licence

Ce projet est propriétaire et confidentiel.

---

Développé pour le suivi de production de la Cimenterie
