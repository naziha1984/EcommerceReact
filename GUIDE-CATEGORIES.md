# 📱 GUIDE CATÉGORIES DE PRODUITS

## 🎯 **PRODUITS AJOUTÉS :**

### **📱 SMARTPHONES (3 produits) :**
- **iPhone 15 Pro** - Apple - 999€
- **Samsung Galaxy S24** - Samsung - 899€
- **Google Pixel 8 Pro** - Google - 799€

### **💻 LAPTOPS (3 produits) :**
- **MacBook Pro M3** - Apple - 1999€
- **Dell XPS 13** - Dell - 1299€
- **ASUS ROG Strix G15** - ASUS - 1499€

### **🎧 AUDIO (3 produits) :**
- **Sony WH-1000XM5** - Sony - 399€
- **AirPods Pro 2** - Apple - 249€
- **Bose QuietComfort 45** - Bose - 329€

### **📱 TABLETS (2 produits) :**
- **iPad Pro 12.9"** - Apple - 1099€
- **Samsung Galaxy Tab S9** - Samsung - 799€

### **⌚ SMARTWATCHES (2 produits) :**
- **Apple Watch Series 9** - Apple - 399€
- **Samsung Galaxy Watch 6** - Samsung - 299€

### **🎮 GAMING (2 produits) :**
- **PlayStation 5** - Sony - 499€
- **Xbox Series X** - Microsoft - 499€

## 🚀 **FONCTIONNALITÉS :**

### **🎯 Filtrage par Catégorie :**
```bash
# Récupérer tous les smartphones
GET /api/products?category=smartphones

# Récupérer tous les laptops
GET /api/products?category=laptops

# Récupérer tous les produits audio
GET /api/products?category=audio
```

### **🎯 Filtrage par Marque :**
```bash
# Récupérer tous les produits Apple
GET /api/products?brand=Apple

# Récupérer tous les produits Samsung
GET /api/products?brand=Samsung
```

### **🎯 Tri des Produits :**
```bash
# Tri par prix croissant
GET /api/products?sort=price-asc

# Tri par prix décroissant
GET /api/products?sort=price-desc

# Tri par nom
GET /api/products?sort=name-asc

# Tri par rating
GET /api/products?sort=rating-desc
```

### **🎯 Limitation des Résultats :**
```bash
# Limiter à 5 produits
GET /api/products?limit=5

# Combiner filtres
GET /api/products?category=smartphones&brand=Apple&sort=price-asc&limit=3
```

## 🎯 **ENDPOINTS DISPONIBLES :**

### **📊 Statistiques :**
- `GET /api/categories` - Liste des catégories avec compteurs
- `GET /api/brands` - Liste des marques avec compteurs
- `GET /api/database/status` - Statut complet de la base de données

### **🛍️ Produits :**
- `GET /api/products` - Tous les produits (avec filtres)
- `GET /api/products/:id` - Produit spécifique
- `POST /api/products` - Ajouter un produit
- `PUT /api/products/:id` - Modifier un produit
- `DELETE /api/products/:id` - Supprimer un produit

## 🚀 **UTILISATION :**

### **🎯 MÉTHODE 1 - Script Categories (Recommandée) :**
```bash
# Double-clic sur :
DEMARRER-CATEGORIES.bat
```

### **🎯 MÉTHODE 2 - Test des Categories :**
```bash
# Double-clic sur :
TESTER-CATEGORIES.bat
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

## 🎯 **EXEMPLES D'UTILISATION :**

### **Frontend - Filtrage par Catégorie :**
```javascript
// Récupérer les smartphones
const smartphones = await fetch('/api/products?category=smartphones');

// Récupérer les produits Apple
const appleProducts = await fetch('/api/products?brand=Apple');

// Récupérer les 5 produits les moins chers
const cheapest = await fetch('/api/products?sort=price-asc&limit=5');
```

### **Frontend - Navigation par Catégories :**
```javascript
// Récupérer les catégories disponibles
const categories = await fetch('/api/categories');

// Afficher les produits par catégorie
categories.forEach(category => {
  const products = await fetch(`/api/products?category=${category.name}`);
  displayProducts(products);
});
```

## 🎯 **AVANTAGES :**

### **Pour le Développement :**
- ✅ **15 produits** répartis dans 6 catégories
- ✅ **Filtrage avancé** par catégorie et marque
- ✅ **Tri multiple** par prix, nom, rating
- ✅ **Persistance** des données entre les sessions

### **Pour l'Utilisateur :**
- ✅ **Navigation facile** par catégories
- ✅ **Recherche avancée** avec filtres
- ✅ **Tri personnalisé** selon les besoins
- ✅ **Interface intuitive** avec catégories claires

## 🚨 **EN CAS DE PROBLÈME :**

### **Problème 1 : Catégories ne s'affichent pas**
- Vérifiez que le serveur backend est démarré
- Utilisez `TESTER-CATEGORIES.bat` pour diagnostiquer

### **Problème 2 : Filtres ne fonctionnent pas**
- Vérifiez la syntaxe des paramètres de requête
- Testez avec `curl` ou Postman

### **Problème 3 : Données perdues**
- Utilisez `DEMARRER-PERSISTANCE.bat` pour la persistance

## 🎉 **RÉSULTAT FINAL :**

- ✅ **15 produits** répartis dans 6 catégories
- ✅ **Filtrage avancé** par catégorie et marque
- ✅ **Tri multiple** par prix, nom, rating
- ✅ **Persistance** des données entre les sessions
- ✅ **API complète** avec endpoints spécialisés
- ✅ **Interface utilisateur** optimisée pour les catégories

---
**🎯 Utilisez `DEMARRER-CATEGORIES.bat` pour démarrer avec les catégories !**
