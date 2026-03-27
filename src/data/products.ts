import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Sérum Éclat Vitamine C',
    nameAr: 'سيروم فيتامين سي للإشراق',
    description: 'Un sérum puissant pour illuminer votre teint et réduire les taches brunes.',
    descriptionAr: 'سيروم قوي لتفتيح بشرتك وتقليل البقع الداكنة.',
    price: 45.00,
    category: 'skincare',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800',
    rating: 4.8,
    reviews: []
  },
  {
    id: '2',
    name: 'Rouge à Lèvres Mat Velours',
    nameAr: 'أحمر شفاه مطفي مخملي',
    description: 'Une couleur intense et une tenue longue durée pour des lèvres sublimées.',
    descriptionAr: 'لون مكثف وثبات طويل الأمد لشفاه رائعة.',
    price: 25.00,
    category: 'makeup',
    image: 'https://images.unsplash.com/photo-1586776977607-310e9c725c37?auto=format&fit=crop&q=80&w=800',
    rating: 4.5,
    reviews: []
  },
  {
    id: '3',
    name: 'Huile Capillaire Nourrissante',
    nameAr: 'زيت مغذي للشعر',
    description: 'Répare et fortifie vos cheveux pour une brillance exceptionnelle.',
    descriptionAr: 'يصلح ويقوي شعرك للحصول على لمعان استثنائي.',
    price: 35.00,
    category: 'haircare',
    image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&q=80&w=800',
    rating: 4.7,
    reviews: []
  },
  {
    id: '4',
    name: 'Parfum "Essence de Rose"',
    nameAr: 'عطر "خلاصة الورد"',
    description: 'Une fragrance délicate et envoûtante aux notes florales.',
    descriptionAr: 'عطر رقيق وساحر بنفحات الزهور.',
    price: 85.00,
    category: 'perfume',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    reviews: []
  },
  {
    id: '5',
    name: 'Crème Hydratante Nuit',
    nameAr: 'كريم مرطب ليلي',
    description: 'Hydrate en profondeur pendant votre sommeil pour une peau reposée.',
    descriptionAr: 'يرطب بعمق أثناء نومك لبشرة مرتاحة.',
    price: 55.00,
    category: 'skincare',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800',
    rating: 4.6,
    reviews: []
  },
  {
    id: '6',
    name: 'Palette d\'Ombres à Paupières',
    nameAr: 'باليت ظلال العيون',
    description: 'Des teintes nudes et irisées pour tous vos looks.',
    descriptionAr: 'ظلال نيود ولامعة لجميع إطلالاتك.',
    price: 40.00,
    category: 'makeup',
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=800',
    rating: 4.4,
    reviews: []
  }
];
