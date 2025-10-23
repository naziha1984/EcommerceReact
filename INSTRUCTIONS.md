# 🚀 Instructions d'Installation et de Démarrage

## Prérequis
- Node.js (v14 ou plus récent)
- MongoDB (local ou Atlas)
- npm ou yarn

## Installation Rapide

### Windows
```bash
# Double-cliquez sur install.bat ou exécutez dans le terminal:
install.bat
```

### Linux/Mac
```bash
# Exécutez le script d'installation:
./install.sh
```

### Installation Manuelle
```bash
# 1. Installer les dépendances racine
npm install

# 2. Installer les dépendances backend
cd backend
npm install

# 3. Installer les dépendances frontend
cd ../frontend
npm install

# 4. Créer le dossier uploads
cd ../backend
mkdir uploads
```

## Configuration

### 1. Base de données MongoDB
Assurez-vous que MongoDB est en cours d'exécution sur `localhost:27017`

### 2. Variables d'environnement
Le fichier `backend/config.env` est déjà configuré avec :
- Base de données : `mongodb://localhost:27017/ECOMMERCE_REACT`
- Port backend : 5000
- Port frontend : 3000

## Démarrage

### Windows
```bash
# Double-cliquez sur start.bat ou exécutez:
start.bat
```

### Linux/Mac
```bash
# Exécutez le script de démarrage:
./start.sh
```

### Démarrage Manuel
```bash
# Depuis la racine du projet:
npm run dev
```

## URLs d'Accès

- **Frontend** : http://localhost:3000
- **Backend API** : http://localhost:5000
- **Base de données** : MongoDB sur localhost:27017/ECOMMERCE_REACT

## Fonctionnalités Disponibles

### Pour les Utilisateurs
- ✅ Inscription/Connexion
- ✅ Navigation des produits
- ✅ Recherche et filtres
- ✅ Panier d'achat
- ✅ Processus de commande
- ✅ Profil utilisateur

### Pour les Administrateurs
- ✅ Dashboard administrateur
- ✅ Gestion des produits (CRUD)
- ✅ Gestion des commandes
- ✅ Gestion des utilisateurs
- ✅ Upload d'images

## Structure du Projet

```
ecommerce-full/
├── backend/                 # API Node.js/Express
│   ├── controllers/        # Contrôleurs API
│   ├── models/            # Modèles MongoDB
│   ├── routes/            # Routes API
│   ├── middleware/        # Middleware d'authentification
│   └── uploads/           # Dossier pour les images
├── frontend/              # Application React
│   ├── src/
│   │   ├── components/    # Composants React
│   │   ├── pages/        # Pages de l'application
│   │   ├── context/      # Context API (Auth, Cart)
│   │   └── utils/        # Utilitaires et API
└── README.md             # Documentation complète
```

## Dépannage

### Problème de connexion MongoDB
- Vérifiez que MongoDB est démarré
- Vérifiez l'URI de connexion dans `backend/config.env`

### Erreurs de dépendances
```bash
# Supprimez node_modules et réinstallez
rm -rf node_modules package-lock.json
npm install
```

### Port déjà utilisé
- Changez le port dans `backend/config.env` (PORT=5001)
- Ou arrêtez l'application qui utilise le port

## Support

Pour toute question ou problème, consultez le fichier `README.md` pour la documentation complète.
