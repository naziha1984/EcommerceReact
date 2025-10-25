import React, { useState, useCallback, memo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingCart, 
  User, 
  Menu, 
  X, 
  Search,
  Heart,
  Settings,
  Zap,
  Cpu,
  Shield,
  LogOut,
  Crown
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import SearchBar from './SearchBar';

const Navbar = memo(() => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const { getTotalItems } = useCart();
  const navigate = useNavigate();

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
      className="bg-bg/70 backdrop-blur-cyber border-b border-primary/20 sticky top-0 z-50 cyber-grid"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo High-Tech */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex items-center"
          >
            <Link to="/" className="flex items-center space-x-3 group">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                <Cpu className="h-8 w-8 text-primary group-hover:text-accent transition-colors duration-300" />
                <motion.div
                  className="absolute inset-0 bg-primary/20 rounded-full blur-md"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
              <div className="flex flex-col">
                <span className="font-orbitron text-2xl font-bold text-text group-hover:text-primary transition-colors duration-300 tracking-wider">
                  CYBER
                </span>
                <span className="font-poppins text-xs text-muted group-hover:text-accent transition-colors duration-300 tracking-widest">
                  TECH
                </span>
              </div>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link to="/" className="nav-link-cyber group">
              <Zap className="h-4 w-4 inline mr-2 group-hover:animate-pulse" />
              Accueil
            </Link>
            <Link to="/products" className="nav-link-cyber group">
              <Cpu className="h-4 w-4 inline mr-2 group-hover:animate-pulse" />
              Produits
            </Link>
            
            {/* Search Bar */}
            <div className="hidden xl:block">
              <SearchBar />
            </div>
            
            {/* Cart High-Tech */}
            <motion.div whileHover={{ scale: 1.05 }}>
              <Link to="/cart" className="relative flex items-center space-x-2 nav-link-cyber group">
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.3 }}
                >
                  <ShoppingCart className="h-5 w-5 group-hover:text-primary transition-colors duration-300" />
                </motion.div>
                <span>Panier</span>
                {getTotalItems() > 0 && (
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2 bg-primary text-bg text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center shadow-neon animate-neon-pulse"
                  >
                    {getTotalItems()}
                  </motion.span>
                )}
              </Link>
            </motion.div>

            {/* User Menu High-Tech */}
            {isAuthenticated ? (
              <div className="relative">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={toggleUserMenu}
                  className="flex items-center space-x-2 nav-link-cyber group"
                >
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="relative"
                  >
                    <User className="h-5 w-5 group-hover:text-primary transition-colors duration-300" />
                    <motion.div
                      className="absolute inset-0 bg-primary/20 rounded-full blur-sm"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                  </motion.div>
                  <span>{user?.name}</span>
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
              <div className="flex items-center space-x-4">
                <Link to="/login" className="nav-link-cyber">
                  Connexion
                </Link>
                <Link to="/register" className="btn-neon">
                  S'inscrire
                </Link>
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
                  <SearchBar />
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