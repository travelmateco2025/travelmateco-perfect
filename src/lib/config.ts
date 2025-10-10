import { SiteConfig } from '@/types';

export const siteConfig: SiteConfig = {
  name: 'Travel Mate Co',
  description: 'Premium travel accessories designed for the modern traveler. RFID protection, smart organization, and elegant design for every journey.',
  url: 'https://travelmateco.net',
  ogImage: '/logo.png',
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
    'travel essentials',
    'Travel Mate Co',
    'Cristian Bordon'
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
        {
          title: 'Contact',
          href: '/contact',
        },
      ],
  links: {
    instagram: 'https://www.instagram.com/travel_mate_co/',
    amazon: 'https://www.amazon.com/stores/TravelMateCo',
    email: 'mailto:travelmateco2025@gmail.com',
  },
};
