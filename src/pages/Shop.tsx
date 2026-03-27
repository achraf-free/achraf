import React, { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { motion, AnimatePresence } from 'motion/react';

const Shop = () => {
  const { t, i18n } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState(100);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const currentCategory = searchParams.get('cat') || 'all';

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const name = i18n.language === 'ar' ? product.nameAr : product.name;
      const matchesSearch = name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = currentCategory === 'all' || product.category === currentCategory;
      const matchesPrice = product.price <= priceRange;
      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [searchQuery, currentCategory, priceRange, i18n.language]);

  const categories = ['all', 'skincare', 'makeup', 'haircare', 'perfume'];

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div className="space-y-2">
          <h1 className="text-4xl font-serif font-bold text-gray-900">{t('nav.shop')}</h1>
          <p className="text-gray-500">{filteredProducts.length} produits trouvés</p>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative flex-grow md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder={t('products.search')}
              className="w-full pl-10 pr-4 py-3 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="p-3 rounded-2xl border border-gray-200 hover:bg-gray-50 transition-all flex items-center gap-2"
          >
            <SlidersHorizontal size={20} />
            <span className="hidden sm:inline font-medium">{t('products.filters')}</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Filters (Desktop) */}
        <aside className="hidden lg:block w-64 space-y-10">
          <div className="space-y-4">
            <h3 className="font-bold text-lg border-b pb-2">{t('products.category')}</h3>
            <div className="flex flex-col gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSearchParams({ cat })}
                  className={`text-left rtl:text-right px-4 py-2 rounded-xl transition-all ${
                    currentCategory === cat
                      ? 'bg-accent text-white font-bold shadow-md'
                      : 'text-gray-600 hover:bg-primary/10'
                  }`}
                >
                  {cat === 'all' ? 'Tous les produits' : t(`categories.${cat}`)}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-lg border-b pb-2">{t('products.price')}</h3>
            <div className="space-y-4">
              <input
                type="range"
                min="0"
                max="200"
                step="5"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-accent"
              />
              <div className="flex justify-between text-sm font-bold text-accent">
                <span>0 €</span>
                <span>{priceRange} €</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Mobile Filters Overlay */}
        <AnimatePresence>
          {isFilterOpen && (
            <motion.div
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              className="fixed inset-0 z-[60] bg-white p-6 lg:hidden"
            >
              <div className="flex justify-between items-center mb-10">
                <h2 className="text-2xl font-bold">{t('products.filters')}</h2>
                <button onClick={() => setIsFilterOpen(false)} className="p-2 hover:bg-gray-100 rounded-full">
                  <X size={24} />
                </button>
              </div>
              
              <div className="space-y-10">
                <div className="space-y-4">
                  <h3 className="font-bold text-lg">{t('products.category')}</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => {
                          setSearchParams({ cat });
                          setIsFilterOpen(false);
                        }}
                        className={`px-4 py-3 rounded-xl border transition-all ${
                          currentCategory === cat
                            ? 'bg-accent text-white border-accent shadow-md'
                            : 'border-gray-200 text-gray-600'
                        }`}
                      >
                        {cat === 'all' ? 'Tous' : t(`categories.${cat}`)}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-bold text-lg">{t('products.price')}</h3>
                  <input
                    type="range"
                    min="0"
                    max="200"
                    step="5"
                    value={priceRange}
                    onChange={(e) => setPriceRange(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-accent"
                  />
                  <div className="flex justify-between text-sm font-bold text-accent">
                    <span>0 €</span>
                    <span>{priceRange} €</span>
                  </div>
                </div>

                <button
                  onClick={() => setIsFilterOpen(false)}
                  className="w-full bg-accent text-white py-4 rounded-2xl font-bold shadow-lg"
                >
                  Appliquer les filtres
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Product Grid */}
        <div className="flex-grow">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 space-y-4">
              <div className="text-6xl">🔍</div>
              <h3 className="text-xl font-bold text-gray-800">Aucun produit trouvé</h3>
              <p className="text-gray-500">Essayez de modifier vos filtres ou votre recherche.</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSearchParams({ cat: 'all' });
                  setPriceRange(100);
                }}
                className="text-accent font-bold hover:underline"
              >
                Réinitialiser les filtres
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;
