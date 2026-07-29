import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search,
  Filter,
  ShoppingBag,
  Flame,
  Star,
  Plus,
  UtensilsCrossed,
  Info,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import StoreHeader from '../../components/store/StoreHeader';
import ItemDetailModal from '../../components/store/ItemDetailModal';
import CartDrawer from '../../components/store/CartDrawer';
import Skeleton from '../../components/common/Skeleton';
import { CartProvider, useCart } from '../../context/CartContext';
import api from '../../services/api';

const StorefrontInner = () => {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const tableNo = searchParams.get('table');

  const { setTableNumber, addToCart, totalItemsCount, getSubtotal } = useCart();

  const [loading, setLoading] = useState(true);
  const [restaurant, setRestaurant] = useState(null);
  const [categories, setCategories] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [dietaryFilter, setDietaryFilter] = useState('ALL'); // ALL, VEG, NON_VEG
  const [selectedItem, setSelectedItem] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    if (tableNo) {
      setTableNumber(tableNo);
    }

    const fetchPublicStore = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/public/r/${slug || 'demo'}`);
        if (res.data.success) {
          setRestaurant(res.data.restaurant);
          setCategories(res.data.categories);
          setMenuItems(res.data.menuItems);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPublicStore();
  }, [slug, tableNo, setTableNumber]);

  // Filter items logic
  const filteredItems = menuItems.filter((item) => {
    const matchesCat =
      selectedCategory === 'ALL' ||
      item.category?._id === selectedCategory ||
      item.category === selectedCategory;

    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDiet =
      dietaryFilter === 'ALL' ||
      (dietaryFilter === 'VEG' && item.isVeg) ||
      (dietaryFilter === 'NON_VEG' && !item.isVeg);

    return matchesCat && matchesSearch && matchesDiet;
  });

  const handleOpenDetail = (item) => {
    setSelectedItem(item);
    setIsDetailOpen(true);
  };

  const currency = restaurant?.currency || '$';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-24 font-sans selection:bg-brand-500 selection:text-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6">
        
        {loading ? (
          <div className="space-y-6">
            <Skeleton variant="rectangular" height={220} />
            <Skeleton variant="rectangular" height={60} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array(6).fill(0).map((_, i) => (
                <Skeleton key={i} variant="rectangular" height={200} />
              ))}
            </div>
          </div>
        ) : !restaurant ? (
          <div className="py-20 text-center space-y-4">
            <UtensilsCrossed className="w-12 h-12 text-slate-600 mx-auto" />
            <h2 className="text-2xl font-bold text-white">Restaurant Not Found</h2>
            <p className="text-sm text-slate-400">The digital store link might be expired or incorrect.</p>
          </div>
        ) : (
          <>
            {/* Store Banner Header */}
            <StoreHeader restaurant={restaurant} tableNo={tableNo} />

            {/* Filter Bar (Search + Dietary + Category Pills) */}
            <div className="sticky top-4 z-30 p-4 rounded-3xl glass-card border border-white/10 shadow-glass space-y-4 mb-8">
              
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                {/* Search Bar */}
                <div className="relative w-full sm:w-72">
                  <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search dishes or drinks..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-xl glass-input text-xs text-white placeholder-slate-400"
                  />
                </div>

                {/* Dietary Filter Buttons */}
                <div className="flex items-center gap-2 bg-slate-900/90 p-1 rounded-xl border border-slate-800 text-xs w-full sm:w-auto justify-center">
                  <button
                    onClick={() => setDietaryFilter('ALL')}
                    className={`px-3 py-1 rounded-lg font-bold transition-all ${
                      dietaryFilter === 'ALL' ? 'bg-brand-600 text-white shadow-glow' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setDietaryFilter('VEG')}
                    className={`px-3 py-1 rounded-lg font-bold transition-all ${
                      dietaryFilter === 'VEG' ? 'bg-emerald-600 text-white shadow-glow' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    🟢 Veg Only
                  </button>
                  <button
                    onClick={() => setDietaryFilter('NON_VEG')}
                    className={`px-3 py-1 rounded-lg font-bold transition-all ${
                      dietaryFilter === 'NON_VEG' ? 'bg-rose-600 text-white shadow-glow' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    🔴 Non-Veg
                  </button>
                </div>
              </div>

              {/* Category Scrollable Tabs */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 scrollbar-none">
                <button
                  onClick={() => setSelectedCategory('ALL')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    selectedCategory === 'ALL'
                      ? 'bg-brand-600/30 text-brand-300 border border-brand-500/40 shadow-glow'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  All Categories
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat._id}
                    onClick={() => setSelectedCategory(cat._id)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                      selectedCategory === cat._id
                        ? 'bg-brand-600/30 text-brand-300 border border-brand-500/40 shadow-glow'
                        : 'bg-slate-900 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>

            </div>

            {/* Food Item Grid */}
            {filteredItems.length === 0 ? (
              <div className="py-16 text-center space-y-3 glass-card rounded-3xl border border-slate-800">
                <UtensilsCrossed className="w-10 h-10 text-slate-600 mx-auto" />
                <h3 className="text-lg font-bold text-white">No dishes match your filter</h3>
                <p className="text-xs text-slate-400">Try changing dietary preferences or search query.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map((item) => {
                  const priceToUse = item.discountPrice > 0 ? item.discountPrice : item.price;
                  return (
                    <motion.div
                      key={item._id}
                      whileHover={{ y: -3 }}
                      className="rounded-3xl glass-card border border-white/10 overflow-hidden flex flex-col justify-between group cursor-pointer"
                      onClick={() => handleOpenDetail(item)}
                    >
                      {/* Image Thumbnail & Badges */}
                      <div className="h-44 bg-slate-900 relative overflow-hidden">
                        <img
                          src={item.images[0] || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500&q=80'}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        
                        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                          <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${item.isVeg ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-500/30' : 'bg-rose-950/80 text-rose-400 border border-rose-500/30'}`}>
                            {item.isVeg ? '🟢 Veg' : '🔴 Non-Veg'}
                          </span>
                          {item.isPopular && (
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/90 text-slate-950">
                              ⭐ Popular
                            </span>
                          )}
                        </div>

                        <div className="absolute bottom-3 right-3 px-3 py-1 rounded-xl bg-slate-950/90 backdrop-blur-md border border-slate-700 text-xs font-extrabold text-white">
                          {currency}{priceToUse.toFixed(2)}
                          {item.discountPrice > 0 && (
                            <span className="ml-1 text-[10px] text-slate-400 line-through">
                              {currency}{item.price.toFixed(2)}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="text-base font-bold text-white group-hover:text-brand-300 transition-colors">
                              {item.name}
                            </h3>
                          </div>
                          <p className="text-xs text-slate-400 line-clamp-2 mt-1">
                            {item.description}
                          </p>
                        </div>

                        {/* Add Button */}
                        <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                          <span className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
                            <Flame className="w-3.5 h-3.5 text-amber-400" /> {item.spicyLevel}
                          </span>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              addToCart(item, 1);
                            }}
                            className="px-3.5 py-1.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold shadow-glow flex items-center gap-1.5 transition-all"
                          >
                            <Plus className="w-4 h-4" /> Add
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}

            {/* Item Detail Modal */}
            <ItemDetailModal
              item={selectedItem}
              isOpen={isDetailOpen}
              onClose={() => setIsDetailOpen(false)}
              currency={currency}
            />

            {/* Cart Drawer */}
            <CartDrawer
              isOpen={isCartOpen}
              onClose={() => setIsCartOpen(false)}
              restaurant={restaurant}
            />

            {/* Floating Order Cart Bar at Bottom */}
            {totalItemsCount > 0 && (
              <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-11/12 max-w-lg">
                <button
                  onClick={() => setIsCartOpen(true)}
                  className="w-full p-4 rounded-2xl bg-gradient-to-r from-brand-600 to-pink-600 text-white shadow-glow border border-white/20 flex items-center justify-between font-extrabold hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-full bg-white/20 text-white text-xs flex items-center justify-center font-extrabold">
                      {totalItemsCount}
                    </div>
                    <span className="text-sm">View Order Cart</span>
                  </div>

                  <span className="text-sm tracking-tight">
                    {currency}{getSubtotal().toFixed(2)} →
                  </span>
                </button>
              </div>
            )}
          </>
        )}

      </div>
    </div>
  );
};

// Wrapper with CartProvider
const PublicStorefront = () => (
  <CartProvider>
    <StorefrontInner />
  </CartProvider>
);

export default PublicStorefront;
