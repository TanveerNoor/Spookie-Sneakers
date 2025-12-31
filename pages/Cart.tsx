
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../store/StoreContext';

const Cart: React.FC = () => {
  const { cart, products, removeFromCart } = useStore();
  const navigate = useNavigate();

  const cartItems = cart.map(item => {
    const p = products.find(prod => prod.id === item.productId);
    return {
      ...item,
      details: p
    };
  }).filter(item => item.details !== undefined);

  const subtotal = cartItems.reduce((acc, item) => acc + (item.details!.price * item.quantity), 0);
  const shipping = subtotal > 0 ? 15.00 : 0;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <i className="fa-solid fa-box-open text-7xl text-spooky-gray mb-6"></i>
        <h2 className="text-4xl font-heading font-black mb-4">YOUR BOX IS EMPTY.</h2>
        <p className="text-gray-400 mb-10">Don't let your style fade into the background.</p>
        <Link to="/shop" className="bg-spooky-purple text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-spooky-accent transition-all">
          GO SHOPPING
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 md:py-20">
      <h1 className="text-5xl font-heading font-black mb-12 uppercase italic">SHOPPING CART</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Item List */}
        <div className="lg:col-span-2 space-y-8">
          {cartItems.map((item, idx) => (
            <div key={`${item.productId}-${item.selectedSize}`} className="flex items-center space-x-6 bg-spooky-gray/20 p-6 rounded-3xl border border-white/5">
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden bg-spooky-gray flex-shrink-0">
                <img src={item.details?.images[0]} alt={item.details?.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold">{item.details?.name}</h3>
                    <p className="text-gray-400 text-sm">{item.details?.brand} | Size: {item.selectedSize}</p>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.productId, item.selectedSize)}
                    className="text-gray-500 hover:text-red-500 transition-colors"
                  >
                    <i className="fa-solid fa-trash-can"></i>
                  </button>
                </div>
                <div className="flex justify-between items-center mt-6">
                  <div className="flex items-center bg-spooky-black rounded-lg px-3 py-1">
                    <span className="text-sm font-bold">Qty: {item.quantity}</span>
                  </div>
                  <p className="text-xl font-heading font-black text-spooky-purple">${(item.details!.price * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-spooky-gray p-8 rounded-3xl border border-spooky-purple/10 sticky top-28">
            <h2 className="text-2xl font-heading font-bold mb-8 uppercase">Order Summary</h2>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Shipping</span>
                <span>${shipping.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Estimated Tax</span>
                <span>$0.00</span>
              </div>
              <div className="h-px bg-white/5 my-4"></div>
              <div className="flex justify-between text-xl font-heading font-black">
                <span>TOTAL</span>
                <span className="text-spooky-purple">${total.toFixed(2)}</span>
              </div>
            </div>
            <button 
              onClick={() => navigate('/checkout')}
              className="w-full bg-spooky-purple hover:bg-spooky-accent text-white py-4 rounded-full font-black text-xl transition-all shadow-xl shadow-spooky-purple/20 uppercase"
            >
              Checkout Now
            </button>
            <p className="text-center text-[10px] text-gray-500 mt-6 uppercase tracking-widest font-bold">Secure payment processing guaranteed</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
