const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
const fs = require('fs');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Order = require('./models/Order');

// 载入环境变量
dotenv.config({ path: path.join(__dirname, 'config.env') });

// 连接 MongoDB（用于用户/认证）
if (process.env.MONGODB_URI) {
  mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => console.log('✅ MongoDB connecté pour les utilisateurs'))
    .catch((err) =>
      console.error('❌ Erreur de connexion MongoDB:', err.message)
    );
}

const app = express();

// Security middleware
app.use(helmet({
  crossOriginEmbedderPolicy: false
}));
// CORS - en dev on accepte localhost sur plusieurs ports (3000, 3001, 3002)
const allowedOrigins = [
  'http://localhost:3000',
  'http://localhost:3001',
  'http://localhost:3002',
  'http://127.0.0.1:3000',
  'http://127.0.0.1:3001',
  'http://127.0.0.1:3002',
];

const isDev = process.env.NODE_ENV !== 'production';

app.use(cors({
  origin: (origin, callback) => {
    // Autoriser requêtes sans origin (ex: Postman)
    if (!origin) return callback(null, true);

    // En développement, on relâche CORS pour éviter les blocages avec les IP locales (ex: 10.x.x.x)
    if (isDev) return callback(null, true);

    // En production, on vérifie la liste blanche
    if (allowedOrigins.includes(origin)) return callback(null, true);

    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Rate limiting (désactivé en développement pour éviter les erreurs 429)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limite par IP en production
});

if (!isDev) {
  app.use(limiter);
}

// Handle preflight requests
app.options('*', cors());

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Système de persistance des données
const DATA_FILE = path.join(__dirname, 'data', 'products.json');

// Créer le dossier data s'il n'existe pas
if (!fs.existsSync(path.join(__dirname, 'data'))) {
  fs.mkdirSync(path.join(__dirname, 'data'));
}

// Fonction pour charger les données depuis le fichier
function loadProducts() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const data = fs.readFileSync(DATA_FILE, 'utf8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.log('Erreur lors du chargement des données:', error.message);
  }
  return [];
}

// Fonction pour sauvegarder les données
function saveProducts(products) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(products, null, 2));
    console.log(`💾 Données sauvegardées: ${products.length} produits`);
  } catch (error) {
    console.error('Erreur lors de la sauvegarde:', error.message);
  }
}

