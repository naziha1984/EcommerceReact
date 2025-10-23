const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config({ path: './config.env' });

// Produits supplémentaires pour enrichir le catalogue
const additionalProducts = [
  {
    name: "Samsung Galaxy Watch 6",
    description: "Montre connectée Samsung avec écran AMOLED, suivi santé et autonomie 2 jours.",
    price: 299.99,
    originalPrice: 349.99,
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
      "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500"
    ],
    category: "electronics",
    brand: "Samsung",
    stock: 35,
    sku: "SGW6-001",
    weight: 28,
    dimensions: {
      length: 4.4,
      width: 4.4,
      height: 1.0
    },
    features: [
      "Écran AMOLED 1.3 pouces",
      "Suivi santé avancé",
      "Autonomie 2 jours",
      "Résistance à l'eau IP68",
      "GPS intégré"
    ],
    specifications: {
      "Écran": "1.3 pouces AMOLED",
      "Autonomie": "2 jours",
      "Résistance": "IP68",
      "Connectivité": "Bluetooth 5.3, Wi-Fi",
      "Capteurs": "Accéléromètre, Gyroscope, Pulsomètre"
    },
    rating: {
      average: 4.6,
      count: 892
    },
    isActive: true,
    tags: ["montre", "samsung", "smartwatch", "sante"]
  },
  {
    name: "Apple Watch Series 9",
    description: "Montre connectée Apple avec puce S9, écran Retina et suivi fitness complet.",
    price: 399.99,
    originalPrice: 449.99,
    images: [
      "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=500",
      "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500"
    ],
    category: "electronics",
    brand: "Apple",
    stock: 25,
    sku: "AWS9-001",
    weight: 39,
    dimensions: {
      length: 4.5,
      width: 3.8,
      height: 1.0
    },
    features: [
      "Puce S9",
      "Écran Retina toujours allumé",
      "Suivi fitness avancé",
      "Résistance à l'eau 50m",
      "GPS + Cellular"
    ],
    specifications: {
      "Processeur": "Puce S9",
      "Écran": "Retina LTPO",
      "Autonomie": "18h",
      "Résistance": "50m",
      "Connectivité": "GPS, Cellular, Wi-Fi"
    },
    rating: {
      average: 4.8,
      count: 1245
    },
    isActive: true,
    tags: ["montre", "apple", "smartwatch", "fitness"]
  },
  {
    name: "Nike Air Jordan 1",
    description: "Baskets iconiques Nike Air Jordan 1 avec design rétro et confort premium.",
    price: 129.99,
    originalPrice: 149.99,
    images: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500"
    ],
    category: "clothing",
    brand: "Nike",
    stock: 60,
    sku: "NAJ1-001",
    weight: 400,
    dimensions: {
      length: 32,
      width: 12,
      height: 8
    },
    features: [
      "Design iconique rétro",
      "Cuir premium",
      "Semelle Air-Sole",
      "Style intemporel",
      "Confort optimal"
    ],
    specifications: {
      "Matériau": "Cuir premium",
      "Technologie": "Air-Sole",
      "Couleurs": "Blanc, Noir, Rouge",
      "Pointures": "36-46",
      "Style": "Baskets rétro"
    },
    rating: {
      average: 4.7,
      count: 2156
    },
    isActive: true,
    tags: ["chaussures", "nike", "jordan", "retro"]
  },
  {
    name: "Adidas Stan Smith",
    description: "Baskets classiques Adidas Stan Smith en cuir blanc avec détails verts.",
    price: 89.99,
    originalPrice: 99.99,
    images: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500"
    ],
    category: "clothing",
    brand: "Adidas",
    stock: 80,
    sku: "ASS-001",
    weight: 350,
    dimensions: {
      length: 30,
      width: 11,
      height: 7
    },
    features: [
      "Design classique intemporel",
      "Cuir blanc premium",
      "Détails verts iconiques",
      "Semelle en caoutchouc",
      "Polyvalence maximale"
    ],
    specifications: {
      "Matériau": "Cuir blanc",
      "Semelle": "Caoutchouc",
      "Couleurs": "Blanc/Vert",
      "Pointures": "36-46",
      "Style": "Baskets classiques"
    },
    rating: {
      average: 4.5,
      count: 1834
    },
    isActive: true,
    tags: ["chaussures", "adidas", "classique", "cuir"]
  },
  {
    name: "MacBook Pro 16\" M3",
    description: "MacBook Pro 16 pouces avec puce M3, écran Liquid Retina XDR et performances exceptionnelles.",
    price: 2499.99,
    originalPrice: 2699.99,
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500",
      "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500"
    ],
    category: "electronics",
    brand: "Apple",
    stock: 15,
    sku: "MBP16M3-001",
    weight: 2100,
    dimensions: {
      length: 35.57,
      width: 24.81,
      height: 1.68
    },
    features: [
      "Puce M3 Pro/Max",
      "Écran Liquid Retina XDR 16 pouces",
      "Jusqu'à 22h d'autonomie",
      "Ports Thunderbolt 4",
      "Touch ID"
    ],
    specifications: {
      "Processeur": "Puce M3 Pro/Max",
      "Écran": "16.2 pouces Liquid Retina XDR",
      "Mémoire": "18GB ou 36GB unifiée",
      "Stockage": "512GB, 1TB, 2TB, 4TB, 8TB",
      "Autonomie": "Jusqu'à 22h"
    },
    rating: {
      average: 4.9,
      count: 456
    },
    isActive: true,
    tags: ["laptop", "apple", "macbook", "pro"]
  },
  {
    name: "Sony PlayStation 5",
    description: "Console de jeu PlayStation 5 avec SSD ultra-rapide et ray tracing.",
    price: 499.99,
    originalPrice: 549.99,
    images: [
      "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500",
      "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=500"
    ],
    category: "electronics",
    brand: "Sony",
    stock: 20,
    sku: "PS5-001",
    weight: 4200,
    dimensions: {
      length: 39.0,
      width: 26.0,
      height: 9.6
    },
    features: [
      "SSD ultra-rapide 825GB",
      "Ray tracing hardware",
      "4K à 120fps",
      "DualSense controller",
      "Rétrocompatibilité PS4"
    ],
    specifications: {
      "Processeur": "AMD Zen 2 8 cœurs",
      "GPU": "AMD RDNA 2",
      "Stockage": "SSD 825GB",
      "Résolution": "4K à 120fps",
      "Audio": "Tempest 3D AudioTech"
    },
    rating: {
      average: 4.8,
      count: 3421
    },
    isActive: true,
    tags: ["console", "sony", "playstation", "gaming"]
  },
  {
    name: "Xbox Series X",
    description: "Console de jeu Xbox Series X avec 4K native et Quick Resume.",
    price: 479.99,
    originalPrice: 499.99,
    images: [
      "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500",
      "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=500"
    ],
    category: "electronics",
    brand: "Microsoft",
    stock: 18,
    sku: "XSX-001",
    weight: 4400,
    dimensions: {
      length: 30.1,
      width: 15.1,
      height: 15.1
    },
    features: [
      "4K native à 60fps",
      "SSD 1TB ultra-rapide",
      "Quick Resume",
      "Rétrocompatibilité",
      "Game Pass inclus"
    ],
    specifications: {
      "Processeur": "AMD Zen 2 8 cœurs",
      "GPU": "AMD RDNA 2",
      "Stockage": "SSD 1TB",
      "Résolution": "4K à 60fps",
      "Rétrocompatibilité": "Xbox, Xbox 360, Xbox One"
    },
    rating: {
      average: 4.7,
      count: 2891
    },
    isActive: true,
    tags: ["console", "microsoft", "xbox", "gaming"]
  },
  {
    name: "Nintendo Switch OLED",
    description: "Console Nintendo Switch avec écran OLED 7 pouces et autonomie améliorée.",
    price: 349.99,
    originalPrice: 379.99,
    images: [
      "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500",
      "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=500"
    ],
    category: "electronics",
    brand: "Nintendo",
    stock: 30,
    sku: "NSO-001",
    weight: 420,
    dimensions: {
      length: 24.2,
      width: 10.2,
      height: 1.4
    },
    features: [
      "Écran OLED 7 pouces",
      "Autonomie jusqu'à 9h",
      "Stockage 64GB",
      "Joy-Con inclus",
      "Mode portable et TV"
    ],
    specifications: {
      "Écran": "OLED 7 pouces",
      "Autonomie": "Jusqu'à 9h",
      "Stockage": "64GB",
      "Résolution": "720p portable, 1080p TV",
      "Contrôleurs": "Joy-Con inclus"
    },
    rating: {
      average: 4.6,
      count: 1876
    },
    isActive: true,
    tags: ["console", "nintendo", "switch", "portable"]
  },
  {
    name: "Canon EOS R6 Mark II",
    description: "Appareil photo hybride Canon EOS R6 Mark II avec capteur 24MP et vidéo 4K.",
    price: 2499.99,
    originalPrice: 2699.99,
    images: [
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500",
      "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=500"
    ],
    category: "electronics",
    brand: "Canon",
    stock: 12,
    sku: "CER6M2-001",
    weight: 588,
    dimensions: {
      length: 13.8,
      width: 9.8,
      height: 8.8
    },
    features: [
      "Capteur 24MP full-frame",
      "Vidéo 4K 60p",
      "Stabilisation 5 axes",
      "Autofocus 1053 points",
      "Écran tactile vari-angle"
    ],
    specifications: {
      "Capteur": "24MP full-frame",
      "Vidéo": "4K 60p",
      "ISO": "100-102400",
      "Autofocus": "1053 points",
      "Écran": "3 pouces tactile vari-angle"
    },
    rating: {
      average: 4.8,
      count: 234
    },
    isActive: true,
    tags: ["appareil", "canon", "photo", "hybride"]
  },
  {
    name: "Sony A7 IV",
    description: "Appareil photo hybride Sony A7 IV avec capteur 33MP et vidéo 4K 60p.",
    price: 2499.99,
    originalPrice: 2699.99,
    images: [
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500",
      "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=500"
    ],
    category: "electronics",
    brand: "Sony",
    stock: 10,
    sku: "SA7IV-001",
    weight: 658,
    dimensions: {
      length: 13.1,
      width: 9.6,
      height: 9.6
    },
    features: [
      "Capteur 33MP full-frame",
      "Vidéo 4K 60p",
      "Stabilisation 5 axes",
      "Autofocus 759 points",
      "Écran tactile 3 pouces"
    ],
    specifications: {
      "Capteur": "33MP full-frame",
      "Vidéo": "4K 60p",
      "ISO": "100-51200",
      "Autofocus": "759 points",
      "Écran": "3 pouces tactile"
    },
    rating: {
      average: 4.9,
      count: 187
    },
    isActive: true,
    tags: ["appareil", "sony", "photo", "hybride"]
  }
];

async function addMoreProducts() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Add new products
    for (const productData of additionalProducts) {
      const product = new Product(productData);
      await product.save();
    }
    console.log(`${additionalProducts.length} additional products created`);

    console.log('✅ Additional products added successfully!');
    console.log('\n📱 New products added:');
    additionalProducts.forEach((product, index) => {
      console.log(`${index + 1}. ${product.name} - $${product.price}`);
    });

  } catch (error) {
    console.error('❌ Error adding products:', error);
  } finally {
    await mongoose.disconnect();
    console.log('\n🔌 Disconnected from MongoDB');
  }
}

// Run the function
addMoreProducts();
