
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-spooky-black border-t border-spooky-gray pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-spooky-purple rounded-lg flex items-center justify-center rotate-12">
                <i className="fa-solid fa-ghost text-white"></i>
              </div>
              <span className="font-heading font-extrabold text-xl tracking-tighter text-spooky-ghost">
                SPOOKIE<span className="text-spooky-purple">SNEAKS</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Step into the darkness with the most exclusive footwear on the planet. Elite drops for elite souls.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-spooky-ghost mb-6">SHOP</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/shop" className="hover:text-spooky-purple transition-colors">All Sneakers</Link></li>
              <li><Link to="/shop?category=Performance" className="hover:text-spooky-purple transition-colors">Performance</Link></li>
              <li><Link to="/shop?category=Limited Edition" className="hover:text-spooky-purple transition-colors">Limited Drops</Link></li>
              <li><Link to="/shop?category=Retro" className="hover:text-spooky-purple transition-colors">Retro Vault</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-spooky-ghost mb-6">HELP</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="#" className="hover:text-spooky-purple transition-colors">Order Status</Link></li>
              <li><Link to="#" className="hover:text-spooky-purple transition-colors">Shipping & Delivery</Link></li>
              <li><Link to="#" className="hover:text-spooky-purple transition-colors">Returns</Link></li>
              <li><Link to="#" className="hover:text-spooky-purple transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-spooky-ghost mb-6">JOIN THE CULT</h4>
            <p className="text-sm text-gray-400 mb-4">Get early access to drops and exclusive offers.</p>
            <div className="flex">
              <input type="email" placeholder="Email Address" className="bg-spooky-gray border-none rounded-l-lg px-4 py-2 text-sm w-full focus:ring-1 focus:ring-spooky-purple outline-none" />
              <button className="bg-spooky-purple px-4 py-2 rounded-r-lg font-bold text-sm">JOIN</button>
            </div>
          </div>
        </div>

        <div className="border-t border-spooky-gray pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>© 2024 Spookie Sneakers. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors"><i className="fa-brands fa-instagram text-lg"></i></a>
            <a href="#" className="hover:text-white transition-colors"><i className="fa-brands fa-twitter text-lg"></i></a>
            <a href="#" className="hover:text-white transition-colors"><i className="fa-brands fa-tiktok text-lg"></i></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
