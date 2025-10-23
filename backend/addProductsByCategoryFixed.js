const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config({ path: './config.env' });

// Taux de change USD vers TND (Dinar Tunisien)
const USD_TO_TND = 3.1;

// Fonction pour générer un SKU unique
function generateUniqueSKU(prefix, index) {
  const timestamp = Date.now().toString().slice(-6);
  return `${prefix}-${index.toString().padStart(3, '0')}-${timestamp}`;
}

// Produits par catégorie avec prix en dinars tunisiens
const productsByCategory = {
  electronics: [
    {
      name: "iPhone 15 Pro Max",
      description: "iPhone 15 Pro Max avec puce A17 Pro, caméra 48MP et écran Super Retina XDR 6.7 pouces.",
      price: 4199.99, // ~$1355 USD
      originalPrice: 4599.99,
      images: [
        "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500",
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
      ],
      category: "electronics",
      brand: "Apple",
      stock: 25,
      sku: generateUniqueSKU("IP15PM", 1),
      weight: 221,
      dimensions: { length: 15.9, width: 7.7, height: 0.8 },
      features: ["Puce A17 Pro", "Caméra 48MP", "Écran 6.7 pouces", "Titanium", "USB-C"],
      specifications: {
        "Processeur": "A17 Pro",
        "Écran": "6.7 pouces Super Retina XDR",
        "Caméra": "48MP principale + 12MP ultra-grand angle",
        "Stockage": "256GB, 512GB, 1TB",
        "Résistance": "IP68"
      },
      rating: { average: 4.8, count: 1256 },
      isActive: true,
      tags: ["iphone", "apple", "smartphone", "premium"]
    },
    {
      name: "Samsung Galaxy S24 Ultra",
      description: "Samsung Galaxy S24 Ultra avec S Pen, caméra 200MP et écran Dynamic AMOLED 6.8 pouces.",
      price: 3899.99, // ~$1258 USD
      originalPrice: 4199.99,
      images: [
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
        "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500"
      ],
      category: "electronics",
      brand: "Samsung",
      stock: 30,
      sku: generateUniqueSKU("SGS24U", 1),
      weight: 232,
      dimensions: { length: 16.2, width: 7.9, height: 0.9 },
      features: ["S Pen inclus", "Caméra 200MP", "Écran 6.8 pouces", "Titanium", "5G"],
      specifications: {
        "Processeur": "Snapdragon 8 Gen 3",
        "Écran": "6.8 pouces Dynamic AMOLED",
        "Caméra": "200MP principale + 50MP périscope",
        "Stockage": "256GB, 512GB, 1TB",
        "S Pen": "Inclus"
      },
      rating: { average: 4.7, count: 892 },
      isActive: true,
      tags: ["samsung", "galaxy", "smartphone", "s-pen"]
    },
    {
      name: "iPad Pro 12.9\" M2",
      description: "iPad Pro 12.9 pouces avec puce M2, écran Liquid Retina XDR et Apple Pencil 2.",
      price: 3199.99, // ~$1032 USD
      originalPrice: 3499.99,
      images: [
        "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500",
        "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=500"
      ],
      category: "electronics",
      brand: "Apple",
      stock: 20,
      sku: generateUniqueSKU("IPP12M2", 1),
      weight: 682,
      dimensions: { length: 28.06, width: 21.49, height: 0.64 },
      features: ["Puce M2", "Écran 12.9 pouces", "Apple Pencil 2", "Face ID", "USB-C"],
      specifications: {
        "Processeur": "M2",
        "Écran": "12.9 pouces Liquid Retina XDR",
        "Stockage": "128GB, 256GB, 512GB, 1TB, 2TB",
        "Connectivité": "Wi-Fi, 5G (optionnel)",
        "Apple Pencil": "2ème génération"
      },
      rating: { average: 4.9, count: 456 },
      isActive: true,
      tags: ["ipad", "apple", "tablet", "pro"]
    }
  ],
  
  clothing: [
    {
      name: "Costume Homme Premium",
      description: "Costume homme 3 pièces en laine mérinos, coupe moderne et élégante.",
      price: 899.99, // ~$290 USD
      originalPrice: 1099.99,
      images: [
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500",
        "https://images.unsplash.com/photo-1594938298605-c8158d9a9a80?w=500"
      ],
      category: "clothing",
      brand: "Premium Tailor",
      stock: 15,
      sku: generateUniqueSKU("CSM", 1),
      weight: 1200,
      dimensions: { length: 80, width: 60, height: 5 },
      features: ["Laine mérinos", "3 pièces", "Coupe moderne", "Doublure soie", "Boutons nacrés"],
      specifications: {
        "Matériau": "Laine mérinos 100%",
        "Composition": "Veste + Pantalon + Gilet",
        "Couleurs": "Bleu marine, Charcoal, Noir",
        "Tailles": "S, M, L, XL, XXL",
        "Entretien": "Nettoyage à sec"
      },
      rating: { average: 4.6, count: 234 },
      isActive: true,
      tags: ["costume", "homme", "laine", "premium"]
    },
    {
      name: "Robe de Soirée Élégante",
      description: "Robe de soirée en soie avec broderies, coupe fluide et élégante.",
      price: 699.99, // ~$226 USD
      originalPrice: 899.99,
      images: [
        "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500",
        "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500"
      ],
      category: "clothing",
      brand: "Elegance",
      stock: 20,
      sku: generateUniqueSKU("RSE", 1),
      weight: 400,
      dimensions: { length: 120, width: 40, height: 3 },
      features: ["Soie naturelle", "Broderies main", "Coupe fluide", "Doublure soie", "Fermeture invisible"],
      specifications: {
        "Matériau": "Soie 100%",
        "Couleurs": "Noir, Rouge, Bleu nuit",
        "Tailles": "XS, S, M, L, XL",
        "Longueur": "Longueur sol",
        "Entretien": "Nettoyage à sec"
      },
      rating: { average: 4.8, count: 187 },
      isActive: true,
      tags: ["robe", "soirée", "soie", "élégant"]
    },
    {
      name: "Manteau Hiver Femme",
      description: "Manteau d'hiver en laine cachemire avec doublure, coupe cintrée et élégante.",
      price: 1299.99, // ~$419 USD
      originalPrice: 1599.99,
      images: [
        "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500",
        "https://images.unsplash.com/photo-1591047139825-d8b29608153e?w=500"
      ],
      category: "clothing",
      brand: "Winter Luxe",
      stock: 12,
      sku: generateUniqueSKU("MHF", 1),
      weight: 800,
      dimensions: { length: 100, width: 50, height: 8 },
      features: ["Cachemire 100%", "Doublure soie", "Coupe cintrée", "Boutons corne", "Poches intérieures"],
      specifications: {
        "Matériau": "Cachemire 100%",
        "Doublure": "Soie naturelle",
        "Couleurs": "Camel, Noir, Gris",
        "Tailles": "XS, S, M, L, XL",
        "Longueur": "Mi-mollet"
      },
      rating: { average: 4.9, count: 156 },
      isActive: true,
      tags: ["manteau", "hiver", "cachemire", "luxe"]
    }
  ],
  
  home: [
    {
      name: "Canapé 3 Places Premium",
      description: "Canapé 3 places en cuir italien, design moderne et confort exceptionnel.",
      price: 2499.99, // ~$806 USD
      originalPrice: 2999.99,
      images: [
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500",
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500"
      ],
      category: "home",
      brand: "Luxury Home",
      stock: 8,
      sku: generateUniqueSKU("C3P", 1),
      weight: 85000,
      dimensions: { length: 220, width: 90, height: 85 },
      features: ["Cuir italien", "Assise profonde", "Coussin d'accoudoir", "Pieds métal", "Garantie 5 ans"],
      specifications: {
        "Matériau": "Cuir italien 100%",
        "Dimensions": "220x90x85 cm",
        "Couleurs": "Noir, Marron, Cognac",
        "Assise": "Profonde 60cm",
        "Garantie": "5 ans"
      },
      rating: { average: 4.7, count: 89 },
      isActive: true,
      tags: ["canapé", "cuir", "luxe", "salon"]
    },
    {
      name: "Table à Manger 8 Personnes",
      description: "Table à manger en chêne massif, design scandinave et finition naturelle.",
      price: 1899.99, // ~$613 USD
      originalPrice: 2299.99,
      images: [
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500",
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500"
      ],
      category: "home",
      brand: "Nordic Wood",
      stock: 6,
      sku: generateUniqueSKU("TM8P", 1),
      weight: 45000,
      dimensions: { length: 200, width: 100, height: 75 },
      features: ["Chêne massif", "Finition naturelle", "Pieds en X", "8 personnes", "Livraison gratuite"],
      specifications: {
        "Matériau": "Chêne massif",
        "Dimensions": "200x100x75 cm",
        "Capacité": "8 personnes",
        "Finition": "Huile naturelle",
        "Style": "Scandinave"
      },
      rating: { average: 4.8, count: 67 },
      isActive: true,
      tags: ["table", "chêne", "scandinave", "salon"]
    },
    {
      name: "Lustre Cristal Moderne",
      description: "Lustre en cristal de Murano, design contemporain et éclairage LED.",
      price: 1299.99, // ~$419 USD
      originalPrice: 1599.99,
      images: [
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500",
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500"
      ],
      category: "home",
      brand: "Crystal Luxe",
      stock: 10,
      sku: generateUniqueSKU("LCM", 1),
      weight: 15000,
      dimensions: { length: 80, width: 80, height: 120 },
      features: ["Cristal Murano", "LED intégrée", "Dimmable", "Design moderne", "Installation incluse"],
      specifications: {
        "Matériau": "Cristal Murano",
        "Éclairage": "LED 3000K",
        "Puissance": "60W",
        "Dimmable": "Oui",
        "Installation": "Incluse"
      },
      rating: { average: 4.6, count: 45 },
      isActive: true,
      tags: ["lustre", "cristal", "led", "moderne"]
    }
  ],
  
  beauty: [
    {
      name: "Kit Maquillage Professionnel",
      description: "Kit maquillage complet avec 24 fards à paupières, rouges à lèvres et pinceaux.",
      price: 299.99, // ~$97 USD
      originalPrice: 399.99,
      images: [
        "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500",
        "https://images.unsplash.com/photo-1515688594390-b649af70d282?w=500"
      ],
      category: "beauty",
      brand: "Beauty Pro",
      stock: 25,
      sku: generateUniqueSKU("KMP", 1),
      weight: 800,
      dimensions: { length: 30, width: 20, height: 8 },
      features: ["24 fards", "6 rouges à lèvres", "8 pinceaux", "Miroir intégré", "Étui voyage"],
      specifications: {
        "Contenu": "24 fards + 6 rouges + 8 pinceaux",
        "Couleurs": "Nudes, Smokey, Colorés",
        "Formule": "Vegan, Cruelty-free",
        "Durée": "12h tenue",
        "Étui": "Voyage inclus"
      },
      rating: { average: 4.5, count: 234 },
      isActive: true,
      tags: ["maquillage", "kit", "professionnel", "voyage"]
    },
    {
      name: "Sérum Anti-Âge Premium",
      description: "Sérum anti-âge avec acide hyaluronique et vitamine C, formule concentrée.",
      price: 199.99, // ~$65 USD
      originalPrice: 249.99,
      images: [
        "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500",
        "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=500"
      ],
      category: "beauty",
      brand: "Skin Luxe",
      stock: 40,
      sku: generateUniqueSKU("SAA", 1),
      weight: 150,
      dimensions: { length: 8, width: 3, height: 15 },
      features: ["Acide hyaluronique", "Vitamine C", "Formule concentrée", "Peau sensible", "Résultats 28 jours"],
      specifications: {
        "Actifs": "Acide hyaluronique + Vitamine C",
        "Concentration": "20%",
        "Volume": "30ml",
        "Utilisation": "Matin et soir",
        "Résultats": "28 jours"
      },
      rating: { average: 4.7, count: 189 },
      isActive: true,
      tags: ["sérum", "anti-âge", "vitamine c", "peau"]
    },
    {
      name: "Parfum Eau de Parfum Luxe",
      description: "Eau de parfum avec notes de rose et jasmin, flacon en cristal.",
      price: 399.99, // ~$129 USD
      originalPrice: 499.99,
      images: [
        "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500",
        "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=500"
      ],
      category: "beauty",
      brand: "Parfum Luxe",
      stock: 15,
      sku: generateUniqueSKU("EDP", 1),
      weight: 300,
      dimensions: { length: 6, width: 6, height: 12 },
      features: ["Notes florales", "Flacon cristal", "Concentration EDP", "Tenue 8h", "Boîte cadeau"],
      specifications: {
        "Notes": "Rose, Jasmin, Musc",
        "Concentration": "Eau de Parfum",
        "Volume": "100ml",
        "Tenue": "8 heures",
        "Flacon": "Cristal gravé"
      },
      rating: { average: 4.8, count: 156 },
      isActive: true,
      tags: ["parfum", "luxe", "rose", "jasmin"]
    }
  ],
  
  sports: [
    {
      name: "Vélo de Route Carbone",
      description: "Vélo de route en carbone, groupe Shimano 105, roues carbone et freins à disque.",
      price: 3299.99, // ~$1065 USD
      originalPrice: 3999.99,
      images: [
        "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=500",
        "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=500"
      ],
      category: "sports",
      brand: "Speed Bike",
      stock: 5,
      sku: generateUniqueSKU("VRC", 1),
      weight: 8500,
      dimensions: { length: 180, width: 40, height: 100 },
      features: ["Cadre carbone", "Shimano 105", "Roues carbone", "Freins disque", "Pédales incluses"],
      specifications: {
        "Cadre": "Carbone T700",
        "Groupe": "Shimano 105",
        "Roues": "Carbone 50mm",
        "Freins": "Disque hydraulique",
        "Poids": "8.5kg"
      },
      rating: { average: 4.9, count: 78 },
      isActive: true,
      tags: ["vélo", "route", "carbone", "sport"]
    },
    {
      name: "Tapis de Course Électrique",
      description: "Tapis de course professionnel avec inclinaison automatique et écran tactile.",
      price: 1899.99, // ~$613 USD
      originalPrice: 2299.99,
      images: [
        "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500",
        "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500"
      ],
      category: "sports",
      brand: "Fitness Pro",
      stock: 8,
      sku: generateUniqueSKU("TCE", 1),
      weight: 120000,
      dimensions: { length: 200, width: 80, height: 140 },
      features: ["Inclinaison 15%", "Vitesse 20km/h", "Écran tactile", "Programmes intégrés", "Bluetooth"],
      specifications: {
        "Vitesse": "0-20 km/h",
        "Inclinaison": "0-15%",
        "Moteur": "3.5 CV",
        "Écran": "7 pouces tactile",
        "Programmes": "20 programmes"
      },
      rating: { average: 4.6, count: 123 },
      isActive: true,
      tags: ["tapis", "course", "fitness", "électrique"]
    },
    {
      name: "Kit Musculation Complet",
      description: "Kit musculation avec haltères, barres et banc inclinable, pour salle de sport.",
      price: 799.99, // ~$258 USD
      originalPrice: 999.99,
      images: [
        "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500",
        "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500"
      ],
      category: "sports",
      brand: "Gym Master",
      stock: 12,
      sku: generateUniqueSKU("KMC", 1),
      weight: 50000,
      dimensions: { length: 150, width: 80, height: 120 },
      features: ["Haltères 2x20kg", "Barre olympique", "Banc inclinable", "Disques 100kg", "Rack inclus"],
      specifications: {
        "Haltères": "2x20kg ajustables",
        "Barre": "Olympique 20kg",
        "Disques": "100kg total",
        "Banc": "Inclinable 0-90°",
        "Rack": "Squat + développé"
      },
      rating: { average: 4.7, count: 89 },
      isActive: true,
      tags: ["musculation", "haltères", "gym", "fitness"]
    }
  ],
  
  books: [
    {
      name: "Livre de Cuisine Gastronomique",
      description: "Livre de cuisine avec 200 recettes de chefs étoilés, photos HD et techniques avancées.",
      price: 89.99, // ~$29 USD
      originalPrice: 119.99,
      images: [
        "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500",
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500"
      ],
      category: "books",
      brand: "Culinary Press",
      stock: 50,
      sku: generateUniqueSKU("LCG", 1),
      weight: 1200,
      dimensions: { length: 25, width: 20, height: 4 },
      features: ["200 recettes", "Photos HD", "Techniques avancées", "Reliure premium", "Index détaillé"],
      specifications: {
        "Pages": "400 pages",
        "Recettes": "200 recettes",
        "Photos": "300 photos HD",
        "Reliure": "Cartonnée",
        "Langue": "Français"
      },
      rating: { average: 4.8, count: 234 },
      isActive: true,
      tags: ["livre", "cuisine", "gastronomie", "recettes"]
    },
    {
      name: "Roman Bestseller International",
      description: "Roman à succès traduit en français, édition limitée avec couverture dorée.",
      price: 39.99, // ~$13 USD
      originalPrice: 49.99,
      images: [
        "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500",
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500"
      ],
      category: "books",
      brand: "Literary Press",
      stock: 100,
      sku: generateUniqueSKU("RBI", 1),
      weight: 400,
      dimensions: { length: 21, width: 14, height: 3 },
      features: ["Édition limitée", "Couverture dorée", "Signé par l'auteur", "Papier premium", "Marque-page"],
      specifications: {
        "Pages": "350 pages",
        "Édition": "Limitée",
        "Couverture": "Dorée",
        "Papier": "Premium 80g",
        "Langue": "Français"
      },
      rating: { average: 4.9, count: 567 },
      isActive: true,
      tags: ["roman", "bestseller", "édition limitée", "littérature"]
    }
  ]
};

async function addProductsByCategory() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    let totalAdded = 0;
    
    // Add products for each category
    for (const [category, products] of Object.entries(productsByCategory)) {
      console.log(`\n📦 Adding ${products.length} products for category: ${category.toUpperCase()}`);
      
      for (const productData of products) {
        const product = new Product(productData);
        await product.save();
        console.log(`  ✅ ${productData.name} - ${productData.price} TND`);
        totalAdded++;
      }
    }

    console.log(`\n🎉 Successfully added ${totalAdded} products across all categories!`);
    console.log('\n📊 Summary by category:');
    
    for (const [category, products] of Object.entries(productsByCategory)) {
      console.log(`  ${category.toUpperCase()}: ${products.length} products`);
    }

    console.log('\n💰 All prices are in Tunisian Dinars (TND)');
    console.log('🔄 Exchange rate used: 1 USD = 3.1 TND');

  } catch (error) {
    console.error('❌ Error adding products:', error);
  } finally {
    await mongoose.disconnect();
    console.log('\n🔌 Disconnected from MongoDB');
  }
}

// Run the function
addProductsByCategory();
