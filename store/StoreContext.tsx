
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Product, CartItem, Order, UserRole } from '../types';
import { MOCK_PRODUCTS, INITIAL_ADMIN } from '../constants';
import { dbService } from '../services/dbService';

interface StoreContextType {
  user: User | null;
  products: Product[];
  cart: CartItem[];
  orders: Order[];
  allUsers: User[];
  isLoading: boolean;
  login: (userData: User) => void;
  logout: () => void;
  updateUser: (user: User) => void;
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string, size: number) => void;
  clearCart: () => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  placeOrder: (order: Order) => Promise<void>;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider = ({ children }: { children?: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('spookie_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Initial Data Fetch (Backend Simulation)
  useEffect(() => {
    const init = async () => {
      const dbProducts = await dbService.getProducts();
      if (dbProducts.length === 0) {
        await dbService.saveProducts(MOCK_PRODUCTS);
        setProducts(MOCK_PRODUCTS);
      } else {
        setProducts(dbProducts);
      }

      const dbOrders = await dbService.getOrders();
      setOrders(dbOrders);

      const dbUsers = await dbService.getUsers();
      if (dbUsers.length === 0) {
        await dbService.saveUser(INITIAL_ADMIN);
        setAllUsers([INITIAL_ADMIN]);
      } else {
        setAllUsers(dbUsers);
      }

      const savedCart = localStorage.getItem('spookie_cart');
      if (savedCart) setCart(JSON.parse(savedCart));

      setIsLoading(false);
    };
    init();
  }, []);

  useEffect(() => {
    localStorage.setItem('spookie_user', JSON.stringify(user));
    localStorage.setItem('spookie_cart', JSON.stringify(cart));
  }, [user, cart]);

  const login = (userData: User) => setUser(userData);
  const logout = () => {
    setUser(null);
    setCart([]);
  };

  const updateUser = async (updated: User) => {
    setUser(updated);
    await dbService.saveUser(updated);
    setAllUsers(prev => prev.map(u => u.id === updated.id ? updated : u));
  };

  const addToCart = (item: CartItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.productId === item.productId && i.selectedSize === item.selectedSize);
      if (existing) {
        return prev.map(i => 
          (i.productId === item.productId && i.selectedSize === item.selectedSize) 
            ? { ...i, quantity: i.quantity + item.quantity } 
            : i
        );
      }
      return [...prev, item];
    });
  };

  const removeFromCart = (productId: string, size: number) => {
    setCart(prev => prev.filter(i => !(i.productId === productId && i.selectedSize === size)));
  };

  const clearCart = () => setCart([]);

  const updateProduct = async (p: Product) => {
    const updated = products.map(item => item.id === p.id ? p : item);
    if (!products.find(item => item.id === p.id)) updated.push(p);
    setProducts(updated);
    await dbService.saveProducts(updated);
  };

  const deleteProduct = async (id: string) => {
    const updated = products.filter(p => p.id !== id);
    setProducts(updated);
    await dbService.saveProducts(updated);
  };

  const placeOrder = async (order: Order) => {
    await dbService.saveOrder(order);
    setOrders(prev => [order, ...prev]);
    clearCart();
  };

  const updateOrderStatus = async (orderId: string, status: Order['status']) => {
    const updated = orders.map(o => o.id === orderId ? { ...o, status } : o);
    setOrders(updated);
    localStorage.setItem('spookie_orders', JSON.stringify(updated));
  };

  return (
    <StoreContext.Provider value={{ 
      user, products, cart, orders, allUsers, isLoading,
      login, logout, updateUser, addToCart, removeFromCart, clearCart, 
      updateProduct, deleteProduct, placeOrder, updateOrderStatus 
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within a StoreProvider');
  return context;
};