// Données par défaut avec plusieurs catégories
const defaultProducts = [
  // === SMARTPHONES ===
  {
    _id: '1',
    name: 'iPhone 15 Pro',
    description: 'Latest iPhone with advanced features',
    price: 999,
    originalPrice: 1099,
    category: 'smartphones',
    brand: 'Apple',
    stock: 50,
    sku: 'IPH15PRO001',
    weight: 187,
    images: ['/images/iphone-15-pro.jpg'],
    features: ['A17 Pro Chip', '48MP Camera', 'Titanium Design'],
    specifications: {
      'Display': '6.1-inch Super Retina XDR',
      'Storage': '128GB',
      'Color': 'Natural Titanium'
    },
    rating: { average: 4.8, count: 150 },
    isActive: true,
    tags: ['smartphone', 'apple', 'premium'],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: '2',
    name: 'Samsung Galaxy S24',
    description: 'Powerful Android smartphone',
    price: 899,
    originalPrice: 999,
    category: 'smartphones',
    brand: 'Samsung',
    stock: 30,
    sku: 'SGS24PRO001',
    weight: 167,
    images: ['/images/galaxy-s24.jpg'],
    features: ['Snapdragon 8 Gen 3', '200MP Camera', 'AI Features'],
    specifications: {
      'Display': '6.2-inch Dynamic AMOLED',
      'Storage': '256GB',
      'Color': 'Titanium Gray'
    },
    rating: { average: 4.6, count: 89 },
    isActive: true,
    tags: ['smartphone', 'samsung', 'android'],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: '3',
    name: 'Google Pixel 8 Pro',
    description: 'AI-powered smartphone with advanced camera',
    price: 799,
    originalPrice: 899,
    category: 'smartphones',
    brand: 'Google',
    stock: 35,
    sku: 'PIXEL8PRO001',
    weight: 213,
    images: ['/images/pixel-8-pro.jpg'],
    features: ['Google Tensor G3', '50MP Camera', 'AI Magic Eraser'],
    specifications: {
      'Display': '6.7-inch LTPO OLED',
      'Storage': '128GB',
      'Color': 'Obsidian'
    },
    rating: { average: 4.7, count: 120 },
    isActive: true,
    tags: ['smartphone', 'google', 'ai'],
    createdAt: new Date(),
    updatedAt: new Date()
  },

  // === LAPTOPS ===
  {
    _id: '4',
    name: 'MacBook Pro M3',
    description: 'Professional laptop with M3 chip',
    price: 1999,
    originalPrice: 2199,
    category: 'laptops',
    brand: 'Apple',
    stock: 25,
    sku: 'MBP-M3-001',
    weight: 1600,
    images: ['/images/macbook-pro.jpg'],
    features: ['M3 Chip', 'Retina Display', 'Touch Bar'],
    specifications: {
      'Display': '14-inch Liquid Retina XDR',
      'Storage': '512GB SSD',
      'RAM': '16GB'
    },
    rating: { average: 4.9, count: 120 },
    isActive: true,
    tags: ['laptop', 'apple', 'professional'],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: '5',
    name: 'Dell XPS 13',
    description: 'Ultrabook with InfinityEdge display',
    price: 1299,
    originalPrice: 1399,
    category: 'laptops',
    brand: 'Dell',
    stock: 40,
    sku: 'DELL-XPS13-001',
    weight: 1270,
    images: ['/images/dell-xps13.jpg'],
    features: ['InfinityEdge Display', 'Intel i7', 'Thunderbolt 4'],
    specifications: {
      'Display': '13.4-inch FHD+',
      'Processor': 'Intel Core i7',
      'RAM': '16GB LPDDR5'
    },
    rating: { average: 4.5, count: 85 },
    isActive: true,
    tags: ['laptop', 'dell', 'ultrabook'],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: '6',
    name: 'ASUS ROG Strix G15',
    description: 'Gaming laptop with RTX 4060',
    price: 1499,
    originalPrice: 1699,
    category: 'laptops',
    brand: 'ASUS',
    stock: 20,
    sku: 'ASUS-ROG-G15',
    weight: 2100,
    images: ['/images/asus-rog-g15.jpg'],
    features: ['RTX 4060', 'AMD Ryzen 7', '144Hz Display'],
    specifications: {
      'Display': '15.6-inch FHD 144Hz',
      'GPU': 'NVIDIA RTX 4060',
      'RAM': '16GB DDR5'
    },
    rating: { average: 4.4, count: 75 },
    isActive: true,
    tags: ['laptop', 'gaming', 'asus'],
    createdAt: new Date(),
    updatedAt: new Date()
  },

  // === AUDIO ===
  {
    _id: '7',
    name: 'Sony WH-1000XM5',
    description: 'Premium noise-canceling headphones',
    price: 399,
    originalPrice: 449,
    category: 'audio',
    brand: 'Sony',
    stock: 75,
    sku: 'SONY-WH1000XM5',
    weight: 250,
    images: ['/images/sony-wh1000xm5.jpg'],
    features: ['Noise Canceling', '30h Battery', 'Hi-Res Audio'],
    specifications: {
      'Driver': '30mm Dynamic',
      'Frequency': '4Hz-40kHz',
      'Battery': '30 hours'
    },
    rating: { average: 4.7, count: 200 },
    isActive: true,
    tags: ['headphones', 'sony', 'audio'],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: '8',
    name: 'AirPods Pro 2',
    description: 'Wireless earbuds with active noise cancellation',
    price: 249,
    originalPrice: 279,
    category: 'audio',
    brand: 'Apple',
    stock: 100,
    sku: 'AIRPODS-PRO2',
    weight: 5.4,
    images: ['/images/airpods-pro2.jpg'],
    features: ['Active Noise Cancellation', 'Spatial Audio', '6h Battery'],
    specifications: {
      'Driver': 'Custom Apple Driver',
      'Battery': '6h + 24h case',
      'Connectivity': 'Bluetooth 5.3'
    },
    rating: { average: 4.8, count: 300 },
    isActive: true,
    tags: ['earbuds', 'apple', 'wireless'],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: '9',
    name: 'Bose QuietComfort 45',
    description: 'Premium noise-canceling headphones',
    price: 329,
    originalPrice: 379,
    category: 'audio',
    brand: 'Bose',
    stock: 60,
    sku: 'BOSE-QC45',
    weight: 240,
    images: ['/images/bose-qc45.jpg'],
    features: ['Noise Canceling', '24h Battery', 'Comfortable'],
    specifications: {
      'Driver': 'Custom Bose Driver',
      'Battery': '24 hours',
      'Connectivity': 'Bluetooth 5.1'
    },
    rating: { average: 4.6, count: 150 },
    isActive: true,
    tags: ['headphones', 'bose', 'noise-canceling'],
    createdAt: new Date(),
    updatedAt: new Date()
  },

  // === TABLETS ===
  {
    _id: '10',
    name: 'iPad Pro 12.9"',
    description: 'Professional tablet with M2 chip',
    price: 1099,
    originalPrice: 1199,
    category: 'tablets',
    brand: 'Apple',
    stock: 60,
    sku: 'IPAD-PRO-129',
    weight: 682,
    images: ['/images/ipad-pro.jpg'],
    features: ['M2 Chip', 'Liquid Retina XDR', 'Apple Pencil Support'],
    specifications: {
      'Display': '12.9-inch Liquid Retina XDR',
      'Storage': '256GB',
      'Cellular': 'Wi-Fi + Cellular'
    },
    rating: { average: 4.8, count: 95 },
    isActive: true,
    tags: ['tablet', 'apple', 'professional'],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: '11',
    name: 'Samsung Galaxy Tab S9',
    description: 'Premium Android tablet with S Pen',
    price: 799,
    originalPrice: 899,
    category: 'tablets',
    brand: 'Samsung',
    stock: 45,
    sku: 'GALAXY-TAB-S9',
    weight: 498,
    images: ['/images/galaxy-tab-s9.jpg'],
    features: ['S Pen Included', 'AMOLED Display', '5G Ready'],
    specifications: {
      'Display': '11-inch Dynamic AMOLED',
      'Storage': '128GB',
      'S Pen': 'Included'
    },
    rating: { average: 4.5, count: 80 },
    isActive: true,
    tags: ['tablet', 'samsung', 's-pen'],
    createdAt: new Date(),
    updatedAt: new Date()
  },

  // === SMARTWATCHES ===
  {
    _id: '12',
    name: 'Apple Watch Series 9',
    description: 'Advanced smartwatch with health monitoring',
    price: 399,
    originalPrice: 449,
    category: 'smartwatches',
    brand: 'Apple',
    stock: 80,
    sku: 'APPLE-WATCH-S9',
    weight: 39,
    images: ['/images/apple-watch-s9.jpg'],
    features: ['Health Monitoring', 'GPS', '18h Battery'],
    specifications: {
      'Display': 'Always-On Retina',
      'Battery': '18 hours',
      'Connectivity': 'GPS + Cellular'
    },
    rating: { average: 4.7, count: 250 },
    isActive: true,
    tags: ['smartwatch', 'apple', 'health'],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: '13',
    name: 'Samsung Galaxy Watch 6',
    description: 'Premium smartwatch with advanced health features',
    price: 299,
    originalPrice: 349,
    category: 'smartwatches',
    brand: 'Samsung',
    stock: 70,
    sku: 'GALAXY-WATCH-6',
    weight: 28.7,
    images: ['/images/galaxy-watch-6.jpg'],
    features: ['Health Monitoring', 'Sleep Tracking', '40h Battery'],
    specifications: {
      'Display': '1.3-inch Super AMOLED',
      'Battery': '40 hours',
      'Connectivity': 'Bluetooth 5.3'
    },
    rating: { average: 4.4, count: 120 },
    isActive: true,
    tags: ['smartwatch', 'samsung', 'health'],
    createdAt: new Date(),
    updatedAt: new Date()
  },

  // === GAMING ===
  {
    _id: '14',
    name: 'PlayStation 5',
    description: 'Next-gen gaming console',
    price: 499,
    originalPrice: 549,
    category: 'gaming',
    brand: 'Sony',
    stock: 15,
    sku: 'PS5-CONSOLE',
    weight: 4200,
    images: ['/images/ps5-console.jpg'],
    features: ['4K Gaming', 'Ray Tracing', 'SSD Storage'],
    specifications: {
      'CPU': 'AMD Zen 2',
      'GPU': 'AMD RDNA 2',
      'Storage': '825GB SSD'
    },
    rating: { average: 4.9, count: 500 },
    isActive: true,
    tags: ['console', 'sony', 'gaming'],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: '15',
    name: 'Xbox Series X',
    description: 'Most powerful Xbox console',
    price: 499,
    originalPrice: 549,
    category: 'gaming',
    brand: 'Microsoft',
    stock: 12,
    sku: 'XBOX-SERIES-X',
    weight: 4450,
    images: ['/images/xbox-series-x.jpg'],
    features: ['4K Gaming', 'Ray Tracing', 'Quick Resume'],
    specifications: {
      'CPU': 'AMD Zen 2',
      'GPU': 'AMD RDNA 2',
      'Storage': '1TB SSD'
    },
    rating: { average: 4.8, count: 400 },
    isActive: true,
    tags: ['console', 'microsoft', 'gaming'],
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

// Charger les produits depuis le fichier ou utiliser les données par défaut
let mockProducts = loadProducts();
if (mockProducts.length === 0) {
  mockProducts = defaultProducts;
  saveProducts(mockProducts);
  console.log('📦 Données par défaut chargées et sauvegardées');
} else {
  console.log(`📦 ${mockProducts.length} produits chargés depuis le fichier`);
}

// Mock API endpoints
app.get('/api/products', (req, res) => {
  const { category, brand, sort, limit } = req.query;
  let filteredProducts = [...mockProducts];

  // Filtrer par catégorie
  if (category) {
    filteredProducts = filteredProducts.filter(p => p.category === category);
  }

  // Filtrer par marque
  if (brand) {
    filteredProducts = filteredProducts.filter(p => p.brand.toLowerCase() === brand.toLowerCase());
  }

  // Trier les produits
  if (sort) {
    switch (sort) {
      case 'price-asc':
        filteredProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filteredProducts.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'rating-desc':
        filteredProducts.sort((a, b) => b.rating.average - a.rating.average);
        break;
      default:
        // Par défaut, trier par date de création (plus récent en premier)
        filteredProducts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
  }

  // Limiter le nombre de résultats
  if (limit) {
    filteredProducts = filteredProducts.slice(0, parseInt(limit));
  }

  console.log(`📊 Récupération des produits: ${filteredProducts.length} produits trouvés (filtres: catégorie=${category}, marque=${brand}, tri=${sort})`);
  
  res.json({
    success: true,
    count: filteredProducts.length,
    total: mockProducts.length,
    page: 1,
    pages: 1,
    data: filteredProducts
  });
});

// Endpoint pour récupérer les catégories
app.get('/api/categories', (req, res) => {
  const categories = [...new Set(mockProducts.map(p => p.category))];
  const categoriesWithCount = categories.map(category => ({
    name: category,
    count: mockProducts.filter(p => p.category === category).length,
    displayName: category.charAt(0).toUpperCase() + category.slice(1)
  }));

  res.json({
    success: true,
    data: categoriesWithCount
  });
});

// Endpoint pour récupérer les marques
app.get('/api/brands', (req, res) => {
  const brands = [...new Set(mockProducts.map(p => p.brand))];
  const brandsWithCount = brands.map(brand => ({
    name: brand,
    count: mockProducts.filter(p => p.brand === brand).length
  }));

  res.json({
    success: true,
    data: brandsWithCount
  });
});

// Endpoint pour voir le statut de la base de données
app.get('/api/database/status', (req, res) => {
  const categories = [...new Set(mockProducts.map(p => p.category))];
  const brands = [...new Set(mockProducts.map(p => p.brand))];
  
  res.json({
    success: true,
    message: 'Base de données mockée active',
    stats: {
      totalProducts: mockProducts.length,
      activeProducts: mockProducts.filter(p => p.isActive).length,
      totalStock: mockProducts.reduce((sum, p) => sum + (p.stock || 0), 0),
      categories: categories.length,
      brands: brands.length,
      lastUpdate: new Date().toISOString()
    },
    categories: categories.map(cat => ({
      name: cat,
      count: mockProducts.filter(p => p.category === cat).length
    })),
    brands: brands.map(brand => ({
      name: brand,
      count: mockProducts.filter(p => p.brand === brand).length
    })),
    products: mockProducts.map(p => ({
      id: p._id,
      name: p.name,
      price: p.price,
      stock: p.stock,
      category: p.category,
      brand: p.brand,
      isActive: p.isActive
    }))
  });
});

// Endpoint d'analytics pour le tableau de bord admin
app.get('/api/admin/stats', async (req, res) => {
  try {
    const totalProducts = mockProducts.length;

    let totalUsers = 0;
    let totalOrders = 0;
    let totalRevenue = 0;

    try {
      totalUsers = await User.countDocuments();

      const ordersAgg = await Order.aggregate([
        {
          $group: {
            _id: null,
            totalOrders: { $sum: 1 },
            totalRevenue: { $sum: '$totalAmount' }
          }
        }
      ]);

      if (ordersAgg.length > 0) {
        totalOrders = ordersAgg[0].totalOrders || 0;
        totalRevenue = ordersAgg[0].totalRevenue || 0;
      }
    } catch (error) {
      console.error('Erreur lors du calcul des statistiques admin:', error.message);
    }

    return res.json({
      success: true,
      data: {
        totalProducts,
        totalUsers,
        totalOrders,
        totalRevenue
      }
    });
  } catch (error) {
    console.error('Erreur /api/admin/stats:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Erreur lors du chargement des statistiques admin',
      error: error.message
    });
  }
});

app.get('/api/products/:id', (req, res) => {
  const product = mockProducts.find(p => p._id === req.params.id);
  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found'
    });
  }
  res.json({
    success: true,
    data: product
  });
});

