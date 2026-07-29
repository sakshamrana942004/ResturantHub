import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Plus, Minus, Flame, ShoppingBag, CheckCircle2 } from 'lucide-react';
import Button from '../common/Button';
import { useCart } from '../../context/CartContext';

const ItemDetailModal = ({ item, isOpen, onClose, currency = '$' }) => {
  const [quantity, setQuantity] = useState(1);
  const [instructions, setInstructions] = useState('');
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const { addToCart } = useCart();

  if (!isOpen || !item) return null;

  const handleAdd = () => {
    addToCart(item, quantity, instructions);
    onClose();
  };

  const currentPrice = item.discountPrice > 0 ? item.discountPrice : item.price;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-lg p-6 sm:p-8 rounded-3xl glass-card border border-white/10 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between">
          <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${item.isVeg ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'}`}>
            {item.isVeg ? '🟢 Vegetarian' : '🔴 Non-Vegetarian'}
          </span>
          <button onClick={onClose} className="p-2 rounded-xl text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Gallery Image Display */}
        <div className="space-y-2">
          <div className="h-56 w-full rounded-2xl overflow-hidden bg-slate-900 border border-slate-800">
            <img
              src={item.images[activeImageIndex] || item.images[0] || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500&q=80'}
              alt={item.name}
              className="w-full h-full object-cover"
            />
          </div>
          {item.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {item.images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt="Thumb"
                  onClick={() => setActiveImageIndex(i)}
                  className={`w-14 h-14 rounded-xl object-cover cursor-pointer border ${activeImageIndex === i ? 'border-brand-500 ring-2 ring-brand-500/40' : 'border-slate-800 opacity-60'}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-extrabold text-white">{item.name}</h3>
            <span className="text-lg font-extrabold text-brand-400">
              {currency}{currentPrice.toFixed(2)}
            </span>
          </div>

          <p className="text-sm text-slate-300 leading-relaxed font-medium">
            {item.description || 'Prepared fresh with high-quality ingredients.'}
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            <span className="px-2.5 py-1 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-amber-300 flex items-center gap-1">
              <Flame className="w-3.5 h-3.5" /> Spicy: {item.spicyLevel}
            </span>
            {item.tags?.map((t, i) => (
              <span key={i} className="px-2.5 py-1 rounded-xl bg-brand-500/10 text-brand-300 text-xs font-semibold border border-brand-500/20">
                #{t}
              </span>
            ))}
          </div>
        </div>

        {/* Special Instructions */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
            Special Instructions / Customizations
          </label>
          <textarea
            rows={2}
            placeholder="e.g. Extra sauce, no onions, mild spicy..."
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            className="w-full p-3 rounded-xl glass-input text-xs text-white placeholder-slate-400 resize-none"
          />
        </div>

        {/* Quantity Controls & Add Button */}
        <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-800">
          <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 rounded-2xl p-1.5">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="p-2 rounded-xl text-slate-300 hover:bg-slate-800"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="text-sm font-extrabold text-white w-6 text-center">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="p-2 rounded-xl text-slate-300 hover:bg-slate-800"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <Button
            onClick={handleAdd}
            variant="primary"
            size="md"
            icon={ShoppingBag}
            className="flex-1 shadow-glow"
          >
            Add to Order • {currency}{(currentPrice * quantity).toFixed(2)}
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export default ItemDetailModal;
