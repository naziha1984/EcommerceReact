import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { productsAPI } from '../utils/api';
import {
  Smartphone,
  Laptop2,
  Gamepad2,
  Headphones,
  Watch,
  Home as HomeIcon,
  Search,
  Filter,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

const CATEGORY_CARDS = [
  { key: 'smartphones', label: 'Smartphones', icon: Smartphone, description: 'iPhone, Galaxy, Pixel…' },
  { key: 'laptops', label: 'Laptops', icon: Laptop2, description: 'MacBook, XPS, ROG…' },
  { key: 'gaming', label: 'Gaming', icon: Gamepad2, description: 'Consoles & accessoires' },
  { key: 'audio', label: 'Audio', icon: Headphones, description: 'Casques & écouteurs' },
  { key: 'smartwatches', label: 'Wearables', icon: Watch, description: 'Montres connectées' },
  { key: 'all', label: 'Tout voir', icon: HomeIcon, description: 'Tous les produits' },
];

const ProductList = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Initialiser les filtres depuis les paramètres d'URL
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || 'all',
    search: searchParams.get('search') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    sort: searchParams.get('sort') || 'newest',
  });
  const [pagination, setPagination] = useState({
    page: parseInt(searchParams.get('page')) || 1,
    totalPages: 1,
    total: 0,
  });

  // Mettre à jour les paramètres d'URL quand les filtres changent
  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.category && filters.category !== 'all') {
      params.set('category', filters.category);
    }
    if (filters.search) {
      params.set('search', filters.search);
    }
    if (filters.minPrice) {
      params.set('minPrice', filters.minPrice);
    }
    if (filters.maxPrice) {
      params.set('maxPrice', filters.maxPrice);
    }
    if (filters.sort && filters.sort !== 'newest') {
      params.set('sort', filters.sort);
    }
    if (pagination.page > 1) {
      params.set('page', pagination.page.toString());
    }
    setSearchParams(params, { replace: true });
  }, [filters, pagination.page, setSearchParams]);

  // Lire les paramètres d'URL au chargement de la page
  useEffect(() => {
    const urlSearch = searchParams.get('search');
    const urlCategory = searchParams.get('category');
    const urlSort = searchParams.get('sort');
    const urlPage = searchParams.get('page');
    
    // Mettre à jour les filtres seulement si les paramètres d'URL ont changé
    setFilters(prev => ({
      ...prev,
      search: urlSearch !== null ? urlSearch : prev.search,
      category: urlCategory !== null ? urlCategory : prev.category,
      sort: urlSort !== null ? urlSort : prev.sort,
    }));
    
    if (urlPage) {
      setPagination(prev => ({ ...prev, page: parseInt(urlPage) || 1 }));
    }
  }, [searchParams]);

  useEffect(() => {
    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters, pagination.page]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);

      const query = {
        page: String(pagination.page),
        limit: '12',
        sort: filters.sort,
      };

      if (filters.category && filters.category !== 'all') {
        query.category = filters.category;
      }
      if (filters.search) {
        query.search = filters.search;
      }
      if (filters.minPrice) {
        query.minPrice = filters.minPrice;
      }
      if (filters.maxPrice) {
        query.maxPrice = filters.maxPrice;
      }

      const params = new URLSearchParams(query);
      const res = await productsAPI.getProducts(params);

      setProducts(res.data.data);
      setPagination((prev) => ({
        ...prev,
        totalPages: res.data.pages,
        total: res.data.total,
      }));
    } catch (err) {
      console.error('Error fetching products:', err);
      setError('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handlePageChange = (newPage) => {
    setPagination((prev) => ({ ...prev, page: newPage }));
    window.scrollTo(0, 0);
  };

  if (loading) {
    return <LoadingSpinner size="large" text="Loading products..." />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={fetchProducts} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50">
      {/* Decorative background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-sky-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* En-tête Premium avec design moderne */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          {/* Carte d'en-tête avec effet glassmorphism */}
          <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-8 md:p-10 border border-white/50 shadow-xl shadow-slate-200/50 overflow-hidden">
            {/* Gradient background overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-transparent to-sky-50/30 pointer-events-none"></div>
            
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-200/20 to-sky-200/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-blue-100/20 to-sky-100/20 rounded-full blur-2xl"></div>
            
            <div className="relative z-10">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="space-y-4 flex-1">
                  {/* Titre avec icône animée */}
                  <div className="flex items-start gap-4">
                    <motion.div 
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ duration: 0.6, type: "spring" }}
                      className="p-3 bg-gradient-to-br from-blue-500 to-sky-600 rounded-2xl shadow-lg shadow-blue-500/30"
                    >
                      <Sparkles className="h-7 w-7 text-white" />
                    </motion.div>
                    <div className="flex-1">
                      <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-slate-900 via-blue-700 to-slate-900 bg-clip-text text-transparent tracking-tight mb-2">
                        Produits
                      </h1>
                      <div className="flex items-center gap-3 flex-wrap">
                        <motion.span 
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.2 }}
                          className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-bold bg-gradient-to-r from-blue-500 to-sky-600 text-white shadow-md shadow-blue-500/30"
                        >
                          {pagination.total} produits disponibles
                        </motion.span>
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.3 }}
                          className="flex items-center gap-2 text-sm text-slate-500"
                        >
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                          <span>En stock</span>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Description améliorée */}
                  <motion.p 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-slate-600 max-w-2xl text-lg leading-relaxed"
                  >
                    Découvrez notre sélection de produits high-tech et utilisez les filtres pour trouver rapidement ce que vous cherchez.
                  </motion.p>
                </div>
                
                {/* Breadcrumb amélioré */}
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex items-center gap-2 text-sm bg-white/60 backdrop-blur-sm px-4 py-2 rounded-xl border border-slate-200/50 shadow-sm"
                >
                  <Link to="/" className="font-medium text-slate-700 hover:text-blue-600 transition-colors">
                    Accueil
                  </Link>
                  <span className="text-slate-400">/</span>
                  <span className="text-blue-600 font-semibold">Produits</span>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Modern Category cards with gradients */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative bg-white/80 backdrop-blur-xl border border-white/50 rounded-3xl shadow-xl shadow-slate-200/50 px-6 sm:px-8 py-6 overflow-hidden"
        >
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-transparent to-sky-50/30 pointer-events-none"></div>
          
          <div className="relative">
            <div className="flex items-center gap-2 mb-6">
              <div className="p-1.5 bg-gradient-to-br from-blue-500 to-sky-600 rounded-lg">
                <Filter className="h-4 w-4 text-white" />
              </div>
              <h2 className="text-lg font-bold text-slate-900 tracking-tight">
                Catégories
              </h2>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
              {CATEGORY_CARDS.map((cat, index) => {
                const Icon = cat.icon;
                const isActive =
                  filters.category === cat.key ||
                  (cat.key === 'all' && filters.category === 'all');

                return (
                  <motion.button
                    key={cat.key}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() => handleFilterChange('category', cat.key)}
                    className={`
                      flex-1 min-w-[160px] sm:min-w-[200px] flex items-center gap-4 rounded-2xl px-4 py-4 text-left transition-all duration-300
                      ${isActive 
                        ? 'bg-gradient-to-br from-blue-500 to-sky-600 text-white shadow-lg shadow-blue-500/30 border-2 border-blue-400' 
                        : 'bg-white/80 backdrop-blur-sm border border-slate-200/80 hover:border-blue-300 hover:shadow-md hover:bg-white text-slate-700'
                      }
                    `}
                  >
                    <div className={`
                      flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300
                      ${isActive 
                        ? 'bg-white/20 backdrop-blur-sm border border-white/30' 
                        : 'bg-gradient-to-br from-blue-50 to-sky-50 border border-blue-100'
                      }
                    `}>
                      <Icon className={`h-6 w-6 ${isActive ? 'text-white' : 'text-blue-600'}`} />
                    </div>
                    <span className="flex flex-col flex-1 min-w-0">
                      <span className={`text-sm font-bold ${isActive ? 'text-white' : 'text-slate-900'}`}>
                        {cat.label}
                      </span>
                      <span className={`text-xs ${isActive ? 'text-white/80' : 'text-slate-500'} truncate`}>
                        {cat.description}
                      </span>
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </motion.section>

        {/* Content: filters + products */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Modern Filters Sidebar */}
          <motion.aside 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:w-1/3 xl:w-1/4"
          >
            <div className="sticky top-24 bg-white/80 backdrop-blur-xl rounded-3xl p-6 space-y-6 border border-white/50 shadow-xl shadow-slate-200/50">
              {/* Gradient accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-sky-500 to-blue-500 rounded-t-3xl"></div>
              
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-gradient-to-br from-blue-500 to-sky-600 rounded-lg">
                    <Filter className="h-4 w-4 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                    Filtres
                  </h3>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={() => {
                    setFilters({
                      category: 'all',
                      search: '',
                      minPrice: '',
                      maxPrice: '',
                      sort: 'newest',
                    });
                    setPagination((prev) => ({ ...prev, page: 1 }));
                  }}
                  className="text-xs font-semibold text-blue-600 hover:text-blue-700 px-3 py-1.5 rounded-lg hover:bg-blue-50 transition-colors flex items-center gap-1"
                >
                  <X className="h-3 w-3" />
                  Réinitialiser
                </motion.button>
              </div>

              {/* Search with icon */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Recherche
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={filters.search}
                    onChange={(e) => handleFilterChange('search', e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-white/50 backdrop-blur-sm text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all shadow-sm hover:shadow-md"
                    placeholder="Rechercher un produit..."
                  />
                </div>
              </div>

              {/* Category select */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Catégorie
                </label>
                <select
                  value={filters.category}
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white/50 backdrop-blur-sm text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all shadow-sm hover:shadow-md appearance-none bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIiIGhlaWdodD0iOCIgdmlld0JveD0iMCAwIDEyIDgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxwYXRoIGQ9Ik0xIDFMNiA2TDExIDEiIHN0cm9rZT0iIzY3NzI4MCIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPC9zdmc+')] bg-no-repeat bg-right-3 bg-[length:12px_8px]"
                >
                  <option value="all">Toutes les catégories</option>
                  <option value="smartphones">Smartphones</option>
                  <option value="laptops">Laptops</option>
                  <option value="audio">Audio</option>
                  <option value="tablets">Tablets</option>
                  <option value="smartwatches">Smartwatches</option>
                  <option value="gaming">Gaming</option>
                </select>
              </div>

              {/* Price range */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Prix
                </label>
                <div className="flex gap-3">
                  <input
                    type="number"
                    value={filters.minPrice}
                    onChange={(e) =>
                      handleFilterChange('minPrice', e.target.value)
                    }
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white/50 backdrop-blur-sm text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all shadow-sm hover:shadow-md"
                    placeholder="Min (€)"
                  />
                  <input
                    type="number"
                    value={filters.maxPrice}
                    onChange={(e) =>
                      handleFilterChange('maxPrice', e.target.value)
                    }
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white/50 backdrop-blur-sm text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all shadow-sm hover:shadow-md"
                    placeholder="Max (€)"
                  />
                </div>
              </div>

              {/* Sort */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Trier par
                </label>
                <select
                  value={filters.sort}
                  onChange={(e) => handleFilterChange('sort', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white/50 backdrop-blur-sm text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all shadow-sm hover:shadow-md appearance-none bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIiIGhlaWdodD0iOCIgdmlld0JveD0iMCAwIDEyIDgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxwYXRoIGQ9Ik0xIDFMNiA2TDExIDEiIHN0cm9rZT0iIzY3NzI4MCIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPC9zdmc+')] bg-no-repeat bg-right-3 bg-[length:12px_8px]"
                >
                  <option value="newest">Nouveaux d'abord</option>
                  <option value="price-low">Prix : croissant</option>
                  <option value="price-high">Prix : décroissant</option>
                  <option value="name">Nom : A → Z</option>
                  <option value="rating">Meilleures notes</option>
                </select>
              </div>
            </div>
          </motion.aside>

          {/* Modern Products Grid */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:w-2/3 xl:w-3/4"
          >
            <AnimatePresence mode="wait">
              {products.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white/80 backdrop-blur-xl border border-white/50 rounded-3xl py-20 text-center shadow-xl shadow-slate-200/50"
                >
                  <div className="max-w-md mx-auto space-y-4">
                    <div className="inline-flex p-4 bg-gradient-to-br from-blue-100 to-sky-100 rounded-2xl">
                      <Search className="h-8 w-8 text-blue-600" />
                    </div>
                    <p className="text-slate-700 text-xl font-bold">
                      Aucun produit trouvé
                    </p>
                    <p className="text-slate-500 text-sm">
                      Ajustez vos filtres ou réinitialisez-les pour voir tous les
                      produits disponibles.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {products.map((product, index) => (
                      <motion.div
                        key={product._id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.05 }}
                      >
                        <ProductCard product={product} />
                      </motion.div>
                    ))}
                  </div>

                  {/* Modern Pagination */}
                  {pagination.totalPages > 1 && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className="flex justify-center mt-12"
                    >
                      <nav className="flex items-center gap-2 bg-white/80 backdrop-blur-xl border border-white/50 rounded-2xl px-4 py-2 shadow-lg shadow-slate-200/50">
                        <motion.button
                          whileHover={{ scale: 1.05, x: -2 }}
                          whileTap={{ scale: 0.95 }}
                          type="button"
                          onClick={() => handlePageChange(pagination.page - 1)}
                          disabled={pagination.page === 1}
                          className="p-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-600 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-slate-100 disabled:hover:text-slate-700 transition-all"
                        >
                          <ChevronLeft className="h-5 w-5" />
                        </motion.button>

                        <div className="flex items-center gap-1">
                          {[...Array(pagination.totalPages)].map((_, index) => {
                            const page = index + 1;
                            const isActive = pagination.page === page;
                            
                            // Show first page, last page, current page, and pages around current
                            const showPage = 
                              page === 1 || 
                              page === pagination.totalPages || 
                              (page >= pagination.page - 1 && page <= pagination.page + 1);
                            
                            if (!showPage) {
                              // Show ellipsis
                              if (page === pagination.page - 2 || page === pagination.page + 2) {
                                return (
                                  <span key={page} className="px-2 text-slate-400">
                                    ...
                                  </span>
                                );
                              }
                              return null;
                            }

                            return (
                              <motion.button
                                key={page}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                type="button"
                                onClick={() => handlePageChange(page)}
                                className={`
                                  min-w-[40px] px-3 py-2 rounded-lg text-sm font-semibold transition-all
                                  ${isActive
                                    ? 'bg-gradient-to-br from-blue-500 to-sky-600 text-white shadow-lg shadow-blue-500/30'
                                    : 'bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-600'
                                  }
                                `}
                              >
                                {page}
                              </motion.button>
                            );
                          })}
                        </div>

                        <motion.button
                          whileHover={{ scale: 1.05, x: 2 }}
                          whileTap={{ scale: 0.95 }}
                          type="button"
                          onClick={() => handlePageChange(pagination.page + 1)}
                          disabled={pagination.page === pagination.totalPages}
                          className="p-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-600 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-slate-100 disabled:hover:text-slate-700 transition-all"
                        >
                          <ChevronRight className="h-5 w-5" />
                        </motion.button>
                      </nav>
                    </motion.div>
                  )}
                </>
              )}
            </AnimatePresence>
          </motion.section>
        </div>
      </div>
    </div>
  );
};

export default ProductList;