app.post('/api/products', (req, res) => {
  const newProduct = {
    _id: Date.now().toString(),
    name: req.body.name || 'Nouveau Produit',
    description: req.body.description || 'Description du produit',
    price: parseFloat(req.body.price) || 0,
    originalPrice: parseFloat(req.body.originalPrice) || parseFloat(req.body.price) || 0,
    category: req.body.category || 'electronics',
    brand: req.body.brand || 'Marque',
    stock: parseInt(req.body.stock) || 0,
    sku: req.body.sku || `SKU-${Date.now()}`,
    weight: parseFloat(req.body.weight) || 0,
    images: req.body.images || ['/images/default-product.jpg'],
    features: req.body.features || ['Nouvelle fonctionnalité'],
    specifications: req.body.specifications || { 'Type': 'Électronique' },
    rating: { average: 0, count: 0 },
    isActive: true,
    tags: req.body.tags || ['nouveau'],
    createdAt: new Date(),
    updatedAt: new Date()
  };
  
  // Ajouter le produit à la base de données
  mockProducts.push(newProduct);
  
  // Sauvegarder les données
  saveProducts(mockProducts);
  
  console.log(`✅ Nouveau produit ajouté: ${newProduct.name} (ID: ${newProduct._id})`);
  console.log(`📊 Total produits: ${mockProducts.length}`);
  
  res.status(201).json({
    success: true,
    message: 'Produit ajouté avec succès',
    data: newProduct
  });
});

