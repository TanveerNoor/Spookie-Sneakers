
import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../store/StoreContext';
import { CATEGORIES } from '../constants';

const Home: React.FC = () => {
  const { products } = useStore();
  const featured = products.filter(p => p.isFeatured).slice(0, 4);

  return (
    <div className="space-y-24 pb-20 overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=1920&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-30 grayscale transition-transform duration-[10s] hover:scale-110"
            alt="Hero Background"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-spooky-black via-spooky-black/60 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl animate-in fade-in slide-in-from-left-8 duration-1000">
            <h1 className="font-heading font-black text-6xl md:text-8xl tracking-tighter leading-none mb-6">
              WALK THE <br/>
              <span className="text-spooky-purple drop-shadow-[0_0_15px_rgba(139,92,246,0.3)]">SHADOWS.</span>
            </h1>
            <p className="text-xl text-gray-300 mb-10 font-light max-w-lg leading-relaxed">
              Unlock a new dimension of style. Spookie Sneakers brings you the most elusive drops from the Jordan and Nike vaults.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
              <Link to="/shop" className="bg-spooky-purple text-white px-10 py-5 rounded-full font-bold text-lg hover:scale-105 hover:bg-spooky-accent hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] transition-all text-center uppercase tracking-widest">
                SHOP NOW
              </Link>
              <Link to="/categories" className="border border-white/20 backdrop-blur-md px-10 py-5 rounded-full font-bold text-lg hover:bg-white/10 transition-all text-center uppercase tracking-widest">
                EXPLORE VAULT
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Drops */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-spooky-purple font-black tracking-[0.3em] text-xs uppercase mb-2 block">Available Now</span>
            <h2 className="text-4xl font-heading font-black tracking-tight">FEATURED DROPS</h2>
          </div>
          <Link to="/shop" className="text-spooky-purple font-bold hover:underline tracking-widest text-sm">VIEW ALL DROPS &rarr;</Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featured.map(product => (
            <Link to={`/product/${product.id}`} key={product.id} className="group">
              <div className="bg-spooky-gray rounded-[2.5rem] overflow-hidden aspect-square relative mb-6 border border-white/5 transition-all group-hover:border-spooky-purple/40">
                <img 
                  src={product.images[0]} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                   <span className="text-white font-black text-xs tracking-widest uppercase border-b-2 border-spooky-purple pb-1">Quick View</span>
                </div>
                <div className="absolute top-6 right-6 bg-spooky-black/90 px-3 py-1 rounded-full text-[10px] font-black border border-spooky-purple/50 tracking-[0.2em] text-spooky-ghost">
                  {product.brand.toUpperCase()}
                </div>
              </div>
              <h3 className="font-bold text-lg mb-1 truncate group-hover:text-spooky-purple transition-colors">{product.name}</h3>
              <p className="text-gray-500 text-[10px] mb-2 uppercase tracking-[0.2em] font-black">{product.brand}</p>
              <p className="text-spooky-purple font-black text-xl tracking-tighter">${product.price}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Branding / Stats Banner */}
      <section className="bg-spooky-gray/30 py-16 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-3xl font-heading font-black text-white">100%</p>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">AUTHENTIC</p>
          </div>
          <div>
            <p className="text-3xl font-heading font-black text-white">24/7</p>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">SUPPORT</p>
          </div>
          <div>
            <p className="text-3xl font-heading font-black text-white">WORLD</p>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">SHIPPING</p>
          </div>
          <div>
            <p className="text-3xl font-heading font-black text-white">ELITE</p>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">COMMUNITY</p>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-heading font-black mb-16 tracking-[0.5em] text-gray-500">THE VAULTS</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {CATEGORIES.map(cat => (
            <Link 
              to={`/shop?category=${cat.name}`} 
              key={cat.id} 
              className="bg-spooky-black p-10 rounded-3xl border border-white/5 hover:border-spooky-purple/50 hover:bg-spooky-purple/5 transition-all text-center group"
            >
              <div className="w-16 h-16 mx-auto bg-spooky-gray rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all">
                <i className={`fa-solid ${cat.icon} text-spooky-purple text-2xl`}></i>
              </div>
              <span className="font-black text-xs tracking-[0.2em] text-gray-400 group-hover:text-spooky-ghost">{cat.name.toUpperCase()}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
