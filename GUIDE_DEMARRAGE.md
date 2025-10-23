# Guide de Démarrage Rapide

## Installation et Lancement en 5 minutes

### 1. Installer MongoDB (si pas déjà installé)

**Windows:**
1. Télécharger MongoDB Community Server: https://www.mongodb.com/try/download/community
2. Installer avec les options par défaut
3. MongoDB démarre automatiquement comme service Windows

**Vérifier que MongoDB fonctionne:**
```bash
mongo --version
```

### 2. Installer les dépendances

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### 3. Lancer l'application

**Option A - Deux terminaux séparés:**

Terminal 1 (Backend):
```bash
cd backend
npm run dev
```

Terminal 2 (Frontend):
```bash
cd frontend
npm start
```

**Option B - Script automatique (Windows):**
Créer un fichier `start.bat` à la racine et double-cliquer dessus:
```batch
@echo off
echo Demarrage de l'application Cimenterie...
start cmd /k "cd backend && npm run dev"
timeout /t 3
start cmd /k "cd frontend && npm start"
```

### 4. Accéder à l'application

L'application s'ouvre automatiquement sur: **http://localhost:3000**

Le backend API est accessible sur: **http://localhost:5000**

### 5. Première connexion

1. Cliquer sur "S'inscrire"
2. Remplir le formulaire:
   - Prénom: votre prénom
   - Nom: votre nom
   - Email: votre@email.com
   - Rôle: Admin (pour avoir tous les droits)
   - Mot de passe: minimum 6 caractères
3. Cliquer sur "S'inscrire"
4. Vous êtes automatiquement connecté et redirigé vers le dashboard

### 6. Explorer l'application

**Dashboard:**
- Vue d'ensemble de toutes les statistiques
- Production du jour, arrêts en cours, alertes stock

**Production:**
- Cliquer sur "+ Nouvelle Production"
- Remplir les informations (ligne, type de ciment, quantités, shift)
- Enregistrer

**Stocks:**
- Cliquer sur "+ Nouvelle Matière Première"
- Ajouter une matière (ex: Clinker, 1000T actuel, 200T min, 5000T max)
- Utiliser "Gérer Stock" pour faire des approvisionnements ou consommations

**Arrêts:**
- Cliquer sur "+ Nouvel Arrêt"
- Déclarer un arrêt de production avec sa cause et son impact

## Comptes de Test

Pour tester rapidement, créez ces comptes:

**Admin:**
- Email: admin@cimenterie.com
- Password: admin123
- Rôle: Administrateur

**Superviseur:**
- Email: superviseur@cimenterie.com
- Password: super123
- Rôle: Superviseur

**Opérateur:**
- Email: operateur@cimenterie.com
- Password: oper123
- Rôle: Opérateur

## Données de Test

### Production
- **Ligne**: Ligne 1, Ligne 2, Ligne 3
- **Type Ciment**: CPJ 35, CPJ 45, CPJ 55, CPA 55
- **Shift**: Matin, Après-midi, Nuit
- **Quantités**: Exemples réalistes (500-1500 tonnes)

### Matières Premières
- **Clinker**: 2000T actuel, 500T min, 8000T max
- **Gypse**: 800T actuel, 200T min, 3000T max
- **Calcaire**: 1500T actuel, 400T min, 5000T max
- **Pouzzolane**: 600T actuel, 150T min, 2000T max

### Arrêts
- **Types**: Panne, Maintenance préventive, Manque matière première
- **Impact**: Faible, Moyen, Élevé, Critique
- **Durées**: Quelques minutes à plusieurs heures

## Dépannage Rapide

### "Cannot connect to MongoDB"
```bash
# Vérifier si MongoDB est démarré
net start MongoDB

# Si MongoDB n'est pas installé comme service, le démarrer manuellement
mongod
```

### "Port 5000 already in use"
Modifier le port dans `backend/.env`:
```
PORT=5001
```

Et dans `frontend/package.json`, modifier le proxy:
```json
"proxy": "http://localhost:5001"
```

### "Module not found"
```bash
# Réinstaller les dépendances
cd backend
rm -rf node_modules package-lock.json
npm install

cd ../frontend
rm -rf node_modules package-lock.json
npm install
```

### L'application frontend ne charge pas
1. Vérifier que le backend est démarré (http://localhost:5000/api/health)
2. Vider le cache du navigateur (Ctrl + Shift + Delete)
3. Redémarrer le serveur React

## Commandes Utiles

```bash
# Backend - Mode développement avec auto-reload
cd backend
npm run dev

# Backend - Mode production
cd backend
npm start

# Frontend - Mode développement
cd frontend
npm start

# Frontend - Build pour production
cd frontend
npm run build

# Vérifier la santé de l'API
curl http://localhost:5000/api/health
```

## Structure de Base de Données

MongoDB créera automatiquement la base de données `cimenterie` avec les collections:

- **users** - Utilisateurs de l'application
- **productions** - Enregistrements de production
- **matierespremieres** - Matières premières et stocks
- **arrets** - Arrêts de production

## Sécurité

**IMPORTANT pour la production:**

1. Changer le JWT_SECRET dans `.env`:
```
JWT_SECRET=un_secret_tres_long_et_tres_securise_aleatoire
```

2. Utiliser HTTPS en production
3. Activer les règles de firewall MongoDB
4. Utiliser des mots de passe forts
5. Configurer les CORS correctement

## Support

Si vous rencontrez des problèmes:

1. Vérifier les logs du backend (terminal backend)
2. Vérifier la console du navigateur (F12)
3. Consulter le README.md pour plus de détails
4. Vérifier que toutes les dépendances sont installées

---

Bon développement!
