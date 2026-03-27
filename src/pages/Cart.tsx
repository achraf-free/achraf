import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Trash2, ShoppingBag, ArrowRight, ArrowLeft, Minus, Plus } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { motion, AnimatePresence } from 'motion/react';

const Cart = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity } = useCartStore();

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 50 ? 0 : 5.90;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
          <ShoppingBag size={64} className="text-accent" />
        </div>
        <div className="space-y-4">
          <h1 className="text-3xl font-serif font-bold">{t('cart.empty')}</h1>
          <p className="text-gray-500 max-w-md mx-auto">
            Il semble que vous n'ayez pas encore ajouté de produits à votre panier. Découvrez nos collections pour trouver votre bonheur.
          </p>
        </div>
        <Link
          to="/shop"
          className="inline-flex items-center space-x-2 bg-accent text-white px-8 py-4 rounded-full font-bold hover:bg-accent/90 transition-all shadow-lg shadow-accent/20"
        >
          <ArrowLeft size={20} className="rtl:rotate-180" />
          <span>Retour à la boutique</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-serif font-bold mb-12">{t('cart.title')}</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          <AnimatePresence>
            {cart.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex items-center gap-6 p-6 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all group"
              >
                <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden bg-gray-50 shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>

                <div className="flex-grow space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-lg text-gray-800">
                        {i18n.language === 'ar' ? item.nameAr : item.name}
                      </h3>
                      <p className="text-xs text-gray-400 uppercase tracking-widest">{t(`categories.${item.category}`)}</p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                  <div className="flex justify-between items-center pt-2">
                    <div className="flex items-center border border-gray-100 rounded-xl p-1 bg-gray-50">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-lg transition-all"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-10 text-center font-bold text-sm">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-lg transition-all"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <div className="font-bold text-accent">{(item.price * item.quantity).toFixed(2)} €</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-8 sticky top-24">
            <h2 className="text-2xl font-bold border-b border-gray-100 pb-4">Récapitulatif</h2>
            
            <div className="space-y-4">
              <div className="flex justify-between text-gray-600">
                <span>Sous-total</span>
                <span className="font-bold">{subtotal.toFixed(2)} €</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Livraison</span>
                <span className="font-bold">{shipping === 0 ? 'Gratuite' : `${shipping.toFixed(2)} €`}</span>
              </div>
              {shipping > 0 && (
                <p className="text-[10px] text-gray-400 italic">
                  Livraison gratuite pour toute commande supérieure à 50 €
                </p>
              )}
              <div className="pt-4 border-t border-gray-100 flex justify-between text-xl font-bold text-gray-900">
                <span>Total</span>
                <span className="text-accent">{total.toFixed(2)} €</span>
              </div>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full bg-accent text-white py-4 rounded-2xl font-bold flex items-center justify-center space-x-3 hover:bg-accent/90 transition-all shadow-lg shadow-accent/20"
            >
              <span>{t('cart.checkout')}</span>
              <ArrowRight size={20} className="rtl:rotate-180" />
            </button>

            <div className="pt-4 flex flex-col items-center space-y-4">
               <div className="flex gap-4 grayscale opacity-50">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4" />
               </div>
               <p className="text-xs text-gray-400">Paiement 100% sécurisé</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
