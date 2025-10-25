import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ShoppingCart, 
  Heart, 
  Star, 
  Crown,
  Zap,
  Eye,
  Cpu
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const ProductCard = memo(({ product }) => {
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleAddToCart = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    
    if (!isAuthenticated) {
      toast.error('Veuillez vous connecter pour ajouter des articles au panier');
      navigate('/login');
      return;
    }

    addToCart(product);
    toast.success('Produit ajouté au panier !');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="card-hover-cyber group relative overflow-hidden"
    >
      <Link to={`/product/${product._id}`} className="block">
        {/* Product Image Container */}
        <div className="relative aspect-square overflow-hidden">
          <motion.img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.5 }}
          />
          
          {/* Tech Badge */}
          {product.isExclusive && (
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute top-4 left-4"
            >
              <div className="badge-cyber flex items-center space-x-1">
                <Cpu className="h-3 w-3" />
                <span>TECH</span>
              </div>
            </motion.div>
          )}
          
          {/* Quick Actions Overlay */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            className="absolute inset-0 bg-bg/90 backdrop-blur-cyber flex items-center justify-center space-x-4"
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                handleAddToCart(e);
              }}
              className="bg-primary hover:bg-accent text-bg p-3 rounded-full shadow-neon transition-colors duration-300"
            >
              <ShoppingCart className="h-5 w-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="bg-accent/20 hover:bg-accent/30 text-accent p-3 rounded-full backdrop-blur-sm transition-colors duration-300 border border-accent/30"
            >
              <Heart className="h-5 w-5" />
            </motion.button>
          </motion.div>
        </div>

        {/* Product Info */}
        <div className="p-6">
          <h3 className="font-poppins text-lg font-semibold text-text mb-2 line-clamp-2 group-hover:text-primary transition-colors duration-300">
            {product.name}
          </h3>
          
          <p className="text-muted text-sm mb-4 line-clamp-2">
            {product.description}
          </p>
          
          {/* Rating */}
          {product.rating && product.rating.count > 0 && (
            <div className="flex items-center mb-4">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.floor(product.rating.average)
                        ? 'text-primary fill-current'
                        : 'text-muted'
                    }`}
                  />
                ))}
                <span className="ml-2 text-muted text-sm">
                  ({product.rating.count})
                </span>
              </div>
            </div>
          )}

          {/* Price and Add to Cart */}
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-primary animate-neon-pulse">
                ${product.price}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-sm text-muted line-through">
                  ${product.originalPrice}
                </span>
              )}
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                handleAddToCart(e);
              }}
              className="btn-neon text-sm px-4 py-2 flex items-center space-x-2"
            >
              <Zap className="h-4 w-4" />
              <span>ACTIVER</span>
            </motion.button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;