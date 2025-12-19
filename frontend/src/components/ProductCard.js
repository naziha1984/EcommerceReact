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

// Images de fallback par catégorie (hébergées en ligne ou à remplacer par vos propres assets)
const CATEGORY_PLACEHOLDERS = {
  smartphones: 'https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg?auto=compress&cs=tinysrgb&w=800',
  laptops: 'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800',
  audio: 'https://images.pexels.com/photos/374870/pexels-photo-374870.jpeg?auto=compress&cs=tinysrgb&w=800',
  tablets: 'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=800',
  smartwatches: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=800',
  gaming: 'https://images.pexels.com/photos/907230/pexels-photo-907230.jpeg?auto=compress&cs=tinysrgb&w=800',
};

const DEFAULT_PLACEHOLDER =
  'https://images.pexels.com/photos/325153/pexels-photo-325153.jpeg?auto=compress&cs=tinysrgb&w=800';

const ProductCard = memo(({ product }) => {
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const primaryImage =
    Array.isArray(product.images) && product.images.length > 0
      ? product.images[0]
      : null;

  // On résout l'URL finale de l'image produit :
  // - URL absolue (http/https) ou data URI → utilisée telle quelle
  // - Chemin relatif ou vide → fallback par catégorie, puis fallback global
  const resolvedImage = (() => {
    if (typeof primaryImage === 'string') {
      if (primaryImage.startsWith('http') || primaryImage.startsWith('data:')) {
        return primaryImage;
      }
    }
    return CATEGORY_PLACEHOLDERS[product.category] || DEFAULT_PLACEHOLDER;
  })();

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

    addToCart({
      id: product._id || product.id,
      name: product.name,
      price: product.price,
      image: resolvedImage,
    });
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
        {/* Product Image */}
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-slate-100">
          <motion.img
            src={resolvedImage}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.5 }}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = DEFAULT_PLACEHOLDER;
            }}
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
            className="absolute inset-0 bg-white/70 backdrop-blur-sm flex items-center justify-center space-x-4"
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                handleAddToCart(e);
              }}
              className="bg-primary hover:bg-primary-dark text-white p-3 rounded-full shadow-neon transition-colors duration-300"
            >
              <ShoppingCart className="h-5 w-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="bg-indigo-50 hover:bg-indigo-100 text-primary p-3 rounded-full transition-colors duration-200 border border-indigo-100"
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
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-primary">
                {new Intl.NumberFormat('fr-TN', {
                  style: 'currency',
                  currency: 'TND',
                  minimumFractionDigits: 0,
                }).format(product.price)}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-sm text-muted line-through">
                  {new Intl.NumberFormat('fr-TN', {
                    style: 'currency',
                    currency: 'TND',
                    minimumFractionDigits: 0,
                  }).format(product.originalPrice)}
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