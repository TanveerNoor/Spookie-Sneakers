
import { User, UserRole } from '../types';
import { dbService } from './dbService';

export const authService = {
  async register(email: string): Promise<User> {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      displayName: email.split('@')[0],
      role: email.startsWith('admin') ? UserRole.ADMIN : UserRole.CUSTOMER,
      isActive: true,
      isEmailVerified: false, // Must verify email
      avatar: `https://i.pravatar.cc/150?u=${email}`,
      createdAt: new Date().toISOString()
    };
    await dbService.saveUser(newUser);
    return newUser;
  },

  async verifyEmail(userId: string): Promise<void> {
    const users = await dbService.getUsers();
    const user = users.find(u => u.id === userId);
    if (user) {
      user.isEmailVerified = true;
      await dbService.saveUser(user);
    }
  }
};
