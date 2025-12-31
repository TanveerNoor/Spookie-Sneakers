
export enum UserRole {
  CUSTOMER = 'customer',
  ADMIN = 'admin'
}

export interface User {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
  isActive: boolean;
  isEmailVerified: boolean;
  avatar?: string;
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  stock: number;
  description: string;
  images: string[];
  sizes: number[];
  isFeatured?: boolean;
}

export interface CartItem {
  productId: string;
  quantity: number;
  selectedSize: number;
}

export interface Order {
  id: string;
  userId: string;
  items: (CartItem & { price: number; name: string; image: string })[];
  total: number;
  status: 'pending' | 'shipped' | 'delivered';
  createdAt: string;
  paymentId: string;
  shippingAddress: {
    fullName: string;
    address: string;
    city: string;
    zipCode: string;
  };
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}
