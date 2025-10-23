const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  addToWishlist,
  removeFromWishlist,
  getWishlist,
  checkWishlist
} = require('../controllers/wishlistController');

// Toutes les routes nécessitent une authentification
router.use(protect);

// Ajouter aux favoris
router.post('/', addToWishlist);

// Retirer des favoris
router.delete('/:productId', removeFromWishlist);

// Obtenir la liste des favoris
router.get('/', getWishlist);

// Vérifier si un produit est dans les favoris
router.get('/check/:productId', checkWishlist);

module.exports = router;
