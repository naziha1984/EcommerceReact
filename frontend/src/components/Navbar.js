import React, { useState, useCallback, memo } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingCart, 
  User, 
  Menu, 
  X, 
  Settings,
  Zap,
  Cpu,
  LogOut,
  Crown
} from 'lucide-react';
import logoCyberTech from '../assets/images/logo.png';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import SearchBar from './SearchBar';

const Navbar = memo(() => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const { getTotalItems } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  // Fonction pour gérer la recherche depuis la barre de recherche
  const handleSearch = useCallback((searchQuery) => {
    if (searchQuery.trim()) {
      // Naviguer vers la page produits avec le paramètre de recherche
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      // Si la recherche est vide, naviguer vers la page produits sans paramètre
      navigate('/products');
    }
  }, [navigate]);

  const handleLogout = useCallback(() => {
    logout();
    navigate('/');
    setIsUserMenuOpen(false);
  }, [logout, navigate]);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen(prev => !prev);
  }, []);

  const toggleUserMenu = useCallback(() => {
    setIsUserMenuOpen(prev => !prev);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="bg-white/90 backdrop-blur-xl border-b border-slate-200/50 sticky top-0 z-50 shadow-sm"
    >
      {/* Gradient accent line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-sky-500 to-blue-500"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo High-Tech avec design amélioré */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex items-center"
          >
            <Link to="/" className="flex items-center space-x-3 group relative">
              <motion.div
                whileHover={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-sky-600 rounded-xl blur-md opacity-50 group-hover:opacity-75 transition-opacity"></div>
                <img
                  src={logoCyberTech}
                  alt="Cyber Tech - E-commerce avancé"
                  className="h-12 w-auto object-contain relative z-10"
                />
              </motion.div>
              <div className="flex flex-col">
                <span className="font-orbitron text-xl font-bold bg-gradient-to-r from-slate-900 via-blue-600 to-slate-900 bg-clip-text text-transparent group-hover:from-blue-600 group-hover:via-sky-600 group-hover:to-blue-600 transition-all duration-300 tracking-wider">
                  CYBERTECH
                </span>
                <span className="text-xs text-slate-500 font-medium -mt-1">High-Tech Store</span>
              </div>
            </Link>
          </motion.div>

          {/* Desktop Navigation avec design amélioré */}
          <div className="hidden lg:flex items-center space-x-6">
            <motion.div whileHover={{ y: -2 }}>
              <Link to="/" className="nav-link-cyber group relative px-3 py-2 rounded-lg transition-all duration-300 hover:bg-blue-50">
                <Zap className="h-4 w-4 inline mr-2 group-hover:animate-pulse text-blue-600" />
                <span className="font-medium">Accueil</span>
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-sky-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
              </Link>
            </motion.div>
            <motion.div whileHover={{ y: -2 }}>
              <Link to="/products" className="nav-link-cyber group relative px-3 py-2 rounded-lg transition-all duration-300 hover:bg-blue-50">
                <Cpu className="h-4 w-4 inline mr-2 group-hover:animate-pulse text-blue-600" />
                <span className="font-medium">Produits</span>
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-sky-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
              </Link>
            </motion.div>
            
            {/* Search Bar améliorée */}
            <div className="hidden xl:block mx-4">
              <div className="w-80">
                <SearchBar 
                  onSearch={handleSearch} 
                  initialValue={location.pathname === '/products' ? new URLSearchParams(location.search).get('search') || '' : ''}
                />
              </div>
            </div>
            
            {/* Cart High-Tech avec design amélioré */}
            <motion.div whileHover={{ scale: 1.05 }}>
              <Link to="/cart" className="relative flex items-center space-x-2 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-50 to-sky-50 hover:from-blue-100 hover:to-sky-100 transition-all duration-300 group border border-blue-100">
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.3 }}
                >
                  <ShoppingCart className="h-5 w-5 text-blue-600 group-hover:text-blue-700 transition-colors duration-300" />
                </motion.div>
                <span className="font-semibold text-slate-700">Panier</span>
                {getTotalItems() > 0 && (
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2 bg-gradient-to-br from-blue-500 to-sky-600 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center shadow-lg shadow-blue-500/50"
                  >
                    {getTotalItems()}
                  </motion.span>
                )}
              </Link>
            </motion.div>

            {/* User Menu High-Tech avec design amélioré */}
            {isAuthenticated ? (
              <div className="relative">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={toggleUserMenu}
                  className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-gradient-to-r from-slate-50 to-blue-50 hover:from-blue-50 hover:to-sky-50 transition-all duration-300 group border border-slate-200 hover:border-blue-300"
                >
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="relative"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-sky-500/20 rounded-full blur-md group-hover:blur-lg transition-all"></div>
                    <User className="h-5 w-5 text-blue-600 group-hover:text-blue-700 transition-colors duration-300 relative z-10" />
                  </motion.div>
                  <span className="font-semibold text-slate-700">{user?.name}</span>
                </motion.button>
                
                <AnimatePresence>
                  {isUserMenuOpen && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 mt-2 w-56 glass-cyber-strong border border-primary/30 rounded-xl shadow-2xl py-2 z-50"
                    >
                      <Link 
                        to="/profile" 
                        className="flex items-center space-x-3 px-4 py-3 text-text hover:bg-primary/10 transition-colors duration-300 hover:text-primary"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <Settings className="h-4 w-4" />
                        <span>Profil</span>
                      </Link>
                      {user?.role === 'admin' && (
                        <Link 
                          to="/admin" 
                          className="flex items-center space-x-3 px-4 py-3 text-text hover:bg-primary/10 transition-colors duration-300 hover:text-primary"
                          onClick={() => setIsUserMenuOpen(false)}
                        >
                          <Crown className="h-4 w-4 text-primary" />
                          <span>Administration</span>
                        </Link>
                      )}
                      <button
                        onClick={handleLogout}
                        className="flex items-center space-x-3 w-full text-left px-4 py-3 text-text hover:bg-primary/10 transition-colors duration-300 hover:text-primary"
                      >
                        <LogOut className="h-4 w-4" />
                        <span>Déconnexion</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link to="/login" className="px-4 py-2 rounded-xl font-medium text-slate-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300">
                    Connexion
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link to="/register" className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-sky-600 text-white font-semibold shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-300">
                    S'inscrire
                  </Link>
                </motion.div>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center space-x-4">
            <Link to="/cart" className="relative p-2">
              <ShoppingCart className="h-6 w-6 text-text" />
              {getTotalItems() > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-bg text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-neon-pulse">
                  {getTotalItems()}
                </span>
              )}
            </Link>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={toggleMenu}
              className="p-2 text-text hover:text-primary transition-colors duration-300"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden border-t border-primary/20"
            >
              <div className="px-4 py-6 space-y-4 glass-cyber">
                <Link 
                  to="/" 
                  className="block nav-link-cyber py-2"
                  onClick={toggleMenu}
                >
                  <Zap className="h-4 w-4 inline mr-2" />
                  Accueil
                </Link>
                <Link 
                  to="/products" 
                  className="block nav-link-cyber py-2"
                  onClick={toggleMenu}
                >
                  <Cpu className="h-4 w-4 inline mr-2" />
                  Produits
                </Link>
                
                {/* Mobile Search */}
                <div className="py-2">
                  <SearchBar 
                    onSearch={handleSearch}
                    initialValue={location.pathname === '/products' ? new URLSearchParams(location.search).get('search') || '' : ''}
                  />
                </div>
                
                {isAuthenticated ? (
                  <>
                    <Link 
                      to="/profile" 
                      className="block nav-link-cyber py-2"
                      onClick={toggleMenu}
                    >
                      <User className="h-4 w-4 inline mr-2" />
                      Profil
                    </Link>
                    {user?.role === 'admin' && (
                      <Link 
                        to="/admin" 
                        className="block nav-link-cyber py-2"
                        onClick={toggleMenu}
                      >
                        <Crown className="h-4 w-4 inline mr-2 text-primary" />
                        Administration
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        handleLogout();
                        toggleMenu();
                      }}
                      className="block w-full text-left nav-link-cyber py-2"
                    >
                      <LogOut className="h-4 w-4 inline mr-2" />
                      Déconnexion
                    </button>
                  </>
                ) : (
                  <>
                    <Link 
                      to="/login" 
                      className="block nav-link-cyber py-2"
                      onClick={toggleMenu}
                    >
                      Connexion
                    </Link>
                    <Link 
                      to="/register" 
                      className="block btn-neon text-center py-3"
                      onClick={toggleMenu}
                    >
                      S'inscrire
                    </Link>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
});

Navbar.displayName = 'Navbar';

export default Navbar;