import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  fr: {
    translation: {
      "nav": {
        "home": "Accueil",
        "shop": "Boutique",
        "about": "À propos",
        "contact": "Contact",
        "login": "Connexion",
        "signup": "S'inscrire"
      },
      "hero": {
        "title": "Révélez votre beauté naturelle",
        "subtitle": "Découvrez notre collection exclusive de cosmétiques et soins de la peau.",
        "cta": "Acheter maintenant"
      },
      "categories": {
        "skincare": "Soins de la peau",
        "makeup": "Maquillage",
        "haircare": "Soins capillaires",
        "perfume": "Parfum"
      },
      "products": {
        "featured": "Produits vedettes",
        "add_to_cart": "Ajouter au panier",
        "view_details": "Voir les détails",
        "search": "Rechercher des produits...",
        "filters": "Filtres",
        "price": "Prix",
        "category": "Catégorie"
      },
      "cart": {
        "title": "Votre Panier",
        "empty": "Votre panier est vide",
        "total": "Total",
        "checkout": "Passer à la caisse",
        "remove": "Supprimer"
      },
      "checkout": {
        "title": "Paiement",
        "info": "Informations client",
        "payment": "Méthode de paiement",
        "cod": "Paiement à la livraison",
        "card": "Carte bancaire",
        "place_order": "Passer la commande"
      }
    }
  },
  ar: {
    translation: {
      "nav": {
        "home": "الرئيسية",
        "shop": "المتجر",
        "about": "من نحن",
        "contact": "اتصل بنا",
        "login": "تسجيل الدخول",
        "signup": "إنشاء حساب"
      },
      "hero": {
        "title": "اكتشفي جمالك الطبيعي",
        "subtitle": "اكتشفي مجموعتنا الحصرية من مستحضرات التجميل والعناية بالبشرة.",
        "cta": "تسوقي الآن"
      },
      "categories": {
        "skincare": "العناية بالبشرة",
        "makeup": "المكياج",
        "haircare": "العناية بالشعر",
        "perfume": "العطور"
      },
      "products": {
        "featured": "المنتجات المميزة",
        "add_to_cart": "أضف إلى السلة",
        "view_details": "عرض التفاصيل",
        "search": "البحث عن المنتجات...",
        "filters": "تصفية",
        "price": "السعر",
        "category": "الفئة"
      },
      "cart": {
        "title": "سلة التسوق",
        "empty": "سلة التسوق فارغة",
        "total": "المجموع",
        "checkout": "إتمام الشراء",
        "remove": "إزالة"
      },
      "checkout": {
        "title": "الدفع",
        "info": "معلومات العميل",
        "payment": "طريقة الدفع",
        "cod": "الدفع عند الاستلام",
        "card": "بطاقة بنكية",
        "place_order": "تأكيد الطلب"
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'fr',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
