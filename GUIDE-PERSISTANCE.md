# 💾 GUIDE PERSISTANCE DES DONNÉES

## 🎯 **PROBLÈME RÉSOLU :**

Les images et modifications de produits étaient supprimées à chaque redémarrage car le serveur utilisait des données en mémoire.

## ✅ **SOLUTION IMPLÉMENTÉE :**

### **🎯 Système de Persistance :**
- ✅ **Fichier JSON** : `backend/data/products.json`
- ✅ **Sauvegarde automatique** : À chaque modification
- ✅ **Chargement automatique** : Au démarrage du serveur
- ✅ **Données par défaut** : Si aucun fichier n'existe

### **🎯 Fonctionnalités :**

#### **Sauvegarde Automatique :**
- ✅ **Ajout de produit** → Sauvegarde immédiate
- ✅ **Modification de produit** → Sauvegarde immédiate
- ✅ **Suppression de produit** → Sauvegarde immédiate
- ✅ **Images personnalisées** → Persistantes entre les sessions

#### **Chargement Automatique :**
- ✅ **Au démarrage** → Charge les données sauvegardées
- ✅ **Données par défaut** → Si aucun fichier n'existe
- ✅ **Gestion d'erreurs** → Fallback vers données par défaut

## 🚀 **UTILISATION :**

### **🎯 MÉTHODE 1 - Script Persistance (Recommandée) :**
```bash
# Double-clic sur :
DEMARRER-PERSISTANCE.bat
```

### **🎯 MÉTHODE 2 - Vérification :**
```bash
# Double-clic sur :
VERIFIER-PERSISTANCE.bat
```

### **🎯 MÉTHODE 3 - Commandes Manuelles :**

1. **Aller dans le bon répertoire :**
```bash
cd "C:\Users\jrnaz\OneDrive\Desktop\projet react e commerce\ecommerce-full"
```

2. **Démarrer le Backend :**
```bash
cd backend
node server-dev.js
```

3. **Démarrer le Frontend (nouveau terminal) :**
```bash
cd "C:\Users\jrnaz\OneDrive\Desktop\projet react e commerce\ecommerce-full\frontend"
npm start
```

## 🎯 **STRUCTURE DES DONNÉES :**

### **Fichier de Persistance :**
```
backend/
├── data/
│   └── products.json          ← Données persistantes
├── images/
│   ├── iphone-15-pro.jpg      ← Images des produits
│   ├── galaxy-s24.jpg
│   ├── macbook-pro.jpg
│   └── ...
└── server-dev.js              ← Serveur avec persistance
```

### **Format du Fichier :**
```json
[
  {
    "_id": "1",
    "name": "iPhone 15 Pro",
    "price": 999,
    "images": ["/images/iphone-15-pro.jpg"],
    "createdAt": "2025-10-25T18:00:00.000Z",
    "updatedAt": "2025-10-25T18:00:00.000Z"
  }
]
```

## 🎯 **FONCTIONNALITÉS :**

### **Persistance des Images :**
- ✅ **Images personnalisées** : Sauvegardées dans `backend/images/`
- ✅ **Chemins relatifs** : `/images/nom-produit.jpg`
- ✅ **Chargement local** : Plus d'erreurs `via.placeholder.com`

### **Persistance des Données :**
- ✅ **Produits ajoutés** : Restent après redémarrage
- ✅ **Modifications** : Persistantes entre les sessions
- ✅ **Suppressions** : Sauvegardées automatiquement
- ✅ **Métadonnées** : Dates de création/modification

## 🎯 **AVANTAGES :**

### **Pour le Développement :**
- ✅ **Données persistantes** : Plus de perte de données
- ✅ **Images locales** : Chargement rapide et fiable
- ✅ **Sauvegarde automatique** : Pas d'oubli de sauvegarder
- ✅ **Gestion d'erreurs** : Fallback vers données par défaut

### **Pour la Production :**
- ✅ **Base de données simple** : Fichier JSON facile à gérer
- ✅ **Sauvegarde facile** : Copier le fichier `products.json`
- ✅ **Migration simple** : Facile à migrer vers une vraie DB
- ✅ **Performance** : Chargement rapide des données

## 🚨 **EN CAS DE PROBLÈME :**

### **Problème 1 : Données perdues**
- Vérifiez que `backend/data/products.json` existe
- Utilisez `VERIFIER-PERSISTANCE.bat` pour diagnostiquer

### **Problème 2 : Images ne s'affichent pas**
- Vérifiez que les images sont dans `backend/images/`
- Vérifiez que les chemins sont corrects dans `products.json`

### **Problème 3 : Erreurs de sauvegarde**
- Vérifiez les permissions du dossier `backend/data/`
- Redémarrez le serveur pour recréer le fichier

## 🎉 **RÉSULTAT FINAL :**

- ✅ **Données persistantes** entre les redémarrages
- ✅ **Images personnalisées** sauvegardées
- ✅ **Modifications** conservées
- ✅ **Système robuste** avec gestion d'erreurs
- ✅ **Performance optimisée** avec chargement local

---
**🎯 Utilisez `DEMARRER-PERSISTANCE.bat` pour démarrer avec la persistance !**
