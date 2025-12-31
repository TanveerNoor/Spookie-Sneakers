
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../store/StoreContext';
import { UserRole } from '../types';

const Navbar: React.FC = () => {
  const { user, cart, logout } = useStore();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 bg-spooky-black/80 backdrop-blur-md border-b border-spooky-gray shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-spooky-purple rounded-lg flex items-center justify-center rotate-12 group-hover:rotate-0 transition-all">
              <i className="fa-solid fa-ghost text-white text-xl"></i>
            </div>
            <span className="font-heading font-extrabold text-2xl tracking-tighter text-spooky-ghost">
              SPOOKIE<span className="text-spooky-purple">SNEAKS</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/shop" className="text-sm font-medium hover:text-spooky-purple transition-colors">SHOP</Link>
            <Link to="/categories" className="text-sm font-medium hover:text-spooky-purple transition-colors">COLLECTIONS</Link>
            {user?.role === UserRole.ADMIN && (
              <Link to="/admin" className="text-sm font-bold text-spooky-accent px-3 py-1 border border-spooky-accent rounded-full hover:bg-spooky-accent hover:text-black transition-all">ADMIN PANEL</Link>
            )}
          </div>

          <div className="flex items-center space-x-5">
            <Link to="/cart" className="relative p-2 text-spooky-ghost hover:text-spooky-purple transition-colors">
              <i className="fa-solid fa-cart-shopping text-xl"></i>
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-spooky-accent text-spooky-black text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center space-x-4">
                <img src={user.avatar} alt="Avatar" className="w-8 h-8 rounded-full border border-spooky-purple" />
                <button onClick={() => { logout(); navigate('/'); }} className="text-xs uppercase tracking-widest font-bold hover:text-red-500 transition-colors">Logout</button>
              </div>
            ) : (
              <Link to="/login" className="bg-spooky-ghost text-spooky-black px-5 py-2 rounded-full font-bold text-sm hover:bg-spooky-purple hover:text-white transition-all">
                SIGN IN
              </Link>
            )}

            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2">
              <i className={`fa-solid ${isMenuOpen ? 'fa-xmark' : 'fa-bars'} text-2xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden bg-spooky-gray border-t border-spooky-black p-6 space-y-4 animate-in slide-in-from-top duration-300">
          <Link to="/shop" onClick={() => setIsMenuOpen(false)} className="block text-lg font-medium">Shop All</Link>
          <Link to="/categories" onClick={() => setIsMenuOpen(false)} className="block text-lg font-medium">Collections</Link>
          {user?.role === UserRole.ADMIN && (
            <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="block text-lg font-bold text-spooky-accent">Admin Dashboard</Link>
          )}
          {!user && (
            <Link to="/login" onClick={() => setIsMenuOpen(false)} className="block text-lg font-bold text-spooky-purple">Login / Register</Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
