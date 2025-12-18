import React, { useState, useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Eye, Cpu, Zap, Brain, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { productsAPI } from '../utils/api';
import AdminProductForm from '../components/AdminProductForm';
import LoadingSpinner from '../components/LoadingSpinner';

const AdminProducts = () => {
  const { user } = useAuth();
  const location = useLocation();
  const { id } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState(null);
  
  // Vérifier si on est en mode création/modification
  const isNewProduct = location.pathname === '/admin/products/new';
  const isEditProduct = location.pathname.includes('/edit');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await productsAPI.getProducts();
        setProducts(res.data.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Charger le produit à éditer si on est en mode édition
  useEffect(() => {
    if (isEditProduct && id) {
      const fetchProduct = async () => {
        try {
          setLoading(true);
          const res = await productsAPI.getProduct(id);
          setEditingProduct(res.data.data);
        } catch (error) {
          console.error('Error fetching product:', error);
        } finally {
          setLoading(false);
        }
      };
      fetchProduct();
    }
  }, [isEditProduct, id]);

  const handleDelete = async (productId) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      try {
        await productsAPI.deleteProduct(productId);
        setProducts(products.filter(p => p._id !== productId));
      } catch (error) {
        console.error('Error deleting product:', error);
      }
    }
  };

  const handleSaveProduct = async (productId, productData) => {
    try {
      if (productId) {
        // Mise à jour
        await productsAPI.updateProduct(productId, productData);
      } else {
        // Création
        await productsAPI.createProduct(productData);
      }
      // Recharger la liste des produits
      const res = await productsAPI.getProducts();
      setProducts(res.data.data);
    } catch (error) {
      console.error('Error saving product:', error);
      throw error;
    }
  };

  if (user?.role !== 'admin') {
    return (
      <div className="min-h-screen bg-bg cyber-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center card-cyber p-8"
          >
            <Shield className="h-16 w-16 text-primary mx-auto mb-4" />
            <h1 className="heading-secondary-cyber mb-4">Accès Refusé</h1>
            <p className="text-muted">Vous devez avoir les privilèges d'administrateur pour accéder à cette page.</p>
          </motion.div>
        </div>
      </div>
    );
  }

  if (loading && !isEditProduct) {
    return <LoadingSpinner size="large" text="Chargement des produits..." variant="cyber" />;
  }

  // Afficher le formulaire si on est en mode création ou édition
  if (isNewProduct) {
    return <AdminProductForm onSave={handleSaveProduct} />;
  }

  if (isEditProduct) {
    if (loading) {
      return <LoadingSpinner size="large" text="Chargement du produit..." variant="cyber" />;
    }
    return <AdminProductForm product={editingProduct} onSave={handleSaveProduct} />;
  }

  return (
    <div className="min-h-screen bg-bg cyber-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center mb-8"
        >
          <div>
            <h1 className="heading-secondary-cyber mb-2">GESTION TECH</h1>
            <p className="text-muted">Interface d'administration des produits</p>
          </div>
          <Link to="/admin/products/new" className="btn-neon group">
            <Plus className="mr-2 h-5 w-5 group-hover:animate-pulse" />
            <span>NOUVEAU PRODUIT</span>
          </Link>
        </motion.div>

        {/* Products Table */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card-cyber overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-primary/20">
              <thead className="bg-card/50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-text uppercase tracking-wider font-orbitron">
                    PRODUIT
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-text uppercase tracking-wider font-orbitron">
                    CATÉGORIE
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-text uppercase tracking-wider font-orbitron">
                    PRIX
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-text uppercase tracking-wider font-orbitron">
                    STOCK
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-text uppercase tracking-wider font-orbitron">
                    STATUT
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-text uppercase tracking-wider font-orbitron">
                    ACTIONS
                  </th>
                </tr>
              </thead>
              <tbody className="bg-card/30 divide-y divide-primary/10">
                {products.map((product, index) => (
                  <motion.tr 
                    key={product._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="hover:bg-primary/5 transition-colors duration-300"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-12 w-12">
                          <img
                            className="h-12 w-12 rounded-lg object-cover border border-primary/20"
                            src={product.images[0]}
                            alt={product.name}
                          />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-text font-poppins">
                            {product.name}
                          </div>
                          <div className="text-sm text-muted">
                            {product.brand}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="badge-cyber">
                        {product.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-primary font-semibold">
                      {product.price} DT
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-text">
                      {product.stock}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        product.isActive 
                          ? 'bg-green-400/20 text-green-400 border border-green-400/30' 
                          : 'bg-red-400/20 text-red-400 border border-red-400/30'
                      }`}>
                        {product.isActive ? 'ACTIF' : 'INACTIF'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-3">
                        <Link
                          to={`/admin/products/${product._id}/edit`}
                          className="text-primary hover:text-accent transition-colors duration-300 flex items-center space-x-1 group"
                        >
                          <Edit className="h-4 w-4 group-hover:animate-pulse" />
                          <span>MODIFIER</span>
                        </Link>
                        <button
                          onClick={() => handleDelete(product._id)}
                          className="text-red-400 hover:text-red-300 transition-colors duration-300 flex items-center space-x-1 group"
                        >
                          <Trash2 className="h-4 w-4 group-hover:animate-pulse" />
                          <span>SUPPRIMER</span>
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8"
        >
          <div className="card-cyber p-6 text-center">
            <Cpu className="h-8 w-8 text-primary mx-auto mb-3" />
            <h3 className="text-2xl font-bold text-text mb-1">{products.length}</h3>
            <p className="text-muted font-poppins">Produits Total</p>
          </div>
          <div className="card-cyber p-6 text-center">
            <Zap className="h-8 w-8 text-accent mx-auto mb-3" />
            <h3 className="text-2xl font-bold text-text mb-1">
              {products.filter(p => p.isActive).length}
            </h3>
            <p className="text-muted font-poppins">Produits Actifs</p>
          </div>
          <div className="card-cyber p-6 text-center">
            <Brain className="h-8 w-8 text-primary mx-auto mb-3" />
            <h3 className="text-2xl font-bold text-text mb-1">
              {products.reduce((sum, p) => sum + p.stock, 0)}
            </h3>
            <p className="text-muted font-poppins">Stock Total</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminProducts;