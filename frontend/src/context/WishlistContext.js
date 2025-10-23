import React, { createContext, useContext, useReducer, useEffect } from 'react';
import axios from 'axios';

const WishlistContext = createContext();

const wishlistReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_WISHLIST':
      return { ...state, wishlist: action.payload, loading: false };
    case 'ADD_TO_WISHLIST':
      return { ...state, wishlist: [...state.wishlist, action.payload] };
    case 'REMOVE_FROM_WISHLIST':
      return { 
        ...state, 
        wishlist: state.wishlist.filter(item => item.product._id !== action.payload) 
      };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
};

export const WishlistProvider = ({ children }) => {
  const [state, dispatch] = useReducer(wishlistReducer, {
    wishlist: [],
    loading: false,
    error: null
  });

  // Ajouter aux favoris
  const addToWishlist = async (productId) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const res = await axios.post('/api/wishlist', { productId });
      
      if (res.data.success) {
        dispatch({ type: 'ADD_TO_WISHLIST', payload: res.data.wishlist });
        return { success: true, message: res.data.message };
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Erreur lors de l\'ajout aux favoris';
      dispatch({ type: 'SET_ERROR', payload: message });
      return { success: false, message };
    }
  };

  // Retirer des favoris
  const removeFromWishlist = async (productId) => {
    try {
      const res = await axios.delete(`/api/wishlist/${productId}`);
      
      if (res.data.success) {
        dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: productId });
        return { success: true, message: res.data.message };
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Erreur lors de la suppression des favoris';
      return { success: false, message };
    }
  };

  // Obtenir la liste des favoris
  const getWishlist = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const res = await axios.get('/api/wishlist');
      
      if (res.data.success) {
        dispatch({ type: 'SET_WISHLIST', payload: res.data.wishlist });
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Erreur lors du chargement des favoris';
      dispatch({ type: 'SET_ERROR', payload: message });
    }
  };

  // Vérifier si un produit est dans les favoris
  const checkWishlist = async (productId) => {
    try {
      const res = await axios.get(`/api/wishlist/check/${productId}`);
      return res.data.inWishlist;
    } catch (error) {
      return false;
    }
  };

  // Charger les favoris au montage du composant (seulement si connecté)
  useEffect(() => {
    // Vérifier si l'utilisateur est connecté avant de charger les favoris
    const token = localStorage.getItem('token');
    if (token) {
      getWishlist();
    }
  }, []);

  const value = {
    wishlist: state.wishlist,
    loading: state.loading,
    error: state.error,
    addToWishlist,
    removeFromWishlist,
    getWishlist,
    checkWishlist
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
