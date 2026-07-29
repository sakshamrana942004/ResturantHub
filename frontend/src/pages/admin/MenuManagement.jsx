import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  UtensilsCrossed,
  Plus,
  Search,
  Filter,
  Edit2,
  Trash2,
  Sparkles,
  Flame,
  Star,
  CheckCircle2,
  XCircle,
  Tag
} from 'lucide-react';
import AdminLayout from '../../components/layout/AdminLayout';
import Button from '../../components/common/Button';
import Toast from '../../components/common/Toast';
import Skeleton from '../../components/common/Skeleton';
import FoodModal from '../../components/admin/FoodModal';
import api from '../../services/api';

const MenuManagement = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [currency, setCurrency] = useState('$');
  const [toast, setToast] = useState({ isOpen: false, message: '', type: 'success' });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [menuRes, catRes, restRes] = await Promise.all([
        api.get('/menu'),
        api.get('/categories'),
        api.get('/restaurant/my-restaurant')
      ]);

      if (menuRes.data.success) setMenuItems(menuRes.data.menuItems);
      if (catRes.data.success) setCategories(catRes.data.categories);
      if (restRes.data.success && restRes.data.restaurant) {
        setCurrency(restRes.data.restaurant.currency || '$');
      }
    } catch (err) {
      console.error(err);
      setToast({ isOpen: true, message: 'Failed to load menu items.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenAddModal = () => {
    setEditingItem(null);
    setModalOpen(true);
  };

  const handleOpenEditModal = (item) => {
    setEditingItem(item);
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this food item?')) return;
    try {
      await api.delete(`/menu/${id}`);
      setToast({ isOpen: true, message: 'Food item deleted successfully!', type: 'success' });
      fetchData();
    } catch (err) {
      console.error(err);
      setToast({ isOpen: true, message: 'Failed to delete item.', type: 'error' });
    }
  };

  // Filter items based on Category & Search Query
  const filteredItems = menuItems.filter((item) => {
    const matchesCategory =
      selectedCategory === 'ALL' ||
      item.category?._id === selectedCategory ||
      item.category === selectedCategory;

    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <AdminLayout>
      <Toast
        isOpen={toast.isOpen}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast((prev) => ({ ...prev, isOpen: false }))}
      />

      <div className="space-y-8 pb-12">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Food Menu Management
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Add, edit, price, and manage your dishes, spicy levels, and availability.
            </p>
          </div>

          <Button onClick={handleOpenAddModal} variant="primary" size="md" icon={Plus} className="shadow-glow">
            Add Food Item
          </Button>
        </div>

        {/* Filter Controls Bar */}
        <div className="p-4 rounded-3xl glass-card border border-white/10 shadow-glass flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search dishes by name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl glass-input text-sm text-white placeholder-slate-400"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
            <button
              onClick={() => setSelectedCategory('ALL')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                selectedCategory === 'ALL'
                  ? 'bg-brand-600 text-white shadow-glow'
                  : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              All Items ({menuItems.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat._id}
                onClick={() => setSelectedCategory(cat._id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  selectedCategory === cat._id
                    ? 'bg-brand-600 text-white shadow-glow'
                    : 'bg-slate-900 text-slate-400 hover:text-white'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

        </div>

        {/* Food Items Cards Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array(6).fill(0).map((_, i) => (
              <Skeleton key={i} variant="rectangular" height={220} />
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="p-12 text-center rounded-3xl glass-card border border-slate-800 space-y-4">
            <div className="p-4 rounded-2xl bg-brand-500/10 text-brand-400 w-fit mx-auto">
              <UtensilsCrossed className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-white">No food items found</h3>
            <p className="text-sm text-slate-400 max-w-sm mx-auto">
              Add new dishes or try clearing search filters.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <motion.div
                key={item._id}
                whileHover={{ y: -3 }}
                className="rounded-3xl glass-card border border-white/10 overflow-hidden flex flex-col justify-between"
              >
                {/* Image Showcase */}
                <div className="h-44 bg-slate-900 relative overflow-hidden">
                  <img
                    src={item.images[0] || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500&q=80'}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Badges Overlay */}
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${item.isVeg ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-500/30' : 'bg-rose-950/80 text-rose-400 border border-rose-500/30'}`}>
                      {item.isVeg ? '🟢 Veg' : '🔴 Non-Veg'}
                    </span>
                    {item.isPopular && (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/90 text-slate-950">
                        ⭐ Popular
                      </span>
                    )}
                    {item.isRecommended && (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-brand-600 text-white">
                        👑 Chef Recommended
                      </span>
                    )}
                  </div>

                  <div className="absolute bottom-3 right-3 px-3 py-1 rounded-xl bg-slate-950/90 backdrop-blur-md border border-slate-700 text-xs font-extrabold text-white">
                    {currency}{item.price.toFixed(2)}
                    {item.discountPrice > 0 && (
                      <span className="ml-1 text-[10px] text-slate-400 line-through">
                        {currency}{item.discountPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-white">{item.name}</h3>
                      <span className="text-[11px] font-semibold text-brand-400 bg-brand-500/10 px-2 py-0.5 rounded">
                        {item.spicyLevel}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 line-clamp-2 mt-1">
                      {item.description || 'No description provided.'}
                    </p>
                  </div>

                  {/* Footer Action Bar */}
                  <div className="flex items-center justify-between pt-3 border-t border-slate-800">
                    <span className={`text-[11px] font-bold flex items-center gap-1 ${item.isAvailable ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {item.isAvailable ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                      {item.isAvailable ? 'Available' : 'Out of Stock'}
                    </span>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleOpenEditModal(item)}
                        className="p-2 rounded-xl text-slate-400 hover:text-brand-400 hover:bg-slate-800/60 transition-colors"
                        title="Edit Food Item"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(item._id)}
                        className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                        title="Delete Food Item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

              </motion.div>
            ))}
          </div>
        )}

      </div>

      {/* Modal */}
      <FoodModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        editingItem={editingItem}
        categories={categories}
        onSuccess={fetchData}
        currency={currency}
      />
    </AdminLayout>
  );
};

export default MenuManagement;
