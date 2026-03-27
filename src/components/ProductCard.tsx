import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { Product } from '../types';
import { useCartStore } from '../store/useCartStore';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { t, i18n } = useTranslation();
  const addToCart = useCartStore((state) => state.addToCart);
  const toggleWishlist = useCartStore((state) => state.toggleWishlist);
  const isWishlisted = useCartStore((state) => state.wishlist.some((item) => item.id === product.id));

  const name = i18n.language === 'ar' ? product.nameAr : product.name;

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-gray-100 group"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
        </Link>
        <button
          onClick={() => toggleWishlist(product)}
          className={`absolute top-4 right-4 p-2 rounded-full glass transition-colors ${
            isWishlisted ? 'text-accent' : 'text-gray-400 hover:text-accent'
          }`}
        >
          <Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="p-4 space-y-2">
        <div className="flex justify-between items-start">
          <Link to={`/product/${product.id}`} className="block">
            <h3 className="font-bold text-gray-800 hover:text-accent transition-colors line-clamp-1">
              {name}
            </h3>
          </Link>
          <div className="flex items-center text-yellow-400">
            <Star size={14} fill="currentColor" />
            <span className="text-xs text-gray-500 ml-1">{product.rating}</span>
          </div>
        </div>
        
        <p className="text-xs text-gray-500 uppercase tracking-wider">{t(`categories.${product.category}`)}</p>
        
        <div className="flex justify-between items-center pt-2">
          <span className="text-lg font-bold text-accent">{product.price.toFixed(2)} €</span>
          <button
            onClick={() => addToCart(product)}
            className="bg-primary/20 hover:bg-primary text-accent p-2 rounded-lg transition-colors"
            title={t('products.add_to_cart')}
          >
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
