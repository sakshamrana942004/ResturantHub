import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  Sun,
  Moon,
  Bell,
  Search,
  Calendar,
  Plus,
  ChevronDown,
  User,
  LogOut,
  Settings,
  Sparkles,
  CheckCircle2,
  XCircle,
  Command
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

const AdminNavbar = ({ isSidebarOpen, setIsSidebarOpen, isCollapsed }) => {
  const { theme, toggleTheme, restaurant, user, logout } = useAuth();
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [dateRange, setDateRange] = useState('Today');
  const [searchQuery, setSearchQuery] = useState('');
  const [isStoreActive, setIsStoreActive] = useState(true);

  const notifications = [
    { id: 1, title: 'New Order Received', desc: 'Order #ORD-9821 for ₹430.50', time: '2 mins ago', unread: true },
    { id: 2, title: 'Low Stock Alert', desc: 'Garlic Butter Naan inventory low', time: '15 mins ago', unread: true },
    { id: 3, title: 'Customer Review', desc: '5 stars from Rahul S.', time: '1 hour ago', unread: false }
  ];

  return (
    <header className="sticky top-0 z-30 h-16 bg-[#09090b]/90 backdrop-blur-xl border-b border-white/[0.08] px-4 sm:px-6 flex items-center justify-between gap-4">
      
      {/* Left: Mobile Toggle & Brand Logo */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.06] md:hidden transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          <img
            src={restaurant?.logo || 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=100&q=80'}
            alt="Logo"
            className="w-8 h-8 rounded-xl object-cover border border-white/10 shrink-0"
          />
          <div className="hidden sm:block">
            <h1 className="text-xs sm:text-sm font-extrabold text-white tracking-tight">
              {restaurant?.name || 'Royal Spice Restaurant'}
            </h1>
            <div className="flex items-center gap-1.5 mt-0.5">
              <button
                onClick={() => setIsStoreActive(!isStoreActive)}
                className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-extrabold border transition-all ${
                  isStoreActive
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20'
                    : 'bg-rose-500/10 text-rose-400 border-rose-500/20 hover:bg-rose-500/20'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${isStoreActive ? 'bg-emerald-400 animate-ping' : 'bg-rose-400'}`} />
                {isStoreActive ? 'Accepting Orders' : 'Store Offline'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Center: Global Search Input */}
      <div className="hidden md:flex items-center flex-1 max-w-md mx-4">
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search orders, dishes, customers..."
            className="w-full pl-10 pr-12 py-1.5 rounded-2xl glass-input text-xs text-white placeholder-slate-500"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono font-bold text-slate-400 bg-white/5 border border-white/10 rounded-lg">
            <Command className="w-2.5 h-2.5" /> K
          </kbd>
        </div>
      </div>

      {/* Right Controls: Quick Add, Date Selector, Notifications, Theme & Profile */}
      <div className="flex items-center gap-2.5">
        
        {/* Quick "+ Add Food" Button */}
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => navigate('/admin/menu')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-white text-xs font-bold shadow-glow hover:brightness-110 transition-all shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          <span className="hidden lg:inline">Add Dish</span>
        </motion.button>

        {/* Date Filter Dropdown */}
        <div className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#18181b] border border-white/[0.08] text-xs font-semibold text-slate-300">
          <Calendar className="w-3.5 h-3.5 text-purple-400" />
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="bg-transparent text-xs text-slate-200 outline-none cursor-pointer"
          >
            <option value="Today" className="bg-[#18181b] text-white">Today</option>
            <option value="7 Days" className="bg-[#18181b] text-white">Last 7 Days</option>
            <option value="30 Days" className="bg-[#18181b] text-white">Last 30 Days</option>
          </select>
        </div>

        {/* Theme Switch Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors"
          title="Toggle Dark / Light Theme"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-purple-400" />}
        </button>

        {/* Notification Bell Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
          </button>

          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 mt-2 w-80 p-4 rounded-3xl glass-card border border-white/10 shadow-glass space-y-3 z-50"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <h4 className="text-xs font-extrabold text-white uppercase tracking-wider">Notifications</h4>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-bold">2 New</span>
                </div>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {notifications.map((n) => (
                    <div key={n.id} className="p-2.5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] transition-colors space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white">{n.title}</span>
                        <span className="text-[10px] text-slate-400">{n.time}</span>
                      </div>
                      <p className="text-[11px] text-slate-300">{n.desc}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-2 p-1.5 rounded-2xl bg-[#18181b] border border-white/[0.08] hover:border-purple-500/40 transition-all"
          >
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#7C3AED] to-[#A855F7] text-white flex items-center justify-center text-xs font-extrabold">
              {user?.name?.charAt(0).toUpperCase() || 'O'}
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          <AnimatePresence>
            {showProfileMenu && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 mt-2 w-52 p-2 rounded-2xl glass-card border border-white/10 shadow-glass space-y-1 z-50"
              >
                <div className="p-2 border-b border-white/10">
                  <p className="text-xs font-bold text-white truncate">{user?.name || 'Owner'}</p>
                  <p className="text-[10px] text-slate-400 truncate">{user?.email || 'owner@demo.com'}</p>
                </div>
                <button
                  onClick={() => { navigate('/admin/settings'); setShowProfileMenu(false); }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
                >
                  <Settings className="w-3.5 h-3.5 text-purple-400" /> Settings
                </button>
                <button
                  onClick={() => { logout(); navigate('/login'); }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-rose-400 hover:bg-rose-500/10 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" /> Sign Out
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </header>
  );
};

export default AdminNavbar;
