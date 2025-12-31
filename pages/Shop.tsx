
import React, { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useStore } from '../store/StoreContext';
import { CATEGORIES } from '../constants';

const Shop: React.FC = () => {
  const { products } = useStore();
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState(500);
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.brand.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesPrice = p.price <= priceRange;
      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [products, searchQuery, selectedCategory, priceRange]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 space-y-10">
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">CATEGORIES</h3>
            <div className="space-y-2">
              <button 
                onClick={() => setSelectedCategory('All')}
                className={`block w-full text-left px-4 py-2 rounded-lg text-sm transition-all ${selectedCategory === 'All' ? 'bg-spooky-purple text-white font-bold' : 'hover:bg-spooky-gray'}`}
              >
                All Categories
              </button>
              {CATEGORIES.map(cat => (
                <button 
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`block w-full text-left px-4 py-2 rounded-lg text-sm transition-all ${selectedCategory === cat.name ? 'bg-spooky-purple text-white font-bold' : 'hover:bg-spooky-gray'}`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading font-bold text-lg mb-4">PRICE RANGE</h3>
            <input 
              type="range" 
              min="0" 
              max="1000" 
              step="10" 
              value={priceRange} 
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full accent-spooky-purple"
            />
            <div className="flex justify-between mt-2 text-xs font-bold text-gray-400">
              <span>$0</span>
              <span>${priceRange}</span>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <main className="flex-grow">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
            <h2 className="text-3xl font-heading font-black tracking-tight uppercase">SHOP THE VAULT ({filteredProducts.length})</h2>
            <div className="relative w-full sm:w-auto">
              <input 
                type="text" 
                placeholder="Search kicks..." 
                className="bg-spooky-gray border border-white/10 rounded-full px-6 py-2 pl-12 focus:ring-2 focus:ring-spooky-purple outline-none w-full"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <i className="fa-solid fa-magnifying-glass absolute left-5 top-1/2 -translate-y-1/2 text-gray-500"></i>
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map(product => (
                <div key={product.id} className="group bg-spooky-gray/40 rounded-3xl p-4 border border-white/5 hover:border-spooky-purple/30 transition-all flex flex-col">
                  <Link to={`/product/${product.id}`} className="block aspect-square rounded-2xl overflow-hidden mb-6">
                    <img 
                      src={product.images[0]} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                  </Link>
                  <div className="flex-grow">
                    <span className="text-[10px] tracking-widest uppercase text-spooky-purple font-bold mb-1 block">{product.category}</span>
                    <h3 className="font-bold text-xl mb-1">{product.name}</h3>
                    <p className="text-gray-400 text-sm mb-4">{product.brand}</p>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-white/5">
                    <p className="text-xl font-heading font-black">${product.price}</p>
                    <Link to={`/product/${product.id}`} className="bg-spooky-purple text-white px-6 py-2 rounded-full font-bold text-sm hover:bg-spooky-accent transition-all">
                      VIEW
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-spooky-gray/20 rounded-3xl border-2 border-dashed border-spooky-gray">
              <i className="fa-solid fa-ghost text-5xl text-spooky-gray mb-4"></i>
              <h3 className="text-2xl font-bold mb-2">No Kicks Found</h3>
              <p className="text-gray-400">Maybe search for something else in the afterlife?</p>
              <button 
                onClick={() => { setSearchQuery(''); setSelectedCategory('All'); setPriceRange(500); }}
                className="mt-6 text-spooky-purple font-bold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Shop;
