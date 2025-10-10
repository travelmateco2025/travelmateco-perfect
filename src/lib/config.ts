import { SiteConfig } from '@/types';

export const siteConfig: SiteConfig = {
  name: 'Travel Mate Co',
  description: 'Premium travel accessories designed for the modern traveler. RFID protection, smart organization, and elegant design for every journey.',
  url: 'https://travelmateco.net',
  ogImage: '/og-image.jpg',
  author: 'Cristian Bordon',
  keywords: [
    'travel accessories',
    'RFID protection',
    'travel organization',
    'premium travel gear',
    'passport holder',
    'travel wallet',
    'packing cubes',
    'travel security',
    'Amazon travel products',
    'travel essentials'
  ],
  mainNav: [
    {
      title: 'Home',
      href: '/',
    },
    {
      title: 'Products',
      href: '/products',
    },
    {
      title: 'Reviews',
      href: '/reviews',
    },
    {
      title: 'About',
      href: '/about',
    },
  ],
  links: {
    instagram: 'https://www.instagram.com/travel_mate_co/',
    amazon: 'https://www.amazon.com/stores/TravelMateCo/page/12345678-1234-1234-1234-123456789012',
    email: 'mailto:travelmateco2025@gmail.com',
  },
};
