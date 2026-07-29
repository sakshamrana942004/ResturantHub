import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Wand2, Plus, Copy, CheckCircle2, Flame, Tag, UtensilsCrossed } from 'lucide-react';
import AdminLayout from '../../components/layout/AdminLayout';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Toast from '../../components/common/Toast';
import api from '../../services/api';

const AiMenuGenerator = () => {
  const [dishInput, setDishInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [priceInput, setPriceInput] = useState('12.99');
  const [importing, setImporting] = useState(false);
  const [toast, setToast] = useState({ isOpen: false, message: '', type: 'success' });

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const res = await api.get('/categories');
        if (res.data.success && res.data.categories.length > 0) {
          setCategories(res.data.categories);
          setSelectedCategory(res.data.categories[0]._id);
        }
      } catch (err) {
        console.error(err);
      }
    };
    loadCategories();
  }, []);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!dishInput.trim()) return;

    setLoading(true);
    try {
      const res = await api.post('/ai/generate-menu-item', { dishName: dishInput });
      if (res.data.success) {
        setResult(res.data);
        setToast({ isOpen: true, message: 'AI Description & attributes generated!', type: 'success' });
      }
    } catch (err) {
      console.error(err);
      setToast({ isOpen: true, message: 'AI generation failed. Try again.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleImportToMenu = async () => {
    if (!result || !selectedCategory) {
      alert('Please select a category first');
      return;
    }
    setImporting(true);
    try {
      const { aiGenerated, dishName } = result;
      await api.post('/menu', {
        category: selectedCategory,
        name: dishName,
        description: aiGenerated.description,
        price: Number(priceInput),
        isVeg: aiGenerated.isVeg,
        spicyLevel: aiGenerated.suggestedSpicyLevel,
        isAvailable: true,
        tags: aiGenerated.suggestedTags,
        keywords: aiGenerated.suggestedKeywords
      });

      setToast({ isOpen: true, message: `"${dishName}" added directly to your Food Menu!`, type: 'success' });
      setResult(null);
      setDishInput('');
    } catch (err) {
      console.error(err);
      setToast({ isOpen: true, message: 'Failed to import to menu.', type: 'error' });
    } finally {
      setImporting(false);
    }
  };

  return (
    <AdminLayout>
      <Toast
        isOpen={toast.isOpen}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast((prev) => ({ ...prev, isOpen: false }))}
      />

      <div className="max-w-4xl mx-auto space-y-8 pb-12">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="p-3.5 rounded-2xl bg-gradient-to-tr from-brand-600 to-pink-500 text-white w-fit mx-auto shadow-glow">
            <Sparkles className="w-8 h-8" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            AI Menu Copywriter & Copilot
          </h1>
          <p className="text-sm text-slate-400 max-w-lg mx-auto">
            Type any dish name (e.g. "Butter Chicken", "Truffle Pizza", "Iced Latte") and watch AI create high-converting gourmet descriptions, tags, and dietary rules in seconds.
          </p>
        </div>

        {/* Input Generator Form */}
        <form onSubmit={handleGenerate} className="p-6 sm:p-8 rounded-3xl glass-card border border-white/10 shadow-glass space-y-5">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="flex-1 w-full">
              <Input
                label="Dish Name or Food Title"
                placeholder="e.g. Smoked Beef Brisket Burger"
                value={dishInput}
                onChange={(e) => setDishInput(e.target.value)}
                icon={UtensilsCrossed}
              />
            </div>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={loading}
              icon={Wand2}
              className="w-full sm:w-auto mt-2 sm:mt-4 shadow-glow"
            >
              Generate Copy
            </Button>
          </div>
        </form>

        {/* AI Result Card */}
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 sm:p-8 rounded-3xl glass-card border border-brand-500/30 shadow-glow space-y-6 bg-slate-900/90"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-bold text-brand-400 uppercase tracking-wider">
                  AI Output Generated
                </span>
                <h3 className="text-2xl font-extrabold text-white">{result.dishName}</h3>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${result.aiGenerated.isVeg ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'}`}>
                {result.aiGenerated.isVeg ? '🟢 Veg' : '🔴 Non-Veg'}
              </span>
            </div>

            {/* Description */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Gourmet Description
              </label>
              <p className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 text-sm text-slate-200 leading-relaxed font-medium">
                "{result.aiGenerated.description}"
              </p>
            </div>

            {/* Attributes Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800">
                <span className="text-[10px] font-semibold text-slate-400 uppercase">Suggested Category</span>
                <p className="text-sm font-bold text-white mt-1">{result.aiGenerated.suggestedCategory}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800">
                <span className="text-[10px] font-semibold text-slate-400 uppercase">Spicy Level</span>
                <p className="text-sm font-bold text-amber-400 mt-1 flex items-center gap-1">
                  <Flame className="w-4 h-4" /> {result.aiGenerated.suggestedSpicyLevel}
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800">
                <span className="text-[10px] font-semibold text-slate-400 uppercase">Dietary Type</span>
                <p className="text-sm font-bold text-white mt-1">
                  {result.aiGenerated.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
                </p>
              </div>
            </div>

            {/* Tags & Keywords */}
            <div className="space-y-2">
              <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Suggested Tags & Keywords
              </span>
              <div className="flex flex-wrap gap-2">
                {result.aiGenerated.suggestedTags?.map((tag, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-xl bg-brand-500/10 text-brand-300 text-xs font-bold border border-brand-500/20">
                    #{tag}
                  </span>
                ))}
                {result.aiGenerated.suggestedKeywords?.map((kw, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-xl bg-slate-800 text-slate-300 text-xs font-medium">
                    {kw}
                  </span>
                ))}
              </div>
            </div>

            {/* Direct Import Form */}
            <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase">Select Target Category</label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="py-2 px-3 rounded-xl glass-input text-xs text-white bg-slate-900 border-slate-700"
                  >
                    {categories.map((c) => (
                      <option key={c._id} value={c._id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1 w-24">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase">Price ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={priceInput}
                    onChange={(e) => setPriceInput(e.target.value)}
                    className="w-full py-2 px-3 rounded-xl glass-input text-xs text-white bg-slate-900 border-slate-700"
                  />
                </div>
              </div>

              <Button
                onClick={handleImportToMenu}
                variant="primary"
                size="md"
                isLoading={importing}
                icon={Plus}
                className="w-full sm:w-auto shadow-glow"
              >
                Direct Import to Food Menu
              </Button>
            </div>

          </motion.div>
        )}

      </div>
    </AdminLayout>
  );
};

export default AiMenuGenerator;
