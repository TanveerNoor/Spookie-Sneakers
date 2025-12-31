
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/StoreContext';
import { paymentService } from '../services/paymentService';
import { Order } from '../types';

const Checkout: React.FC = () => {
  const { cart, products, placeOrder, user } = useStore();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  const [formData, setFormData] = useState({
    fullName: user?.displayName || '',
    email: user?.email || '',
    address: '',
    city: '',
    zipCode: '',
    cardNum: '',
    expiry: '',
    cvv: ''
  });

  const cartItems = cart.map(item => {
    const p = products.find(prod => prod.id === item.productId);
    return {
      ...item,
      price: p?.price || 0,
      name: p?.name || '',
      image: p?.images[0] || ''
    };
  });

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const total = subtotal + 15;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      alert("Please login to place an order!");
      navigate('/login');
      return;
    }

    setIsProcessing(true);

    // Call Backend Payment Service
    const payment = await paymentService.processPayment(total, formData);

    if (payment.success) {
      const newOrder: Order = {
        id: `ORD-${Math.random().toString(36).toUpperCase().substr(2, 6)}`,
        userId: user.id,
        items: cartItems as any,
        total,
        status: 'pending',
        paymentId: payment.transactionId,
        createdAt: new Date().toISOString(),
        shippingAddress: {
          fullName: formData.fullName,
          address: formData.address,
          city: formData.city,
          zipCode: formData.zipCode
        }
      };

      await placeOrder(newOrder);
      setIsProcessing(false);
      alert("Order successfully placed! Payment Authorized.");
      navigate('/');
    } else {
      setIsProcessing(false);
      alert(`Payment Failed: ${payment.error}`);
    }
  };

  if (isProcessing) {
    return (
      <div className="fixed inset-0 z-[100] bg-spooky-black flex flex-col items-center justify-center text-center px-4">
        <div className="relative mb-12">
          <div className="w-24 h-24 border-4 border-spooky-purple/20 border-t-spooky-purple rounded-full animate-spin"></div>
          <i className="fa-solid fa-shield-halved absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-spooky-purple text-2xl"></i>
        </div>
        <h2 className="text-3xl font-heading font-black mb-4 uppercase tracking-tighter">SECURELY PROCESSING...</h2>
        <p className="text-gray-400 max-w-sm">We're verifying your transaction with the spectral banking vault. Please do not close this window.</p>
        <div className="mt-12 flex items-center space-x-4 text-[10px] text-gray-500 font-bold tracking-widest uppercase">
          <span className="flex items-center"><i className="fa-solid fa-lock mr-2"></i> SSL ENCRYPTED</span>
          <span className="flex items-center"><i className="fa-solid fa-check-double mr-2"></i> PCI COMPLIANT</span>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-heading font-black mb-12 uppercase text-center italic">FINISH THE SOUL TRANSITION</h1>
      
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div>
            <h3 className="text-xl font-bold mb-6 flex items-center text-spooky-purple">
              <span className="w-8 h-8 rounded-full bg-spooky-purple text-white flex items-center justify-center text-sm mr-3">1</span>
              SHIPPING INFO
            </h3>
            <div className="space-y-4">
              <input required type="text" placeholder="Full Name" className="w-full bg-spooky-gray border border-white/5 rounded-xl px-4 py-3 focus:ring-1 focus:ring-spooky-purple outline-none text-white" 
                value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} />
              <input required type="email" placeholder="Email" className="w-full bg-spooky-gray border border-white/5 rounded-xl px-4 py-3 focus:ring-1 focus:ring-spooky-purple outline-none text-white" 
                value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
              <input required type="text" placeholder="Address" className="w-full bg-spooky-gray border border-white/5 rounded-xl px-4 py-3 focus:ring-1 focus:ring-spooky-purple outline-none text-white" 
                value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
              <div className="grid grid-cols-2 gap-4">
                <input required type="text" placeholder="City" className="w-full bg-spooky-gray border border-white/5 rounded-xl px-4 py-3 focus:ring-1 focus:ring-spooky-purple outline-none text-white" 
                  value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} />
                <input required type="text" placeholder="Zip Code" className="w-full bg-spooky-gray border border-white/5 rounded-xl px-4 py-3 focus:ring-1 focus:ring-spooky-purple outline-none text-white" 
                  value={formData.zipCode} onChange={e => setFormData({...formData, zipCode: e.target.value})} />
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6 flex items-center text-spooky-purple">
              <span className="w-8 h-8 rounded-full bg-spooky-purple text-white flex items-center justify-center text-sm mr-3">2</span>
              SECURE PAYMENT
            </h3>
            <div className="space-y-4">
              <input required type="text" placeholder="Card Number (16 digits)" className="w-full bg-spooky-gray border border-white/5 rounded-xl px-4 py-3 focus:ring-1 focus:ring-spooky-purple outline-none text-white" 
                value={formData.cardNum} onChange={e => setFormData({...formData, cardNum: e.target.value})} />
              <div className="grid grid-cols-2 gap-4">
                <input required type="text" placeholder="MM/YY" className="w-full bg-spooky-gray border border-white/5 rounded-xl px-4 py-3 focus:ring-1 focus:ring-spooky-purple outline-none text-white" 
                  value={formData.expiry} onChange={e => setFormData({...formData, expiry: e.target.value})} />
                <input required type="text" placeholder="CVV" className="w-full bg-spooky-gray border border-white/5 rounded-xl px-4 py-3 focus:ring-1 focus:ring-spooky-purple outline-none text-white" 
                  value={formData.cvv} onChange={e => setFormData({...formData, cvv: e.target.value})} />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-spooky-gray p-8 rounded-3xl h-fit border border-spooky-purple/10">
          <h2 className="text-2xl font-heading font-bold mb-8">YOUR ORDER</h2>
          <div className="space-y-4 mb-8 max-h-60 overflow-y-auto pr-2">
            {cartItems.map(item => (
              <div key={`${item.productId}-${item.selectedSize}`} className="flex justify-between items-center">
                <div className="flex items-center">
                  <img src={item.image} className="w-12 h-12 rounded object-cover mr-3" />
                  <div>
                    <p className="text-sm font-bold truncate w-32">{item.name}</p>
                    <p className="text-xs text-gray-500">Size: {item.selectedSize} x {item.quantity}</p>
                  </div>
                </div>
                <span className="font-bold text-sm">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="space-y-2 border-t border-white/5 pt-4 text-sm">
            <div className="flex justify-between font-black text-xl text-spooky-purple mt-4">
              <span>TOTAL</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
          <button type="submit" className="w-full mt-8 bg-spooky-purple hover:bg-spooky-accent text-white py-4 rounded-full font-black text-lg transition-all uppercase">
            AUTHORIZE TRANSACTION
          </button>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
