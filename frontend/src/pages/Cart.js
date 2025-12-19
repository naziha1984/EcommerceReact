import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { items, updateQuantity, removeFromCart, getTotalPrice } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    navigate('/checkout');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <p className="badge-cyber mb-3 inline-flex items-center gap-2">
            <span className="text-xs">PANIER</span>
          </p>
          <h1 className="heading-secondary-cyber">Shopping Cart</h1>
          <p className="text-muted-cyber mt-2">
            Gérez vos produits avant de finaliser votre commande.
          </p>
        </div>
        <div className="text-sm text-muted-cyber">
          <span className="font-semibold text-text">{items.length}</span> article(s) dans le panier
        </div>
      </div>

      {/* Empty state */}
      {items.length === 0 ? (
        <div className="glass-cyber rounded-2xl py-16 px-6 flex flex-col items-center text-center">
          <div className="mb-4 h-12 w-12 rounded-2xl bg-cyan-50 flex items-center justify-center text-primary">
            🛒
          </div>
          <h2 className="text-xl font-semibold text-text mb-2">Votre panier est vide</h2>
          <p className="text-muted-cyber max-w-md mb-6">
            Ajoutez des produits high-tech à votre panier et découvrez toute la puissance de l&apos;interface CYBERTECH.
          </p>
          <Link to="/products" className="btn-neon">
            Continuer vos achats
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, index) => (
              <div
                key={item._id || item.id || `${item.name}-${index}`}
                className="card-hover-cyber p-5 flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-text truncate">{item.name}</h3>
                    <p className="text-muted-cyber mt-1 text-sm">Prix unitaire : {item.price} DT</p>
                    <p className="text-neon mt-1 text-sm font-medium">
                      Total article : {(item.price * item.quantity).toFixed(2)} DT
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:flex-col sm:items-end gap-3">
                  <div className="inline-flex items-center rounded-full border border-slate-200 bg-white px-1 py-1 shadow-sm">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-700"
                    >
                      -
                    </button>
                    <span className="w-10 text-center text-sm font-medium text-text">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-700"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-xs text-red-500 hover:text-red-600 font-medium"
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="card-hover-cyber p-6 sticky top-24 space-y-4">
              <div>
                <h2 className="text-lg font-semibold text-text">Récapitulatif</h2>
                <p className="text-muted-cyber text-sm mt-1">
                  Vérifiez le détail de votre commande avant le paiement.
                </p>
              </div>

              <div className="divider-cyber" />

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-cyber">Sous-total</span>
                  <span className="font-medium text-text">{getTotalPrice().toFixed(2)} DT</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-cyber">Livraison</span>
                  <span className="font-medium text-text">
                    {getTotalPrice() > 50 ? 'Gratuite' : '10 DT'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-cyber">Taxe (10%)</span>
                  <span className="font-medium text-text">
                    {(getTotalPrice() * 0.1).toFixed(2)} DT
                  </span>
                </div>
              </div>

              <div className="divider-cyber" />

              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold text-muted-cyber">Total à payer</span>
                <span className="text-xl font-semibold text-text">
                  {(getTotalPrice() + (getTotalPrice() > 50 ? 0 : 10) + getTotalPrice() * 0.1).toFixed(2)} DT
                </span>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full btn-neon mt-2"
              >
                Procéder au paiement
              </button>

              <button
                type="button"
                className="w-full btn-ghost-cyber"
              >
                <Link to="/products" className="block w-full text-center">
                  Continuer vos achats
                </Link>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;