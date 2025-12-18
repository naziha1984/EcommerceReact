import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Cpu, Zap, Brain, Shield, Package, ShoppingCart, Users, DollarSign, Plus, Eye, Settings } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalUsers: 0,
    totalRevenue: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get('/api/admin/stats');
        if (res.data?.success && res.data?.data) {
          setStats(res.data.data);
        }
      } catch (error) {
        console.error('Error fetching admin stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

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

  if (loading) {
    return (
      <div className="min-h-screen bg-bg cyber-grid flex justify-center items-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-sky-50 to-slate-100 cyber-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="heading-secondary-cyber mb-2">TABLEAU DE BORD TECH</h1>
          <p className="text-muted font-poppins">Interface d'administration du système</p>
        </motion.div>
        
        {/* Stats Cards */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          <motion.div 
            whileHover={{ y: -5, scale: 1.02 }}
            className="card-cyber p-6"
          >
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-primary/20 text-primary">
                <Package className="w-6 h-6" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-muted font-poppins">PRODUITS TOTAL</p>
                <p className="text-2xl font-semibold text-text font-orbitron">{stats.totalProducts}</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5, scale: 1.02 }}
            className="card-cyber p-6"
          >
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-accent/20 text-accent">
                <ShoppingCart className="w-6 h-6" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-muted font-poppins">COMMANDES TOTAL</p>
                <p className="text-2xl font-semibold text-text font-orbitron">{stats.totalOrders}</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5, scale: 1.02 }}
            className="card-cyber p-6"
          >
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-green-400/20 text-green-400">
                <Users className="w-6 h-6" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-muted font-poppins">UTILISATEURS TOTAL</p>
                <p className="text-2xl font-semibold text-text font-orbitron">{stats.totalUsers}</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5, scale: 1.02 }}
            className="card-cyber p-6"
          >
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-yellow-400/20 text-yellow-400">
                <DollarSign className="w-6 h-6" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-muted font-poppins">REVENUS TOTAL</p>
                <p className="text-2xl font-semibold text-text font-orbitron">
                  {stats.totalRevenue.toLocaleString()} DT
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Quick Actions avec rectangles colorés */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          <div className="card-cyber p-6">
            <div className="flex items-center space-x-3 mb-6">
              <Cpu className="h-6 w-6 text-primary" />
              <h2 className="text-xl font-semibold text-text font-orbitron tracking-wider">
                ACTIONS RAPIDES
              </h2>
            </div>
            
            <div className="space-y-4">
              {/* Rectangle Bleu */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full p-4 rounded-lg bg-primary/20 border-2 border-primary text-center cursor-pointer hover:bg-primary/30 transition-all duration-300"
              >
                <Link to="/admin/products" className="block text-primary font-orbitron font-semibold tracking-wider">
                  GÉRER LES PRODUITS
                </Link>
              </motion.div>
              
              {/* Rectangle Cyan */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full p-4 rounded-lg bg-accent/20 border-2 border-accent text-center cursor-pointer hover:bg-accent/30 transition-all duration-300"
              >
                <Link to="/admin/orders" className="block text-accent font-orbitron font-semibold tracking-wider">
                  VOIR LES COMMANDES
                </Link>
              </motion.div>
              
              {/* Rectangle Vert */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full p-4 rounded-lg bg-green-400/20 border-2 border-green-400 text-center cursor-pointer hover:bg-green-400/30 transition-all duration-300"
              >
                <Link to="/admin/products/new" className="block text-green-400 font-orbitron font-semibold tracking-wider">
                  AJOUTER UN PRODUIT
                </Link>
              </motion.div>
            </div>
          </div>

          <div className="card-cyber p-6">
            <div className="flex items-center space-x-3 mb-6">
              <Brain className="h-6 w-6 text-accent" />
              <h2 className="text-xl font-semibold text-text font-orbitron tracking-wider">
                ACTIVITÉ RÉCENTE
              </h2>
            </div>
            
            <div className="space-y-4">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center space-x-3 p-3 rounded-lg bg-green-400/10 border border-green-400/20"
              >
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm text-text font-poppins">Nouvelle commande #1234 reçue</span>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="flex items-center space-x-3 p-3 rounded-lg bg-primary/10 border border-primary/20"
              >
                <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
                <span className="text-sm text-text font-poppins">Produit "iPhone 15" ajouté</span>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center space-x-3 p-3 rounded-lg bg-yellow-400/10 border border-yellow-400/20"
              >
                <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
                <span className="text-sm text-text font-poppins">Inscription utilisateur</span>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-center space-x-3 p-3 rounded-lg bg-red-400/10 border border-red-400/20"
              >
                <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse"></div>
                <span className="text-sm text-text font-poppins">Commande #1230 annulée</span>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminDashboard;