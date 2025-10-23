const mongoose = require('mongoose');
const Product = require('./models/Product');
const User = require('./models/User');
require('dotenv').config({ path: './config.env' });

// Sample products data
const sampleProducts = [
  {
    name: "iPhone 15 Pro",
    description: "Le dernier iPhone avec puce A17 Pro, caméra 48MP et design en titane.",
    price: 1199.99,
    originalPrice: 1299.99,
    images: [
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
    ],
    category: "electronics",
    brand: "Apple",
    stock: 50,
    sku: "IPH15PRO-001",
    weight: 187,
    dimensions: {
      length: 14.67,
      width: 7.15,
      height: 0.83
    },
    features: [
      "Puce A17 Pro",
      "Caméra 48MP",
      "Design en titane",
      "Écran Super Retina XDR",
      "Résistance à l'eau IP68"
    ],
    specifications: {
      "Écran": "6.1 pouces Super Retina XDR",
      "Stockage": "128GB, 256GB, 512GB, 1TB",
      "Caméra": "48MP + 12MP + 12MP",
      "Batterie": "Jusqu'à 23h de lecture vidéo",
      "Couleur": "Titane naturel, Titane bleu, Titane blanc, Titane noir"
    },
    rating: {
      average: 4.8,
      count: 1247
    },
    isActive: true,
    tags: ["smartphone", "apple", "premium", "5g"]
  },
  {
    name: "MacBook Air M2",
    description: "MacBook Air avec puce M2, écran Liquid Retina 13 pouces et design ultra-fin.",
    price: 1299.99,
    originalPrice: 1399.99,
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500",
      "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500"
    ],
    category: "electronics",
    brand: "Apple",
    stock: 30,
    sku: "MBA-M2-001",
    weight: 1240,
    dimensions: {
      length: 30.41,
      width: 21.5,
      height: 1.13
    },
    features: [
      "Puce M2",
      "Écran Liquid Retina 13 pouces",
      "Jusqu'à 18h d'autonomie",
      "Design ultra-fin",
      "Touch ID"
    ],
    specifications: {
      "Processeur": "Puce M2 8 cœurs",
      "Mémoire": "8GB ou 16GB unifiée",
      "Stockage": "256GB, 512GB, 1TB, 2TB",
      "Écran": "13.6 pouces Liquid Retina",
      "Couleur": "Gris sidéral, Argent"
    },
    rating: {
      average: 4.7,
      count: 892
    },
    isActive: true,
    tags: ["laptop", "apple", "m2", "portable"]
  },
  {
    name: "Samsung Galaxy S24 Ultra",
    description: "Smartphone Android premium avec S Pen, caméra 200MP et écran Dynamic AMOLED 2X.",
    price: 1099.99,
    originalPrice: 1199.99,
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500"
    ],
    category: "electronics",
    brand: "Samsung",
    stock: 45,
    sku: "SGS24U-001",
    weight: 232,
    dimensions: {
      length: 16.29,
      width: 7.9,
      height: 0.88
    },
    features: [
      "S Pen inclus",
      "Caméra 200MP",
      "Écran Dynamic AMOLED 2X",
      "Processeur Snapdragon 8 Gen 3",
      "Résistance à l'eau IP68"
    ],
    specifications: {
      "Écran": "6.8 pouces Dynamic AMOLED 2X",
      "Processeur": "Snapdragon 8 Gen 3",
      "Mémoire": "12GB RAM",
      "Stockage": "256GB, 512GB, 1TB",
      "Caméra": "200MP + 50MP + 10MP + 10MP"
    },
    rating: {
      average: 4.6,
      count: 756
    },
    isActive: true,
    tags: ["smartphone", "samsung", "android", "s-pen"]
  },
  {
    name: "Nike Air Max 270",
    description: "Chaussures de sport Nike avec technologie Air Max pour un confort maximal.",
    price: 149.99,
    originalPrice: 169.99,
    images: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500"
    ],
    category: "clothing",
    brand: "Nike",
    stock: 100,
    sku: "NAM270-001",
    weight: 350,
    dimensions: {
      length: 32,
      width: 12,
      height: 8
    },
    features: [
      "Technologie Air Max",
      "Tige en mesh respirant",
      "Semelle extérieure en caoutchouc",
      "Design rétro moderne",
      "Confort toute la journée"
    ],
    specifications: {
      "Matériau": "Mesh, Cuir synthétique",
      "Semelle": "Air Max 270",
      "Couleurs": "Blanc, Noir, Bleu, Rouge",
      "Pointures": "36-46",
      "Style": "Baskets"
    },
    rating: {
      average: 4.4,
      count: 2341
    },
    isActive: true,
    tags: ["chaussures", "nike", "sport", "air-max"]
  },
  {
    name: "Sony WH-1000XM5",
    description: "Casque sans fil premium avec réduction de bruit active et son haute qualité.",
    price: 399.99,
    originalPrice: 449.99,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500"
    ],
    category: "electronics",
    brand: "Sony",
    stock: 25,
    sku: "SWH1000XM5-001",
    weight: 250,
    dimensions: {
      length: 20,
      width: 17,
      height: 8
    },
    features: [
      "Réduction de bruit active",
      "Son haute qualité",
      "Autonomie 30h",
      "Charge rapide",
      "Contrôles tactiles"
    ],
    specifications: {
      "Autonomie": "30h avec réduction de bruit",
      "Charge": "3h en 3 minutes",
      "Connectivité": "Bluetooth 5.2",
      "Microphone": "8 microphones",
      "Poids": "250g"
    },
    rating: {
      average: 4.9,
      count: 1876
    },
    isActive: true,
    tags: ["casque", "sony", "audio", "sans-fil"]
  },
  {
    name: "Dyson V15 Detect",
    description: "Aspirateur sans fil Dyson avec détection laser et filtration HEPA.",
    price: 649.99,
    originalPrice: 699.99,
    images: [
      "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=500",
      "https://images.unsplash.com/photo-1581578731548-c6a0c3f2fcc0?w=500"
    ],
    category: "home",
    brand: "Dyson",
    stock: 15,
    sku: "DV15D-001",
    weight: 3200,
    dimensions: {
      length: 25,
      width: 10,
      height: 110
    },
    features: [
      "Détection laser",
      "Filtration HEPA",
      "Autonomie 60 minutes",
      "Aspiration puissante",
      "Accessoires multiples"
    ],
    specifications: {
      "Autonomie": "60 minutes",
      "Aspiration": "230 AW",
      "Filtration": "HEPA H13",
      "Poids": "3.2kg",
      "Accessoires": "7 accessoires inclus"
    },
    rating: {
      average: 4.7,
      count: 634
    },
    isActive: true,
    tags: ["aspirateur", "dyson", "sans-fil", "menage"]
  },
  {
    name: "iPad Pro 12.9\"",
    description: "Tablette iPad Pro avec puce M2, écran Liquid Retina XDR et Apple Pencil.",
    price: 1099.99,
    originalPrice: 1199.99,
    images: [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500",
      "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=500"
    ],
    category: "electronics",
    brand: "Apple",
    stock: 40,
    sku: "IPP12-001",
    weight: 682,
    dimensions: {
      length: 28.06,
      width: 21.49,
      height: 0.64
    },
    features: [
      "Puce M2",
      "Écran Liquid Retina XDR",
      "Apple Pencil compatible",
      "Magic Keyboard compatible",
      "Face ID"
    ],
    specifications: {
      "Écran": "12.9 pouces Liquid Retina XDR",
      "Processeur": "Puce M2",
      "Stockage": "128GB, 256GB, 512GB, 1TB, 2TB",
      "Caméra": "12MP + 10MP",
      "Autonomie": "Jusqu'à 10h"
    },
    rating: {
      average: 4.8,
      count: 1123
    },
    isActive: true,
    tags: ["tablette", "apple", "ipad", "pro"]
  },
  {
    name: "Adidas Ultraboost 22",
    description: "Chaussures de course Adidas avec technologie Boost pour une énergie de retour maximale.",
    price: 189.99,
    originalPrice: 209.99,
    images: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500"
    ],
    category: "clothing",
    brand: "Adidas",
    stock: 80,
    sku: "AUB22-001",
    weight: 280,
    dimensions: {
      length: 30,
      width: 11,
      height: 7
    },
    features: [
      "Technologie Boost",
      "Primeknit+",
      "Torsion System",
      "Semelle Continental",
      "Confort maximal"
    ],
    specifications: {
      "Technologie": "Boost + Primeknit+",
      "Semelle": "Continental Rubber",
      "Couleurs": "Blanc, Noir, Bleu, Rouge",
      "Pointures": "36-46",
      "Usage": "Course, Fitness"
    },
    rating: {
      average: 4.5,
      count: 1892
    },
    isActive: true,
    tags: ["chaussures", "adidas", "course", "boost"]
  }
];

// Sample admin user
const adminUser = {
  name: "Admin",
  email: "admin@eshop.com",
  password: "admin123",
  role: "admin"
};

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Product.deleteMany({});
    await User.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user
    const admin = new User(adminUser);
    await admin.save();
    console.log('Admin user created');

    // Create products
    for (const productData of sampleProducts) {
      const product = new Product(productData);
      await product.save();
    }
    console.log(`${sampleProducts.length} products created`);

    console.log('Database seeded successfully!');
    console.log('\nAdmin credentials:');
    console.log('Email: admin@eshop.com');
    console.log('Password: admin123');
    console.log('\nYou can now test the application with sample data.');

  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
}

// Run the seed function
seedDatabase();
