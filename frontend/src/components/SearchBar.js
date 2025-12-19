import React, { useState, useCallback, useEffect, memo } from 'react';
import { motion } from 'framer-motion';
import { Search, X, Zap, Cpu } from 'lucide-react';

const SearchBar = memo(({ onSearch, placeholder = "Rechercher des produits...", className = "", initialValue = "" }) => {
  const [query, setQuery] = useState(initialValue);
  const [isFocused, setIsFocused] = useState(false);

  // Mettre à jour la query si initialValue change (pour synchroniser avec l'URL)
  useEffect(() => {
    if (initialValue !== undefined) {
      setQuery(initialValue);
    }
  }, [initialValue]);

  const handleSearch = useCallback((e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(query);
    }
  }, [query, onSearch]);

  // Recherche en temps réel (optionnel - décommenter si vous voulez la recherche instantanée)
  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     if (onSearch && query.length > 0) {
  //       onSearch(query);
  //     }
  //   }, 500);
  //   return () => clearTimeout(timer);
  // }, [query, onSearch]);

  const handleClear = useCallback(() => {
    setQuery('');
    if (onSearch) {
      onSearch('');
    }
  }, [onSearch]);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={`relative ${className}`}
    >
      <form onSubmit={handleSearch} className="relative">
        <motion.div
          animate={isFocused ? { scale: 1.02 } : { scale: 1 }}
          transition={{ duration: 0.2 }}
          className="relative"
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholder}
            className="input-cyber w-full pl-12 pr-12 py-3 focus:shadow-neon transition-all duration-300"
          />
          
          {/* Search Icon */}
          <motion.div
            animate={isFocused ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute left-4 top-1/2 transform -translate-y-1/2"
          >
            <Search className="h-5 w-5 text-primary" />
          </motion.div>
          
          {/* Clear Button */}
          {query && (
            <motion.button
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleClear}
              type="button"
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-muted hover:text-primary transition-colors duration-300"
            >
              <X className="h-4 w-4" />
            </motion.button>
          )}
          
          {/* Tech Indicator */}
          <motion.div
            animate={isFocused ? { opacity: 1 } : { opacity: 0.3 }}
            transition={{ duration: 0.2 }}
            className="absolute -top-1 -right-1"
          >
            <div className="flex items-center space-x-1">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <Cpu className="h-3 w-3 text-accent" />
              </motion.div>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Zap className="h-3 w-3 text-primary" />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
        
        {/* Focus Ring Effect */}
        {isFocused && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="absolute inset-0 border-2 border-primary/50 rounded-lg blur-sm pointer-events-none"
          />
        )}
      </form>
    </motion.div>
  );
});

SearchBar.displayName = 'SearchBar';

export default SearchBar;