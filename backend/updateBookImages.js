const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config({ path: './config.env' });

async function updateBookImages() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Update Livre de Cuisine Gastronomique
    const cuisineBook = await Product.findOne({ name: "Livre de Cuisine Gastronomique" });
    if (cuisineBook) {
      cuisineBook.images = [
        "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500",
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500"
      ];
      await cuisineBook.save();
      console.log('✅ Updated Livre de Cuisine Gastronomique images');
    }

    // Update Roman Bestseller International
    const romanBook = await Product.findOne({ name: "Roman Bestseller International" });
    if (romanBook) {
      romanBook.images = [
        "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500",
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500"
      ];
      await romanBook.save();
      console.log('✅ Updated Roman Bestseller International images');
    }

    console.log('\n🎉 Book images updated successfully!');
    console.log('📚 New images:');
    console.log('  - Livre de Cuisine: Book with pages open');
    console.log('  - Roman Bestseller: Stack of books');

  } catch (error) {
    console.error('❌ Error updating book images:', error);
  } finally {
    await mongoose.disconnect();
    console.log('\n🔌 Disconnected from MongoDB');
  }
}

// Run the function
updateBookImages();
