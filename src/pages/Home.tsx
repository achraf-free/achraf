import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, ShieldCheck, Truck, Clock, Star } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const { t, i18n } = useTranslation();
  const featuredProducts = products.slice(0, 4);

  const categories = [
    { id: 'skincare', icon: '🧴', color: 'bg-blue-50' },
    { id: 'makeup', icon: '💄', color: 'bg-pink-50' },
    { id: 'haircare', icon: '💇‍♀️', color: 'bg-orange-50' },
    { id: 'perfume', icon: '✨', color: 'bg-purple-50' },
  ];

  const testimonials = [
    { name: 'Sarah L.', text: 'Des produits incroyables qui ont transformé ma routine beauté.', rating: 5 },
    { name: 'Amira K.', text: 'المنتجات رائعة جداً والتوصيل سريع. أنصح به بشدة!', rating: 5 },
    { name: 'Julie D.', text: 'Le service client est au top et les produits sont de grande qualité.', rating: 4 },
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1596462502278-27bfad450516?auto=format&fit=crop&q=80&w=1920"
            alt="Hero"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/40 to-transparent rtl:bg-gradient-to-l"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-xl space-y-6"
          >
            <span className="inline-block px-4 py-1 bg-accent/10 text-accent rounded-full text-sm font-bold tracking-widest uppercase">
              Nouvelle Collection
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-gray-900 leading-tight">
              {t('hero.title')}
            </h1>
            <p className="text-lg text-gray-600 max-w-md">
              {t('hero.subtitle')}
            </p>
            <div className="flex space-x-4 rtl:space-x-reverse pt-4">
              <Link
                to="/shop"
                className="bg-accent text-white px-8 py-4 rounded-full font-bold hover:bg-accent/90 transition-all flex items-center space-x-2 shadow-lg shadow-accent/20"
              >
                <span>{t('hero.cta')}</span>
                <ArrowRight size={20} className="rtl:rotate-180" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { icon: Truck, title: 'Livraison Rapide', desc: 'En 24/48h chez vous' },
            { icon: ShieldCheck, title: 'Paiement Sécurisé', desc: 'Transactions protégées' },
            { icon: Clock, title: 'Support 24/7', desc: 'À votre écoute' },
            { icon: Sparkles, title: 'Produits Bio', desc: '100% Naturels' },
          ].map((feature, i) => (
            <div key={i} className="flex flex-col items-center text-center space-y-2 group">
              <div className="p-4 bg-primary/10 rounded-2xl group-hover:bg-primary/20 transition-colors">
                <feature.icon className="text-accent" size={24} />
              </div>
              <h4 className="font-bold text-sm">{feature.title}</h4>
              <p className="text-xs text-gray-500">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-serif font-bold">{t('products.category')}</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/shop?cat=${cat.id}`}
              className={`${cat.color} p-8 rounded-3xl flex flex-col items-center space-y-4 hover:shadow-xl transition-all hover:-translate-y-2 border border-transparent hover:border-accent/10`}
            >
              <span className="text-5xl">{cat.icon}</span>
              <span className="font-bold text-gray-800">{t(`categories.${cat.id}`)}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-serif font-bold">{t('products.featured')}</h2>
            <div className="w-20 h-1 bg-accent rounded-full"></div>
          </div>
          <Link to="/shop" className="text-accent font-bold hover:underline flex items-center space-x-1">
            <span>{t('nav.shop')}</span>
            <ArrowRight size={16} className="rtl:rotate-180" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-secondary/20 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl font-serif font-bold">Ce que disent nos clientes</h2>
            <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-4 relative">
                <div className="flex text-yellow-400">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-gray-600 italic leading-relaxed">"{t.text}"</p>
                <div className="font-bold text-accent">— {t.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-accent rounded-[3rem] p-12 text-center text-white space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
          
          <div className="relative z-10 space-y-4">
            <h2 className="text-3xl md:text-4xl font-serif font-bold">Rejoignez notre communauté</h2>
            <p className="text-white/80 max-w-md mx-auto">
              Inscrivez-vous à notre newsletter pour recevoir des offres exclusives et des conseils beauté.
            </p>
            <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4 pt-4">
              <input
                type="email"
                placeholder="Votre adresse e-mail"
                className="flex-grow px-6 py-4 rounded-full bg-white/20 border border-white/30 text-white placeholder:text-white/60 focus:outline-none focus:bg-white/30 transition-all"
              />
              <button className="bg-white text-accent px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition-all shadow-lg">
                S'abonner
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
