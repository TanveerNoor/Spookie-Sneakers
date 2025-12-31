
import { Product, Order, User } from '../types';

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const dbService = {
  async getProducts(): Promise<Product[]> {
    await sleep(300);
    const data = localStorage.getItem('spookie_products');
    return data ? JSON.parse(data) : [];
  },

  async saveProducts(products: Product[]) {
    await sleep(200);
    localStorage.setItem('spookie_products', JSON.stringify(products));
  },

  async getOrders(): Promise<Order[]> {
    await sleep(400);
    const data = localStorage.getItem('spookie_orders');
    return data ? JSON.parse(data) : [];
  },

  async saveOrder(order: Order) {
    await sleep(600);
    const orders = await this.getOrders();
    const updated = [order, ...orders];
    localStorage.setItem('spookie_orders', JSON.stringify(updated));
  },

  async getUsers(): Promise<User[]> {
    await sleep(300);
    const data = localStorage.getItem('spookie_all_users');
    return data ? JSON.parse(data) : [];
  },

  async saveUser(user: User) {
    const users = await this.getUsers();
    const existingIdx = users.findIndex(u => u.id === user.id);
    if (existingIdx > -1) {
      users[existingIdx] = user;
    } else {
      users.push(user);
    }
    localStorage.setItem('spookie_all_users', JSON.stringify(users));
  }
};
