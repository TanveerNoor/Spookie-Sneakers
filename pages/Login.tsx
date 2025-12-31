
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/StoreContext';
import { authService } from '../services/authService';
import { UserRole } from '../types';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [verificationPending, setVerificationPending] = useState(false);
  const [tempUser, setTempUser] = useState<any>(null);
  const { login, updateUser } = useStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isRegister) {
      const user = await authService.register(email);
      setTempUser(user);
      setVerificationPending(true);
    } else {
      // Mock login - check if exists in allUsers or just create
      const role = email.startsWith('admin') ? UserRole.ADMIN : UserRole.CUSTOMER;
      login({
        id: Math.random().toString(36).substr(2, 9),
        email,
        displayName: email.split('@')[0],
        role,
        isActive: true,
        isEmailVerified: true, // Existing users are verified in this mock
        avatar: `https://i.pravatar.cc/150?u=${email}`,
        createdAt: new Date().toISOString()
      });
      navigate(role === UserRole.ADMIN ? '/admin' : '/');
    }
  };

  const handleSimulateVerify = async () => {
    if (tempUser) {
      await authService.verifyEmail(tempUser.id);
      login({ ...tempUser, isEmailVerified: true });
      navigate('/');
    }
  };

  if (verificationPending) {
    return (
      <div className="max-w-md mx-auto py-24 px-4 text-center">
        <div className="bg-spooky-gray p-10 rounded-3xl border border-spooky-purple/20">
          <i className="fa-solid fa-envelope-open-text text-spooky-purple text-6xl mb-6"></i>
          <h2 className="text-2xl font-heading font-bold mb-4 uppercase">Verify Your Soul</h2>
          <p className="text-gray-400 mb-8">We've sent a spectral verification link to <strong>{tempUser?.email}</strong>. Please check your inbox.</p>
          <button 
            onClick={handleSimulateVerify}
            className="w-full bg-spooky-purple hover:bg-spooky-accent text-white py-4 rounded-xl font-black transition-all mb-4"
          >
            SIMULATE EMAIL CLICK
          </button>
          <button onClick={() => setVerificationPending(false)} className="text-xs text-gray-500 uppercase font-bold hover:text-white">Back to login</button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto py-24 px-4">
      <div className="bg-spooky-gray p-10 rounded-3xl border border-spooky-purple/20 shadow-2xl">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-spooky-purple rounded-2xl flex items-center justify-center rotate-12 mx-auto mb-6 shadow-lg shadow-spooky-purple/40">
            <i className="fa-solid fa-ghost text-white text-3xl"></i>
          </div>
          <h1 className="text-3xl font-heading font-black mb-2 uppercase">{isRegister ? 'JOIN THE GHOSTS' : 'RE-ENTRY'}</h1>
          <p className="text-gray-400">Step back into the elite sneaker realm.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-black uppercase tracking-widest mb-2 text-gray-500">Spectral Identifier (Email)</label>
            <input 
              required
              type="email" 
              className="w-full bg-spooky-black border border-white/5 rounded-xl px-5 py-4 focus:ring-1 focus:ring-spooky-purple outline-none transition-all text-white"
              placeholder="phantom@sneaks.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-black uppercase tracking-widest mb-2 text-gray-500">Access Key (Password)</label>
            <input 
              required
              type="password" 
              className="w-full bg-spooky-black border border-white/5 rounded-xl px-5 py-4 focus:ring-1 focus:ring-spooky-purple outline-none transition-all text-white"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="w-full bg-spooky-purple hover:bg-spooky-accent text-white py-4 rounded-xl font-black text-lg transition-all shadow-lg shadow-spooky-purple/10 uppercase">
            {isRegister ? 'INITIALIZE SOUL' : 'AUTHORIZE'}
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-white/5 text-center">
          <button 
            onClick={() => setIsRegister(!isRegister)}
            className="text-sm font-bold text-gray-400 hover:text-spooky-purple transition-colors"
          >
            {isRegister ? 'ALREADY A MEMBER? LOGIN' : 'NEW SOUL? CREATE ACCOUNT'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
