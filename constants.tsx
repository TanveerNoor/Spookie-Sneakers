
import { Product, Category, User, UserRole } from './types';

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Performance', icon: 'fa-bolt' },
  { id: '2', name: 'Lifestyle', icon: 'fa-couch' },
  { id: '3', name: 'Retro', icon: 'fa-clock' },
  { id: '4', name: 'Limited Edition', icon: 'fa-star' },
  { id: '5', name: 'Skate', icon: 'fa-skating' },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Air Jordan 1 Retro High OG',
    brand: 'Jordan',
    category: 'Retro',
    price: 180.00,
    stock: 12,
    description: 'The sneaker that started it all. This classic silhouette features premium leather and the iconic Wings logo. A must-have for every collector.',
    images: [
      'https://images.unsplash.com/photo-1584735175315-9d5df23860e6?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1597041066231-90a60423023e?q=80&w=800&auto=format&fit=crop'
    ],
    sizes: [8, 9, 10, 11, 12],
    isFeatured: true
  },
  {
    id: 'p2',
    name: 'Jordan 4 Retro "Black Cat"',
    brand: 'Jordan',
    category: 'Limited Edition',
    price: 450.00,
    stock: 5,
    description: 'An all-black masterpiece. Featuring premium nubuck and matte finishes, the Black Cat 4 is the pinnacle of stealth and style.',
    images: [
      'https://images.unsplash.com/photo-1605348532760-6753d2c43329?q=80&w=800&auto=format&fit=crop'
    ],
    sizes: [9, 10, 11],
    isFeatured: true
  },
  {
    id: 'p3',
    name: 'Nike Dunk Low "Panda"',
    brand: 'Nike',
    category: 'Lifestyle',
    price: 110.00,
    stock: 45,
    description: 'The most versatile sneaker in the game. Black and white color blocking that goes with every outfit. Experience the hype.',
    images: [
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=800&auto=format&fit=crop'
    ],
    sizes: [7, 8, 9, 10, 11, 12, 13]
  },
  {
    id: 'p4',
    name: 'Nike Air Max 95 "Neon"',
    brand: 'Nike',
    category: 'Performance',
    price: 175.00,
    stock: 20,
    description: 'Inspiration from the human anatomy. Layered panels represent muscle fibers while the neon accents pop with energy.',
    images: [
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=800&auto=format&fit=crop'
    ],
    sizes: [8, 9, 10, 11]
  },
  {
    id: 'p5',
    name: 'Nike SB Dunk Low "Phantom"',
    brand: 'Nike',
    category: 'Skate',
    price: 135.00,
    stock: 15,
    description: 'Built for the board but styled for the streets. Extra padding and Zoom Air cushioning for maximum impact protection.',
    images: [
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=800&auto=format&fit=crop'
    ],
    sizes: [8, 9, 10, 11]
  },
  {
    id: 'p6',
    name: 'Air Jordan 11 "Jubilee"',
    brand: 'Jordan',
    category: 'Retro',
    price: 220.00,
    stock: 8,
    description: 'A celebration of 25 years of the XI. Patent leather and silver accents make this the "tuxedo" of the sneaker world.',
    images: [
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=800&auto=format&fit=crop'
    ],
    sizes: [9, 10, 11, 12],
    isFeatured: true
  }
];

export const INITIAL_ADMIN: User = {
  id: 'admin1',
  email: 'admin@spookiesneaks.com',
  displayName: 'Grand Master Spookie',
  role: UserRole.ADMIN,
  isActive: true,
  isEmailVerified: true,
  avatar: 'https://i.pravatar.cc/150?u=admin',
  createdAt: new Date().toISOString()
};