app.put('/api/products/:id', (req, res) => {
  const index = mockProducts.findIndex(p => p._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: 'Product not found'
    });
  }
  
  // Mettre à jour le produit dans la base de données
  mockProducts[index] = { 
    ...mockProducts[index], 
    ...req.body, 
    updatedAt: new Date() 
  };
  
  // Sauvegarder les données
  saveProducts(mockProducts);
  
  console.log(`✅ Produit modifié: ${mockProducts[index].name} (ID: ${req.params.id})`);
  
  res.json({
    success: true,
    message: 'Produit modifié avec succès',
    data: mockProducts[index]
  });
});

app.delete('/api/products/:id', (req, res) => {
  const index = mockProducts.findIndex(p => p._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: 'Product not found'
    });
  }
  
  const deletedProduct = mockProducts[index];
  mockProducts.splice(index, 1);
  
  // Sauvegarder les données
  saveProducts(mockProducts);
  
  console.log(`❌ Produit supprimé: ${deletedProduct.name} (ID: ${req.params.id})`);
  console.log(`📊 Total produits: ${mockProducts.length}`);
  
  res.json({
    success: true,
    message: 'Produit supprimé avec succès'
  });
});

// Auth réelle (MongoDB + JWT)
const authController = require('./controllers/authController');
const { protect } = require('./middleware/auth');

