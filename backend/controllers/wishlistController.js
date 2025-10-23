const Wishlist = require('../models/Wishlist');
const Product = require('../models/Product');

// Ajouter un produit aux favoris
exports.addToWishlist = async (req, res) => {
  try {
    const { productId } = req.body;
    const userId = req.user.id;

    // Vérifier si le produit existe
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Produit non trouvé'
      });
    }

    // Vérifier si déjà dans les favoris
    const existingWishlist = await Wishlist.findOne({ user: userId, product: productId });
    if (existingWishlist) {
      return res.status(400).json({
        success: false,
        message: 'Produit déjà dans vos favoris'
      });
    }

    // Ajouter aux favoris
    const wishlist = await Wishlist.create({
      user: userId,
      product: productId
    });

    res.status(201).json({
      success: true,
      message: 'Produit ajouté aux favoris',
      wishlist
    });

  } catch (error) {
    console.error('Error adding to wishlist:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur',
      error: error.message
    });
  }
};

// Retirer un produit des favoris
exports.removeFromWishlist = async (req, res) => {
  try {
    const { productId } = req.params;
    const userId = req.user.id;

    const wishlist = await Wishlist.findOneAndDelete({ 
      user: userId, 
      product: productId 
    });

    if (!wishlist) {
      return res.status(404).json({
        success: false,
        message: 'Produit non trouvé dans vos favoris'
      });
    }

    res.json({
      success: true,
      message: 'Produit retiré des favoris'
    });

  } catch (error) {
    console.error('Error removing from wishlist:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur',
      error: error.message
    });
  }
};

// Obtenir la liste des favoris
exports.getWishlist = async (req, res) => {
  try {
    const userId = req.user.id;

    const wishlist = await Wishlist.find({ user: userId })
      .populate('product', 'name price images category brand rating')
      .sort({ addedAt: -1 });

    res.json({
      success: true,
      wishlist,
      count: wishlist.length
    });

  } catch (error) {
    console.error('Error getting wishlist:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur',
      error: error.message
    });
  }
};

// Vérifier si un produit est dans les favoris
exports.checkWishlist = async (req, res) => {
  try {
    const { productId } = req.params;
    const userId = req.user.id;

    const wishlist = await Wishlist.findOne({ 
      user: userId, 
      product: productId 
    });

    res.json({
      success: true,
      inWishlist: !!wishlist
    });

  } catch (error) {
    console.error('Error checking wishlist:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur',
      error: error.message
    });
  }
};
