
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useStore } from '../store/StoreContext';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { products, addToCart } = useStore();
  
  const product = products.find(p => p.id === id);
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [activeImg, setActiveImg] = useState(0);

  if (!product) {
    return <div className="p-20 text-center">Spectral error: Product not found.</div>;
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size first!");
      return;
    }
    addToCart({
      productId: product.id,
      quantity,
      selectedSize
    });
    alert("Added to cart successfully!");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Images */}
        <div className="space-y-4">
          <div className="aspect-square rounded-3xl overflow-hidden bg-spooky-gray relative">
            <img src={product.images[activeImg]} alt={product.name} className="w-full h-full object-cover" />
            {product.isFeatured && (
              <div className="absolute top-6 left-6 bg-spooky-accent text-black font-black px-4 py-1 rounded-full text-xs uppercase italic">
                Highly Coveted
              </div>
            )}
          </div>
          <div className="flex space-x-4">
            {product.images.map((img, idx) => (
              <button 
                key={idx} 
                onClick={() => setActiveImg(idx)}
                className={`w-24 h-24 rounded-xl overflow-hidden border-2 transition-all ${activeImg === idx ? 'border-spooky-purple' : 'border-transparent opacity-50'}`}
              >
                <img src={img} alt="Product view" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="space-y-8">
          <div>
            <span className="text-spooky-purple font-black tracking-widest text-sm uppercase">{product.brand}</span>
            <h1 className="text-5xl font-heading font-black mt-2 mb-4 leading-none uppercase">{product.name}</h1>
            <p className="text-4xl font-heading font-black text-white/90">${product.price}</p>
          </div>

          <p className="text-gray-400 text-lg leading-relaxed">
            {product.description}
          </p>

          <div className="space-y-4">
            <h3 className="font-bold text-sm tracking-widest uppercase">Select Size (US Men)</h3>
            <div className="grid grid-cols-4 md:grid-cols-6 gap-2">
              {product.sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`py-3 rounded-lg font-bold transition-all border ${selectedSize === size ? 'bg-spooky-purple border-spooky-purple text-white' : 'bg-transparent border-white/10 hover:border-white/40'}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-6 pt-6">
            <div className="flex items-center bg-spooky-gray rounded-full px-4 py-2">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 hover:text-spooky-purple transition-colors"><i className="fa-solid fa-minus"></i></button>
              <span className="w-12 text-center font-bold text-lg">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="p-2 hover:text-spooky-purple transition-colors"><i className="fa-solid fa-plus"></i></button>
            </div>
            <button 
              onClick={handleAddToCart}
              className="flex-grow bg-spooky-purple hover:bg-spooky-accent text-white py-4 rounded-full font-black text-xl transition-all shadow-xl shadow-spooky-purple/20 uppercase"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
