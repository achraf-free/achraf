import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-secondary/30 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-bold text-accent">Éclat & Beauté</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Votre destination ultime pour la beauté et le bien-être. Nous sélectionnons les meilleurs produits pour vous faire briller.
            </p>
            <div className="flex space-x-4 rtl:space-x-reverse">
              <a href="#" className="text-gray-400 hover:text-accent transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-accent transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-accent transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">{t('nav.shop')}</h4>
            <ul className="space-y-3">
              <li><Link to="/shop?cat=skincare" className="text-gray-600 hover:text-accent text-sm transition-colors">{t('categories.skincare')}</Link></li>
              <li><Link to="/shop?cat=makeup" className="text-gray-600 hover:text-accent text-sm transition-colors">{t('categories.makeup')}</Link></li>
              <li><Link to="/shop?cat=haircare" className="text-gray-600 hover:text-accent text-sm transition-colors">{t('categories.haircare')}</Link></li>
              <li><Link to="/shop?cat=perfume" className="text-gray-600 hover:text-accent text-sm transition-colors">{t('categories.perfume')}</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-bold mb-6">Support</h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-gray-600 hover:text-accent text-sm transition-colors">{t('nav.about')}</Link></li>
              <li><Link to="/contact" className="text-gray-600 hover:text-accent text-sm transition-colors">{t('nav.contact')}</Link></li>
              <li><a href="#" className="text-gray-600 hover:text-accent text-sm transition-colors">FAQ</a></li>
              <li><a href="#" className="text-gray-600 hover:text-accent text-sm transition-colors">Livraison & Retours</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 rtl:space-x-reverse">
                <MapPin size={18} className="text-accent shrink-0" />
                <span className="text-gray-600 text-sm">123 Avenue de la Beauté, Paris, France</span>
              </li>
              <li className="flex items-center space-x-3 rtl:space-x-reverse">
                <Phone size={18} className="text-accent shrink-0" />
                <span className="text-gray-600 text-sm">+33 1 23 45 67 89</span>
              </li>
              <li className="flex items-center space-x-3 rtl:space-x-reverse">
                <Mail size={18} className="text-accent shrink-0" />
                <span className="text-gray-600 text-sm">contact@eclatbeaute.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-200 text-center">
          <p className="text-gray-500 text-xs">
            &copy; {new Date().getFullYear()} Éclat & Beauté. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
