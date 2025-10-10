import { Product } from '@/types';

export const products: Product[] = [
  {
    id: 'rfid-passport-holder',
    name: 'Premium RFID Passport Holder Set (Black)',
    shortName: 'RFID Passport Holder - Black',
    description: 'Elegant black travel accessories set with premium leather passport holder, RFID blocking wallet, luggage tag with AirTag slots, pen and notebook. Stylish and functional.',
    image: 'https://m.media-amazon.com/images/I/81R8kEr-z2L._AC_SL1500_.jpg',
    amazonLink: 'https://www.amazon.com/dp/B0FPLL3NP3',
    badge: 'Bestseller',
    features: [
      'RFID blocking technology',
      'Premium leather construction',
      'AirTag slots for tracking',
      'Includes pen and notebook',
      'Complete travel set'
    ],
  },
  {
    id: 'travel-wallet',
    name: 'Premium RFID Passport Holder Set (Sky Blue)',
    shortName: 'RFID Passport Holder - Sky Blue',
    description: 'Complete travel essentials set featuring premium leather passport holder with RFID blocking technology, luggage tag with AirTag slots, wallet, pen and notebook. Perfect gift for travelers.',
    image: 'https://m.media-amazon.com/images/I/81O+168yRbL._AC_SL1500_.jpg',
    amazonLink: 'https://www.amazon.com/dp/B0FPLB3R1V',
    badge: 'New',
    features: [
      'RFID blocking protection',
      'Premium leather material',
      'AirTag tracking slots',
      'Pen and notebook included',
      'Elegant black design'
    ],
  },
  {
    id: 'packing-cubes-set',
    name: 'Smart Packing Cubes Collection',
    shortName: 'Packing Cubes Set',
    description: 'Complete luggage organization solution with 6-piece travel bag set. Includes 3 packing cubes (small, medium, large), shoe bag, laundry pouch, and toiletry organizer.',
    image: 'https://m.media-amazon.com/images/I/71ciY9PKmnL._AC_SL1500_.jpg',
    amazonLink: 'https://www.amazon.com/dp/B0FPM9R9VF',
    features: [
      '6-piece complete set',
      '3 different sized packing cubes',
      'Shoe bag included',
      'Laundry pouch',
      'Toiletry organizer'
    ],
  },
];