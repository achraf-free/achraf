import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CreditCard, Truck, CheckCircle, ArrowLeft, ShieldCheck } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { motion } from 'motion/react';

const Checkout = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { cart, clearCart } = useCartStore();
  const [isOrdered, setIsOrdered] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 50 ? 0 : 5.90;
  const total = subtotal + shipping;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOrdered(true);
    setTimeout(() => {
      clearCart();
      navigate('/');
    }, 3000);
  };

  if (isOrdered) {
    return (
      <div className="h-screen flex flex-col items-center justify-center space-y-8 bg-white">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', damping: 10 }}
          className="text-green-500"
        >
          <CheckCircle size={100} />
        </motion.div>
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-serif font-bold text-gray-900">Merci pour votre commande !</h2>
          <p className="text-gray-500">Votre commande a été validée avec succès. Vous allez être redirigé vers l'accueil.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-serif font-bold mb-12">{t('checkout.title')}</h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Form */}
        <div className="space-y-12">
          <section className="space-y-6">
            <h2 className="text-2xl font-bold flex items-center gap-3">
              <span className="w-8 h-8 bg-accent text-white rounded-full flex items-center justify-center text-sm">1</span>
              {t('checkout.info')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Prénom</label>
                <input required type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 ring-primary/50 outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Nom</label>
                <input required type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 ring-primary/50 outline-none" />
              </div>
              <div className="sm:col-span-2 space-y-2">
                <label className="text-sm font-bold text-gray-700">E-mail</label>
                <input required type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 ring-primary/50 outline-none" />
              </div>
              <div className="sm:col-span-2 space-y-2">
                <label className="text-sm font-bold text-gray-700">Adresse</label>
                <input required type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 ring-primary/50 outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Ville</label>
                <input required type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 ring-primary/50 outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Code Postal</label>
                <input required type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 ring-primary/50 outline-none" />
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-bold flex items-center gap-3">
              <span className="w-8 h-8 bg-accent text-white rounded-full flex items-center justify-center text-sm">2</span>
              {t('checkout.payment')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 ${
                  paymentMethod === 'card' ? 'border-accent bg-accent/5' : 'border-gray-100 hover:border-accent/30'
                }`}
              >
                <CreditCard size={32} className={paymentMethod === 'card' ? 'text-accent' : 'text-gray-400'} />
                <span className="font-bold text-sm">{t('checkout.card')}</span>
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('cod')}
                className={`p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 ${
                  paymentMethod === 'cod' ? 'border-accent bg-accent/5' : 'border-gray-100 hover:border-accent/30'
                }`}
              >
                <Truck size={32} className={paymentMethod === 'cod' ? 'text-accent' : 'text-gray-400'} />
                <span className="font-bold text-sm">{t('checkout.cod')}</span>
              </button>
            </div>

            {paymentMethod === 'card' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="space-y-4 pt-4"
              >
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Numéro de carte</label>
                  <input type="text" placeholder="0000 0000 0000 0000" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 ring-primary/50 outline-none" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Expiration</label>
                    <input type="text" placeholder="MM/YY" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 ring-primary/50 outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">CVV</label>
                    <input type="text" placeholder="123" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 ring-primary/50 outline-none" />
                  </div>
                </div>
              </motion.div>
            )}
          </section>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-gray-50 p-8 rounded-[2.5rem] space-y-8 sticky top-24">
            <h2 className="text-2xl font-bold border-b border-gray-200 pb-4">Votre commande</h2>
            
            <div className="max-h-64 overflow-y-auto space-y-4 pr-2">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-white shrink-0 border border-gray-100">
                    <img src={item.image} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow">
                    <h4 className="text-sm font-bold line-clamp-1">{item.name}</h4>
                    <p className="text-xs text-gray-500">Qté: {item.quantity}</p>
                  </div>
                  <div className="font-bold text-sm">{(item.price * item.quantity).toFixed(2)} €</div>
                </div>
              ))}
            </div>

            <div className="space-y-4 pt-4 border-t border-gray-200">
              <div className="flex justify-between text-gray-600">
                <span>Sous-total</span>
                <span className="font-bold">{subtotal.toFixed(2)} €</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Livraison</span>
                <span className="font-bold">{shipping === 0 ? 'Gratuite' : `${shipping.toFixed(2)} €`}</span>
              </div>
              <div className="pt-4 border-t border-gray-200 flex justify-between text-2xl font-bold text-gray-900">
                <span>Total</span>
                <span className="text-accent">{total.toFixed(2)} €</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-accent text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-accent/30 hover:bg-accent/90 transition-all flex items-center justify-center gap-3"
            >
              <ShieldCheck size={24} />
              {t('checkout.place_order')}
            </button>
            
            <p className="text-center text-xs text-gray-400">
              En passant commande, vous acceptez nos conditions générales de vente.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
