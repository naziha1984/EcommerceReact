import React, { useEffect, useState } from 'react';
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
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    category: 'all',
    search: '',
    minPrice: '',
    maxPrice: '',
    sort: 'newest',
  });
  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
    total: 0,
  });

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
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              Produits
              <span className="ml-2 text-sm font-medium text-slate-500">
                ({pagination.total})
              </span>
            </h1>
            <p className="mt-2 text-slate-600 max-w-2xl">
              Découvrez notre sélection de produits high-tech et utilisez les filtres pour trouver rapidement ce que vous cherchez.
            </p>
          </div>
          <div className="text-sm text-slate-500">
            <span className="font-medium text-slate-700">Accueil</span> / Produits
          </div>
        </div>

        {/* Category cards */}
        <section className="bg-white/90 border border-slate-200 rounded-2xl shadow-sm px-4 sm:px-6 py-4">
          <h2 className="text-sm font-semibold text-slate-700 mb-3 uppercase tracking-wide">
            Catégories
          </h2>
          <div className="flex gap-4 overflow-x-auto pb-1">
            {CATEGORY_CARDS.map((cat) => {
              const Icon = cat.icon;
              const isActive =
                filters.category === cat.key ||
                (cat.key === 'all' && filters.category === 'all');

              const baseClasses =
                'flex-1 min-w-[150px] sm:min-w-[180px] flex items-center gap-3 rounded-xl border px-3 py-3 text-left transition-all duration-200';
              const stateClasses = isActive
                ? ' bg-sky-50 border-sky-300 shadow-sm'
                : ' bg-slate-50 border-slate-200 hover:bg-slate-100';

              const iconClasses = [
                'flex h-10 w-10 items-center justify-center rounded-lg border text-sky-500',
                isActive ? 'bg-white border-sky-300' : 'bg-white border-slate-200',
              ].join(' ');

              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => handleFilterChange('category', cat.key)}
                  className={`${baseClasses}${stateClasses}`}
                >
                  <span className={iconClasses}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-sm font-semibold text-slate-900">
                      {cat.label}
                    </span>
                    <span className="text-xs text-slate-500">
                      {cat.description}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Content: filters + products */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:w-1/3 xl:w-1/4">
            <div className="bg-white rounded-2xl p-6 space-y-5 border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-slate-900 tracking-tight">
                  Filtres
                </h3>
                <button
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
                  className="text-xs font-medium text-sky-600 hover:text-sky-700"
                >
                  Réinitialiser
                </button>
              </div>

              {/* Search */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">
                  Recherche
                </label>
                <input
                  type="text"
                  value={filters.search}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-200 focus:border-sky-400"
                  placeholder="Rechercher un produit..."
                />
              </div>

              {/* Category select */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">
                  Catégorie
                </label>
                <select
                  value={filters.category}
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-200 focus:border-sky-400"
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
                <label className="block text-sm font-medium text-slate-700">
                  Prix
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={filters.minPrice}
                    onChange={(e) =>
                      handleFilterChange('minPrice', e.target.value)
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-200 focus:border-sky-400"
                    placeholder="Min (€)"
                  />
                  <input
                    type="number"
                    value={filters.maxPrice}
                    onChange={(e) =>
                      handleFilterChange('maxPrice', e.target.value)
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-200 focus:border-sky-400"
                    placeholder="Max (€)"
                  />
                </div>
              </div>

              {/* Sort */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">
                  Trier par
                </label>
                <select
                  value={filters.sort}
                  onChange={(e) => handleFilterChange('sort', e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-200 focus:border-sky-400"
                >
                  <option value="newest">Nouveaux d'abord</option>
                  <option value="price-low">Prix : croissant</option>
                  <option value="price-high">Prix : décroissant</option>
                  <option value="name">Nom : A → Z</option>
                  <option value="rating">Meilleures notes</option>
                </select>
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <section className="lg:w-2/3 xl:w-3/4">
            {products.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-2xl py-16 text-center shadow-sm">
                <p className="text-slate-600 text-lg font-medium">
                  Aucun produit trouvé
                </p>
                <p className="text-slate-500 text-sm mt-2">
                  Ajustez vos filtres ou réinitialisez-les pour voir tous les
                  produits disponibles.
                </p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>

                {/* Pagination */}
                {pagination.totalPages > 1 && (
                  <div className="flex justify-center mt-8">
                    <nav className="flex space-x-2">
                      <button
                        type="button"
                        onClick={() =>
                          handlePageChange(pagination.page - 1)
                        }
                        disabled={pagination.page === 1}
                        className="px-3 py-2 rounded-md bg-slate-200 text-slate-700 hover:bg-slate-300 disabled:opacity-40 disabled:cursor-not-allowed text-sm"
                      >
                        Précédent
                      </button>

                      {[...Array(pagination.totalPages)].map((_, index) => (
                        <button
                          key={index + 1}
                          type="button"
                          onClick={() => handlePageChange(index + 1)}
                          className={`px-3 py-2 rounded-md text-sm ${
                            pagination.page === index + 1
                              ? 'bg-sky-500 text-white'
                              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                          }`}
                        >
                          {index + 1}
                        </button>
                      ))}

                      <button
                        type="button"
                        onClick={() =>
                          handlePageChange(pagination.page + 1)
                        }
                        disabled={pagination.page === pagination.totalPages}
                        className="px-3 py-2 rounded-md bg-slate-200 text-slate-700 hover:bg-slate-300 disabled:opacity-40 disabled:cursor-not-allowed text-sm"
                      >
                        Suivant
                      </button>
                    </nav>
                  </div>
                )}
              </>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default ProductList;