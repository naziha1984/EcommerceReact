import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Save, X, Plus, Trash2, Cpu, Zap, Brain, Shield } from 'lucide-react';
import { toast } from 'react-toastify';

const AdminProductForm = ({ product = null, onSave }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: product?.name || '',
    description: product?.description || '',
    price: product?.price || '',
    originalPrice: product?.originalPrice || '',
    category: product?.category || 'electronics',
    brand: product?.brand || '',
    stock: product?.stock || '',
    sku: product?.sku || '',
    weight: product?.weight || '',
    images: product?.images || [''],
    features: product?.features || [''],
    specifications: product?.specifications || {},
    tags: product?.tags || ['']
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleArrayChange = (field, index, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].map((item, i) => i === index ? value : item)
    }));
  };

  const addArrayItem = (field) => {
    setFormData(prev => ({
      ...prev,
      [field]: [...prev[field], '']
    }));
  };

  const removeArrayItem = (field, index) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Nettoyer les données
      const cleanData = {
        ...formData,
        price: parseFloat(formData.price),
        originalPrice: parseFloat(formData.originalPrice) || parseFloat(formData.price),
        stock: parseInt(formData.stock),
        weight: parseFloat(formData.weight),
        images: formData.images.filter(img => img.trim() !== ''),
        features: formData.features.filter(f => f.trim() !== ''),
        tags: formData.tags.filter(t => t.trim() !== ''),
        isActive: true
      };

      if (product) {
        // Mise à jour
        await onSave(product._id, cleanData);
        toast.success('Produit mis à jour avec succès !');
      } else {
        // Création
        await onSave(null, cleanData);
        toast.success('Produit créé avec succès !');
      }
      
      navigate('/admin/products');
    } catch (error) {
      toast.error('Erreur lors de la sauvegarde du produit');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg cyber-grid">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card-cyber p-8"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                <Cpu className="h-8 w-8 text-primary" />
                <motion.div
                  className="absolute inset-0 bg-primary/20 rounded-full blur-md"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
              <div>
                <h2 className="heading-secondary-cyber">
                  {product ? 'MODIFIER PRODUIT' : 'NOUVEAU PRODUIT'}
                </h2>
                <p className="text-muted font-poppins">
                  {product ? 'Mise à jour des informations' : 'Création d\'un nouveau produit'}
                </p>
              </div>
            </div>
            <button
              onClick={() => navigate('/admin/products')}
              className="btn-ghost-cyber"
            >
              <X className="h-5 w-5 mr-2" />
              FERMER
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Informations de base */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <div>
                <label className="block text-sm font-medium text-text mb-3 font-orbitron">
                  NOM DU PRODUIT *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="input-cyber w-full"
                  placeholder="Entrez le nom du produit"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-3 font-orbitron">
                  MARQUE
                </label>
                <input
                  type="text"
                  name="brand"
                  value={formData.brand}
                  onChange={handleChange}
                  className="input-cyber w-full"
                  placeholder="Entrez la marque"
                />
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <label className="block text-sm font-medium text-text mb-3 font-orbitron">
                DESCRIPTION *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows={4}
                className="input-cyber w-full resize-none"
                placeholder="Décrivez le produit en détail"
              />
            </motion.div>

            {/* Prix et stock */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-4 gap-6"
            >
              <div>
                <label className="block text-sm font-medium text-text mb-3 font-orbitron">
                  PRIX (TND) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  required
                  className="input-cyber w-full"
                  placeholder="0.00"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-3 font-orbitron">
                  PRIX ORIGINAL (TND)
                </label>
                <input
                  type="number"
                  step="0.01"
                  name="originalPrice"
                  value={formData.originalPrice}
                  onChange={handleChange}
                  className="input-cyber w-full"
                  placeholder="0.00"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-3 font-orbitron">
                  STOCK *
                </label>
                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  required
                  className="input-cyber w-full"
                  placeholder="0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-3 font-orbitron">
                  SKU
                </label>
                <input
                  type="text"
                  name="sku"
                  value={formData.sku}
                  onChange={handleChange}
                  className="input-cyber w-full"
                  placeholder="SKU-001"
                />
              </div>
            </motion.div>

            {/* Catégorie et poids */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <div>
                <label className="block text-sm font-medium text-text mb-3 font-orbitron">
                  CATÉGORIE *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  className="input-cyber w-full"
                >
                  <option value="electronics">ÉLECTRONIQUE</option>
                  <option value="clothing">VÊTEMENTS</option>
                  <option value="home">MAISON</option>
                  <option value="beauty">BEAUTÉ</option>
                  <option value="sports">SPORT</option>
                  <option value="books">LIVRES</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-3 font-orbitron">
                  POIDS (G)
                </label>
                <input
                  type="number"
                  name="weight"
                  value={formData.weight}
                  onChange={handleChange}
                  className="input-cyber w-full"
                  placeholder="0"
                />
              </div>
            </motion.div>

            {/* Images */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <label className="block text-sm font-medium text-text mb-3 font-orbitron">
                IMAGES (URLS)
              </label>
              {formData.images.map((image, index) => (
                <motion.div 
                  key={index} 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex gap-3 mb-3"
                >
                  <input
                    type="url"
                    value={image}
                    onChange={(e) => handleArrayChange('images', index, e.target.value)}
                    placeholder="https://example.com/image.jpg"
                    className="input-cyber flex-1"
                  />
                  <motion.button
                    type="button"
                    onClick={() => removeArrayItem('images', index)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-ghost-cyber text-red-400 hover:text-red-300 border-red-400/30 hover:border-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </motion.button>
                </motion.div>
              ))}
              <motion.button
                type="button"
                onClick={() => addArrayItem('images')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-ghost-cyber"
              >
                <Plus className="h-4 w-4 mr-2" />
                AJOUTER IMAGE
              </motion.button>
            </motion.div>

            {/* Boutons d'action */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex gap-4 pt-8 border-t border-primary/20"
            >
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-cyber flex items-center space-x-2 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <Brain className="h-5 w-5" />
                    </motion.div>
                    <span>TRAITEMENT...</span>
                  </>
                ) : (
                  <>
                    <Save className="h-5 w-5" />
                    <span>{product ? 'MISE À JOUR' : 'CRÉER'}</span>
                  </>
                )}
              </motion.button>
              
              <motion.button
                type="button"
                onClick={() => navigate('/admin/products')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-ghost-cyber"
              >
                <X className="h-5 w-5 mr-2" />
                ANNULER
              </motion.button>
            </motion.div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminProductForm;