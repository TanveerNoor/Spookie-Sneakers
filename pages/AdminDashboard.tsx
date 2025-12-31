
import React, { useState } from 'react';
import { useStore } from '../store/StoreContext';
import { Product, UserRole } from '../types';

// Remove explicit React.FC typing to satisfy strict type checkers that may require children properties.
const AdminDashboard = () => {
  const { products, orders, allUsers, deleteProduct, updateProduct, updateOrderStatus } = useStore();
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders' | 'users'>('overview');
  
  // Product Edit Form State
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const stats = {
    revenue: orders.reduce((acc, o) => acc + o.total, 0),
    sales: orders.length,
    customers: allUsers.length,
    inventory: products.reduce((acc, p) => acc + p.stock, 0)
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      updateProduct(editingProduct);
      setEditingProduct(null);
    }
  };

  const handleAddNew = () => {
    setEditingProduct({
      id: Math.random().toString(36).substr(2, 9),
      name: '',
      brand: '',
      category: 'Lifestyle',
      price: 0,
      stock: 0,
      description: '',
      images: ['https://picsum.photos/600/600'],
      sizes: [7, 8, 9, 10, 11, 12]
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-heading font-black mb-12 uppercase italic text-spooky-accent">THE COMMAND CENTER</h1>
      
      <div className="flex flex-col md:flex-row gap-8">
        {/* Admin Nav */}
        <aside className="w-full md:w-64 space-y-2">
          <button onClick={() => setActiveTab('overview')} className={`w-full text-left px-6 py-4 rounded-xl font-bold flex items-center transition-all ${activeTab === 'overview' ? 'bg-spooky-accent text-black' : 'hover:bg-spooky-gray'}`}>
            <i className="fa-solid fa-chart-pie mr-4"></i> Overview
          </button>
          <button onClick={() => setActiveTab('products')} className={`w-full text-left px-6 py-4 rounded-xl font-bold flex items-center transition-all ${activeTab === 'products' ? 'bg-spooky-accent text-black' : 'hover:bg-spooky-gray'}`}>
            <i className="fa-solid fa-box mr-4"></i> Inventory
          </button>
          <button onClick={() => setActiveTab('orders')} className={`w-full text-left px-6 py-4 rounded-xl font-bold flex items-center transition-all ${activeTab === 'orders' ? 'bg-spooky-accent text-black' : 'hover:bg-spooky-gray'}`}>
            <i className="fa-solid fa-truck mr-4"></i> Sales History
          </button>
          <button onClick={() => setActiveTab('users')} className={`w-full text-left px-6 py-4 rounded-xl font-bold flex items-center transition-all ${activeTab === 'users' ? 'bg-spooky-accent text-black' : 'hover:bg-spooky-gray'}`}>
            <i className="fa-solid fa-users mr-4"></i> Disciples
          </button>
        </aside>

        {/* Admin Content */}
        <main className="flex-grow bg-spooky-gray/20 p-8 rounded-3xl border border-white/5">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-spooky-black p-6 rounded-2xl border border-spooky-purple/20">
                  <p className="text-gray-500 text-xs font-black uppercase mb-2">Total Revenue</p>
                  <p className="text-3xl font-heading font-bold text-spooky-purple">${stats.revenue.toFixed(0)}</p>
                </div>
                <div className="bg-spooky-black p-6 rounded-2xl border border-spooky-purple/20">
                  <p className="text-gray-500 text-xs font-black uppercase mb-2">Total Orders</p>
                  <p className="text-3xl font-heading font-bold">{stats.sales}</p>
                </div>
                <div className="bg-spooky-black p-6 rounded-2xl border border-spooky-purple/20">
                  <p className="text-gray-500 text-xs font-black uppercase mb-2">Total Users</p>
                  <p className="text-3xl font-heading font-bold">{stats.customers}</p>
                </div>
                <div className="bg-spooky-black p-6 rounded-2xl border border-spooky-purple/20">
                  <p className="text-gray-500 text-xs font-black uppercase mb-2">Items in Stock</p>
                  <p className="text-3xl font-heading font-bold">{stats.inventory}</p>
                </div>
              </div>
              
              <div className="bg-spooky-black p-8 rounded-2xl">
                <h3 className="text-xl font-bold mb-6">Recent Sales Activity</h3>
                <div className="space-y-4">
                  {orders.slice(0, 5).map(o => (
                    <div key={o.id} className="flex justify-between items-center py-3 border-b border-white/5 last:border-0">
                      <div>
                        <p className="font-bold">{o.id}</p>
                        <p className="text-xs text-gray-500">{new Date(o.createdAt).toLocaleDateString()}</p>
                      </div>
                      <span className={`text-[10px] font-black uppercase px-3 py-1 rounded-full ${o.status === 'delivered' ? 'bg-green-900/40 text-green-400' : 'bg-spooky-purple/20 text-spooky-purple'}`}>
                        {o.status}
                      </span>
                      <p className="font-black text-spooky-purple">${o.total.toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div className="space-y-8">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Manage Inventory</h2>
                <button onClick={handleAddNew} className="bg-spooky-accent text-black px-6 py-2 rounded-full font-bold text-sm">ADD NEW KICKS</button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-white/10 text-xs font-black text-gray-500 uppercase">
                      <th className="py-4 px-2">Kicks</th>
                      <th className="py-4">Brand</th>
                      <th className="py-4">Price</th>
                      <th className="py-4">Stock</th>
                      <th className="py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map(p => (
                      <tr key={p.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="py-4 px-2 flex items-center">
                          <img src={p.images[0]} className="w-10 h-10 rounded-lg object-cover mr-4" />
                          <span className="font-bold">{p.name}</span>
                        </td>
                        <td className="py-4 text-sm text-gray-400">{p.brand}</td>
                        <td className="py-4 font-bold text-spooky-purple">${p.price}</td>
                        <td className="py-4 font-mono text-sm">{p.stock}</td>
                        <td className="py-4 text-right space-x-2">
                          <button onClick={() => setEditingProduct(p)} className="p-2 hover:text-spooky-accent"><i className="fa-solid fa-pen-to-square"></i></button>
                          <button onClick={() => deleteProduct(p.id)} className="p-2 hover:text-red-500"><i className="fa-solid fa-trash"></i></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-8">
              <h2 className="text-2xl font-bold">Order Ledger</h2>
              <div className="space-y-4">
                {orders.map(o => (
                  <div key={o.id} className="bg-spooky-black p-6 rounded-2xl border border-white/5">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="font-black text-spooky-accent">{o.id}</h4>
                        <p className="text-xs text-gray-500">Ordered by Disicple ID: {o.userId}</p>
                      </div>
                      <select 
                        value={o.status}
                        onChange={(e) => updateOrderStatus(o.id, e.target.value as any)}
                        className="bg-spooky-gray border-none rounded-lg px-3 py-1 text-xs font-bold focus:ring-1 focus:ring-spooky-accent outline-none"
                      >
                        <option value="pending">PENDING</option>
                        <option value="shipped">SHIPPED</option>
                        <option value="delivered">DELIVERED</option>
                      </select>
                    </div>
                    <div className="text-sm text-gray-400">
                      {o.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between">
                          <span>{item.name} (Size {item.selectedSize}) x {item.quantity}</span>
                          <span>${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                      <div className="border-t border-white/5 mt-4 pt-2 flex justify-between font-bold text-white">
                        <span>TOTAL REVENUE</span>
                        <span className="text-spooky-purple">${o.total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="space-y-8">
              <h2 className="text-2xl font-bold">User Database</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {allUsers.map(u => (
                  <div key={u.id} className="bg-spooky-black p-4 rounded-2xl border border-white/5 flex items-center">
                    <img src={u.avatar} className="w-12 h-12 rounded-full mr-4 border border-spooky-purple/30" />
                    <div>
                      <p className="font-bold">{u.displayName}</p>
                      <p className="text-xs text-gray-500">{u.email}</p>
                      <span className={`text-[10px] font-black uppercase tracking-tighter ${u.role === UserRole.ADMIN ? 'text-spooky-accent' : 'text-spooky-purple'}`}>
                        {u.role}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Edit Modal */}
      {editingProduct && (
        <div className="fixed inset-0 z-[60] bg-black/80 flex items-center justify-center p-4">
          <div className="bg-spooky-gray w-full max-w-2xl rounded-3xl p-8 border border-spooky-accent/30 overflow-y-auto max-h-[90vh]">
            <h2 className="text-2xl font-black mb-6 uppercase tracking-tight">Modify Inventory Unit</h2>
            <form onSubmit={handleSaveProduct} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Product Title</label>
                <input required className="w-full bg-spooky-black border border-white/10 rounded-xl px-4 py-3" value={editingProduct.name} onChange={e => setEditingProduct({...editingProduct, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Brand</label>
                <input required className="w-full bg-spooky-black border border-white/10 rounded-xl px-4 py-3" value={editingProduct.brand} onChange={e => setEditingProduct({...editingProduct, brand: e.target.value})} />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Price ($)</label>
                <input required type="number" className="w-full bg-spooky-black border border-white/10 rounded-xl px-4 py-3" value={editingProduct.price} onChange={e => setEditingProduct({...editingProduct, price: Number(e.target.value)})} />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Initial Stock</label>
                <input required type="number" className="w-full bg-spooky-black border border-white/10 rounded-xl px-4 py-3" value={editingProduct.stock} onChange={e => setEditingProduct({...editingProduct, stock: Number(e.target.value)})} />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Category</label>
                <select className="w-full bg-spooky-black border border-white/10 rounded-xl px-4 py-3" value={editingProduct.category} onChange={e => setEditingProduct({...editingProduct, category: e.target.value})}>
                  <option>Performance</option>
                  <option>Lifestyle</option>
                  <option>Retro</option>
                  <option>Limited Edition</option>
                  <option>Skate</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Manifesto (Description)</label>
                <textarea className="w-full bg-spooky-black border border-white/10 rounded-xl px-4 py-3 h-24" value={editingProduct.description} onChange={e => setEditingProduct({...editingProduct, description: e.target.value})} />
              </div>
              <div className="md:col-span-2 flex justify-end space-x-4">
                <button type="button" onClick={() => setEditingProduct(null)} className="px-8 py-3 rounded-xl font-bold text-gray-400 hover:text-white transition-all">ABORT</button>
                <button type="submit" className="bg-spooky-accent text-black px-10 py-3 rounded-xl font-black uppercase">COMMIT CHANGES</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