app.post('/api/auth/register', authController.register);
app.post('/api/auth/login', authController.login);
app.get('/api/auth/me', protect, authController.getMe);

// Mock user profile endpoints
app.get('/api/users/profile', (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'No token provided'
    });
  }
  res.json({
    success: true,
    user: {
      _id: '1',
      name: 'Admin',
      email: 'admin@cybertech.com',
      role: 'admin',
      phone: '+33 1 23 45 67 89',
      address: '123 Rue de la Tech, 75001 Paris'
    }
  });
});

app.put('/api/users/profile', (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'No token provided'
    });
  }
  res.json({
    success: true,
    message: 'Profile updated successfully',
    user: {
      _id: '1',
      name: req.body.name || 'Admin',
      email: req.body.email || 'admin@cybertech.com',
      role: 'admin',
      phone: req.body.phone || '+33 1 23 45 67 89',
      address: req.body.address || '123 Rue de la Tech, 75001 Paris'
    }
  });
});

// Mock other endpoints
app.get('/api/wishlist', (req, res) => {
  res.json({
    success: true,
    data: []
  });
});

app.post('/api/orders', (req, res) => {
  res.json({
    success: true,
    data: {
      _id: Date.now().toString(),
      ...req.body,
      status: 'pending',
      createdAt: new Date()
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Development Server running on port ${PORT}`);
  console.log(`📱 Frontend: http://localhost:3000`);
  console.log(`🔧 Backend: http://localhost:${PORT}`);
  console.log(`💾 Database: Mock Data (No MongoDB required)`);
  console.log(`👤 Admin Login: admin@cybertech.com / admin123`);
});

module.exports = app;
