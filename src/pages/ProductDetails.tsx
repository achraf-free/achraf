import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Star, ShoppingCart, Heart, ArrowLeft, ShieldCheck, Truck, RotateCcw, Share2 } from 'lucide-react';
import { products } from '../data/products';
import { useCartStore } from '../store/useCartStore';
import { motion } from 'motion/react';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const addToCart = useCartStore((state) => state.addToCart);
  const toggleWishlist = useCartStore((state) => state.toggleWishlist);
  const isWishlisted = useCartStore((state) => state.wishlist.some((item) => item.id === id));

  const product = products.find((p) => p.id === id);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="h-screen flex flex-col items-center justify-center space-y-4">
        <h2 className="text-2xl font-bold">Produit non trouvé</h2>
        <button onClick={() => navigate('/shop')} className="text-accent font-bold">Retour à la boutique</button>
      </div>
    );
  }

  const name = i18n.language === 'ar' ? product.nameAr : product.name;
  const description = i18n.language === 'ar' ? product.descriptionAr : product.description;

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center space-x-2 text-gray-500 hover:text-accent mb-8 transition-colors"
      >
        <ArrowLeft size={20} className="rtl:rotate-180" />
        <span className="font-medium">Retour</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Image Gallery */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-4"
        >
          <div className="aspect-square rounded-[2.5rem] overflow-hidden bg-gray-100 border border-gray-100 shadow-sm">
            <img
              src={product.image}
              alt={name}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square rounded-2xl overflow-hidden bg-gray-100 cursor-pointer hover:ring-2 ring-accent transition-all">
                <img src={product.image} alt="" className="w-full h-full object-cover opacity-60 hover:opacity-100" />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Info */}
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <span className="px-4 py-1 bg-primary/20 text-accent rounded-full text-xs font-bold uppercase tracking-widest">
                {t(`categories.${product.category}`)}
              </span>
              <div className="flex space-x-2 rtl:space-x-reverse">
                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors"><Share2 size={20} className="text-gray-400" /></button>
                <button
                  onClick={() => toggleWishlist(product)}
                  className={`p-2 hover:bg-gray-100 rounded-full transition-colors ${isWishlisted ? 'text-accent' : 'text-gray-400'}`}
                >
                  <Heart size={20} fill={isWishlisted ? 'currentColor' : 'none'} />
                </button>
              </div>
            </div>
            <h1 className="text-4xl font-serif font-bold text-gray-900 leading-tight">{name}</h1>
            <div className="flex items-center space-x-4 rtl:space-x-reverse">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'} />
                ))}
              </div>
              <span className="text-sm text-gray-500 font-medium">({product.rating} / 5)</span>
              <span className="text-sm text-gray-400">|</span>
              <span className="text-sm text-gray-500">24 avis clients</span>
            </div>
            <div className="text-3xl font-bold text-accent">{product.price.toFixed(2)} €</div>
          </div>

          <p className="text-gray-600 leading-relaxed text-lg">
            {description}
          </p>

          <div className="space-y-6 pt-4">
            <div className="flex items-center space-x-6 rtl:space-x-reverse">
              <div className="flex items-center border border-gray-200 rounded-2xl p-1 bg-gray-50">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-white rounded-xl transition-all font-bold"
                >
                  -
                </button>
                <span className="w-12 text-center font-bold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 flex items-center justify-center hover:bg-white rounded-xl transition-all font-bold"
                >
                  +
                </button>
              </div>
              <button
                onClick={() => {
                  for(let i=0; i<quantity; i++) addToCart(product);
                  navigate('/cart');
                }}
                className="flex-grow bg-accent text-white py-4 px-8 rounded-2xl font-bold flex items-center justify-center space-x-3 hover:bg-accent/90 transition-all shadow-lg shadow-accent/20"
              >
                <ShoppingCart size={20} />
                <span>{t('products.add_to_cart')}</span>
              </button>
            </div>
          </div>

          {/* Benefits */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-gray-100">
            <div className="flex items-center space-x-3 rtl:space-x-reverse">
              <div className="p-2 bg-green-50 text-green-600 rounded-lg"><Truck size={20} /></div>
              <span className="text-xs font-bold text-gray-700">Livraison gratuite dès 50€</span>
            </div>
            <div className="flex items-center space-x-3 rtl:space-x-reverse">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><ShieldCheck size={20} /></div>
              <span className="text-xs font-bold text-gray-700">Paiement 100% sécurisé</span>
            </div>
            <div className="flex items-center space-x-3 rtl:space-x-reverse">
              <div className="p-2 bg-orange-50 text-orange-600 rounded-lg"><RotateCcw size={20} /></div>
              <span className="text-xs font-bold text-gray-700">Retours gratuits sous 30j</span>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="mt-24 space-y-12">
        <div className="flex items-center justify-between border-b border-gray-100 pb-6">
          <h2 className="text-2xl font-bold">Avis Clients</h2>
          <button className="text-accent font-bold hover:underline">Donner mon avis</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {[1, 2].map((i) => (
            <div key={i} className="space-y-4 p-8 bg-gray-50 rounded-[2rem]">
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-3 rtl:space-x-reverse">
                  <div className="w-10 h-10 bg-primary/30 rounded-full flex items-center justify-center font-bold text-accent">
                    {i === 1 ? 'S' : 'M'}
                  </div>
                  <div>
                    <div className="font-bold">{i === 1 ? 'Sophie Martin' : 'Mélanie Dubois'}</div>
                    <div className="text-xs text-gray-400">Il y a 2 jours</div>
                  </div>
                </div>
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, j) => <Star key={j} size={14} fill="currentColor" />)}
                </div>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                "J'adore ce produit ! Ma peau est beaucoup plus lumineuse après seulement une semaine d'utilisation. Je recommande vivement à toutes mes amies."
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProductDetails;
