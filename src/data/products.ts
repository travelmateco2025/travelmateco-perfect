import { Product } from '@/types';

export const products: Product[] = [
  {
    id: 'rfid-passport-holder',
    name: 'RFID Blocking Passport Holder',
    description: 'Premium leather passport holder with RFID blocking technology. Keep your passport and cards secure while traveling with this elegant and functional accessory.',
    image: 'https://m.media-amazon.com/images/I/81R8kEr-z2L._AC_SL1500_.jpg',
    amazonLink: 'https://www.amazon.com/dp/B0FPLL3NP3',
    badge: 'Bestseller',
    features: [
      'RFID blocking technology',
      'Premium leather construction',
      'Multiple card slots',
      'Passport holder compartment',
      'Compact and lightweight'
    ],
  },
  {
    id: 'travel-wallet',
    name: 'Travel Wallet with RFID Protection',
    description: 'Compact travel wallet designed for security and organization. Features RFID blocking material to protect your personal information during travels.',
    image: 'https://m.media-amazon.com/images/I/81O+168yRbL._AC_SL1500_.jpg',
    amazonLink: 'https://www.amazon.com/dp/B0FPLB3R1V',
    badge: 'New',
    features: [
      'RFID blocking protection',
      'Multiple compartments',
      'Coin pocket included',
      'ID window display',
      'Slim profile design'
    ],
  },
  {
    id: 'packing-cubes-set',
    name: 'Travel Packing Cubes Set',
    description: 'Organize your luggage efficiently with this premium packing cubes set. Perfect for keeping your belongings organized and maximizing suitcase space.',
    image: 'https://m.media-amazon.com/images/I/71ciY9PKmnL._AC_SL1500_.jpg',
    amazonLink: 'https://www.amazon.com/dp/B0FPM9R9VF',
    features: [
      'Lightweight mesh material',
      'Multiple sizes included',
      'Compression zippers',
      'Easy to clean',
      'Durable construction'
    ],
  },
];