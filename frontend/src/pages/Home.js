import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Shield, Truck, Crown, Sparkles, Zap, Cpu, Eye, Target, Brain } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { productsAPI } from '../utils/api';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await productsAPI.getProducts({ limit: 8 });
        setProducts(res.data.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <LoadingSpinner size="large" text="Chargement des produits..." />;
  }

  return (
    <div className="min-h-screen bg-bg cyber-grid">
      {/* Hero Section High-Tech */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Cyber Background */}
        <div className="absolute inset-0 bg-dark-gradient" />
        <div className="absolute inset-0 bg-cyber-gradient opacity-5" />
        
        {/* Animated Background Elements */}
        <motion.div
          animate={{ 
            rotate: 360,
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-20 right-20 w-64 h-64 border border-primary/20 rounded-full"
        />
        <motion.div
          animate={{ 
            rotate: -360,
            scale: [1, 0.9, 1]
          }}
          transition={{ 
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-20 left-20 w-48 h-48 border border-accent/20 rounded-full"
        />
        
        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-8"
            >
              <div className="inline-flex items-center space-x-2 glass-cyber border border-primary/30 rounded-full px-6 py-3 mb-8">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  <Cpu className="h-5 w-5 text-primary" />
                </motion.div>
                <span className="text-primary text-sm font-medium tracking-wider">TECHNOLOGIE AVANCÉE</span>
              </div>
              
              <h1 className="heading-cyber mb-6">
                FUTURE
                <span className="block text-accent animate-neon-pulse">TECHNOLOGY</span>
              </h1>
              
              <p className="text-xl text-text/80 max-w-3xl mx-auto mb-8 leading-relaxed font-poppins">
                Découvrez l'avenir du commerce électronique avec notre interface révolutionnaire et nos produits de pointe.
              </p>
            </motion.div>

            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
            >
              <Link to="/products" className="btn-neon group">
                <Zap className="mr-2 h-5 w-5 group-hover:animate-pulse" />
                <span>ACTIVER L'INTERFACE</span>
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              
              <Link to="/products" className="btn-ghost-cyber group">
                <Eye className="mr-2 h-5 w-5 group-hover:animate-pulse" />
                <span>EXPLORER</span>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Floating Tech Elements */}
        <motion.div
          animate={{ 
            y: [0, -30, 0],
            rotate: [0, 180, 360]
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-32 right-32 w-16 h-16 border border-primary/30 rounded-lg rotate-45"
        />
        <motion.div
          animate={{ 
            y: [0, 30, 0],
            rotate: [0, -180, -360]
          }}
          transition={{ 
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-32 left-32 w-12 h-12 border border-accent/30 rounded-full"
        />
      </motion.section>

      {/* Featured Products High-Tech */}
      <motion.section 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20 glass-cyber-strong"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="inline-flex items-center space-x-2 glass-cyber border border-primary/30 rounded-full px-6 py-3 mb-8"
            >
              <Target className="h-5 w-5 text-primary animate-pulse" />
              <span className="text-primary text-sm font-medium tracking-wider">PRODUITS SÉLECTIONNÉS</span>
            </motion.div>
            
            <h2 className="heading-secondary-cyber mb-6">
              COLLECTION TECH
            </h2>
            
            <p className="text-text/80 text-lg max-w-2xl mx-auto font-poppins">
              Découvrez notre sélection de technologies de pointe et d'innovations révolutionnaires
            </p>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"
          >
            {products.map((product, index) => (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Link to="/products" className="btn-cyber group">
              <span>ACCÉDER AU SYSTÈME</span>
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* Tech Features */}
      <motion.section 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="heading-secondary-cyber mb-6">
              TECHNOLOGIES INTÉGRÉES
            </h2>
            <p className="text-text/80 text-lg max-w-2xl mx-auto font-poppins">
              Des fonctionnalités avancées pour une expérience utilisateur révolutionnaire
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "Interface Ultra-Rapide",
                description: "Technologie de pointe pour des performances optimales et une réactivité instantanée",
                color: "text-primary",
                bgColor: "bg-primary/10"
              },
              {
                icon: Shield,
                title: "Sécurité Quantique",
                description: "Protection avancée avec chiffrement quantique et authentification biométrique",
                color: "text-accent",
                bgColor: "bg-accent/10"
              },
              {
                icon: Brain,
                title: "IA Prédictive",
                description: "Intelligence artificielle pour des recommandations personnalisées et une expérience adaptative",
                color: "text-primary",
                bgColor: "bg-primary/10"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="text-center group card-cyber p-8"
              >
                <motion.div 
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  className={`${feature.bgColor} w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:shadow-neon transition-all duration-300`}
                >
                  <feature.icon className={`h-10 w-10 ${feature.color} group-hover:animate-pulse transition-all duration-300`} />
                </motion.div>
                <h3 className="text-xl font-semibold text-text mb-4 group-hover:text-primary transition-colors duration-300 font-orbitron">
                  {feature.title}
                </h3>
                <p className="text-text/70 leading-relaxed font-poppins">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default Home;