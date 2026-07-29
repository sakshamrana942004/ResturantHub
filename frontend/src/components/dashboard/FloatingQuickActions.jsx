import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, UtensilsCrossed, Layers, QrCode, ShoppingBag, BarChart3, Bell, X, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const FloatingQuickActions = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const actions = [
    { label: 'Add Food', icon: UtensilsCrossed, path: '/admin/menu', color: 'from-purple-600 to-indigo-600' },
    { label: 'Add Category', icon: Layers, path: '/admin/categories', color: 'from-[#7C3AED] to-[#A855F7]' },
    { label: 'Generate QR', icon: QrCode, path: '/admin/qr-code', color: 'from-pink-600 to-rose-500' },
    { label: 'View Pipeline', icon: ShoppingBag, path: '/admin/orders', color: 'from-emerald-600 to-teal-500' },
    { label: 'Sales Report', icon: BarChart3, path: '/admin/analytics', color: 'from-blue-600 to-cyan-500' }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="mb-3 space-y-2 flex flex-col items-end"
          >
            {actions.map((act, i) => {
              const Icon = act.icon;
              return (
                <button
                  key={i}
                  onClick={() => { navigate(act.path); setIsOpen(false); }}
                  className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-gradient-to-r ${act.color} text-white text-xs font-bold shadow-glow hover:brightness-110 transition-all border border-white/20`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{act.label}</span>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#7C3AED] to-[#A855F7] text-white flex items-center justify-center shadow-glow border border-white/20 transition-transform"
        title="Quick Actions Floating Panel"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Zap className="w-6 h-6 fill-current animate-pulse" />}
      </motion.button>
    </div>
  );
};

export default FloatingQuickActions;
