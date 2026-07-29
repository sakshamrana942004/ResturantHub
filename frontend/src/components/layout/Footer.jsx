import React from 'react';
import { Utensils, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-slate-800/60 bg-slate-950/80 light:bg-slate-50 light:border-slate-200 py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-gradient-to-tr from-brand-600 to-pink-500 text-white shadow-glow">
                <Utensils className="w-4 h-4" />
              </div>
              <span className="text-lg font-bold text-white light:text-slate-900">
                Restaurant<span className="text-brand-500">Hub</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 light:text-slate-600">
              Complete Restaurant Ordering & Management SaaS with instant digital QR menu, online ordering, and AI features.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-200 light:text-slate-800 uppercase tracking-wider mb-3">Product</h4>
            <ul className="space-y-2 text-sm text-slate-400 light:text-slate-600">
              <li><a href="#features" className="hover:text-white transition-colors">Digital QR Menu</a></li>
              <li><a href="#ordering" className="hover:text-white transition-colors">WhatsApp Orders</a></li>
              <li><a href="#ai" className="hover:text-white transition-colors">AI Menu Generator</a></li>
              <li><a href="#analytics" className="hover:text-white transition-colors">Analytics Dashboard</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-200 light:text-slate-800 uppercase tracking-wider mb-3">Company</h4>
            <ul className="space-y-2 text-sm text-slate-400 light:text-slate-600">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-200 light:text-slate-800 uppercase tracking-wider mb-3">Connect</h4>
            <p className="text-sm text-slate-400 light:text-slate-600 mb-3">
              Join hundreds of restaurant owners scaling their business with RestaurantHub.
            </p>
            <div className="text-xs text-brand-400 font-mono">
              Status: All Systems Operational
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-800/40 light:border-slate-200 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} RestaurantHub SaaS. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for Modern Restaurants
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
