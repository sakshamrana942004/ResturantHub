import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Store,
  UtensilsCrossed,
  Layers,
  ShoppingBag,
  BarChart3,
  QrCode,
  Sparkles,
  LogOut,
  ChevronRight,
  ExternalLink,
  ChevronLeft,
  Activity,
  MessageSquareQuote,
  ShieldCheck
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

const AdminSidebar = ({ isOpen, setIsOpen, isCollapsed, setIsCollapsed }) => {
  const { restaurant, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const mainNav = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Orders Pipeline', path: '/admin/orders', icon: ShoppingBag, count: 3 },
    { name: 'Menu Items', path: '/admin/menu', icon: UtensilsCrossed },
    { name: 'Categories', path: '/admin/categories', icon: Layers },
    { name: 'Sales Analytics', path: '/admin/analytics', icon: BarChart3 }
  ];

  const toolsNav = [
    { name: 'AI Business Hub', path: '/admin/ai-generator', icon: Sparkles, highlight: true },
    { name: 'QR Digital Menu', path: '/admin/qr-code', icon: QrCode },
    { name: 'Store Settings', path: '/admin/settings', icon: Store }
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-md md:hidden"
        />
      )}

      <motion.aside
        initial={false}
        animate={{
          width: isCollapsed ? 80 : 260
        }}
        transition={{ duration: 0.25, ease: 'easeInOut' }}
        className={`fixed top-0 left-0 z-40 h-screen bg-[#09090b]/95 border-r border-white/[0.08] backdrop-blur-xl transition-transform duration-300 flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Collapse Toggle Button (Desktop) */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="hidden md:flex absolute -right-3.5 top-7 z-50 w-7 h-7 rounded-full bg-[#18181b] border border-white/10 text-slate-400 hover:text-white items-center justify-center shadow-lg transition-colors hover:border-purple-500/50"
          title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          <ChevronLeft className={`w-4 h-4 transition-transform duration-300 ${isCollapsed ? 'rotate-180' : ''}`} />
        </button>

        {/* Branding Header */}
        <div className="p-5 border-b border-white/[0.08] flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 overflow-hidden">
            <div className="p-2.5 rounded-2xl bg-gradient-to-tr from-[#7C3AED] to-[#A855F7] text-white shadow-glow shrink-0">
              <UtensilsCrossed className="w-5 h-5" />
            </div>
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="truncate"
              >
                <h2 className="text-sm font-extrabold text-white tracking-tight truncate leading-tight">
                  {restaurant?.name || 'Royal Spice'}
                </h2>
                <p className="text-[11px] text-purple-400 font-mono flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  Live Store
                </p>
              </motion.div>
            )}
          </Link>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto px-3 py-5 space-y-6">
          
          {/* Main Section */}
          <div className="space-y-1">
            {!isCollapsed && (
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 px-3 mb-2">
                Overview & Operations
              </p>
            )}

            {mainNav.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all group relative ${
                      isActive
                        ? 'bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-white shadow-glow'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <div className="flex items-center gap-3">
                        <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-purple-400'}`} />
                        {!isCollapsed && <span>{item.name}</span>}
                      </div>

                      {!isCollapsed && item.count && (
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${isActive ? 'bg-white/20 text-white' : 'bg-purple-500/20 text-purple-300'}`}>
                          {item.count}
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>

          {/* Tools & AI Section */}
          <div className="space-y-1">
            {!isCollapsed && (
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 px-3 mb-2">
                Smart Tools & AI
              </p>
            )}

            {toolsNav.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all group ${
                      isActive
                        ? 'bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-white shadow-glow'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <div className="flex items-center gap-3">
                        <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${item.highlight && !isActive ? 'text-purple-400 animate-pulse' : ''}`} />
                        {!isCollapsed && <span>{item.name}</span>}
                      </div>
                      {!isCollapsed && item.highlight && (
                        <span className="text-[9px] px-2 py-0.5 rounded-full font-extrabold uppercase bg-purple-500/20 text-purple-300 border border-purple-500/30">
                          AI
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>

        </div>

        {/* Public Storefront Button & User Bar */}
        <div className="p-3 border-t border-white/[0.08] space-y-3">
          <a
            href={`/r/${restaurant?.slug || 'demo'}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between p-2.5 rounded-2xl bg-gradient-to-r from-purple-900/30 to-pink-900/30 border border-purple-500/30 hover:border-purple-500/60 text-xs font-semibold text-purple-300 transition-all group"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="w-4 h-4" />
              {!isCollapsed && 'View Live Menu'}
            </span>
            {!isCollapsed && <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />}
          </a>

          {/* User Profile */}
          <div className="flex items-center justify-between p-2 rounded-2xl bg-[#18181b] border border-white/[0.08]">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#7C3AED] to-[#A855F7] text-white flex items-center justify-center text-xs font-extrabold shrink-0 shadow-md">
                {user?.name?.charAt(0).toUpperCase() || 'R'}
              </div>
              {!isCollapsed && (
                <div className="truncate">
                  <p className="text-xs font-bold text-white truncate">{user?.name || 'Owner'}</p>
                  <p className="text-[10px] text-slate-400 capitalize truncate">{user?.role?.replace('_', ' ')}</p>
                </div>
              )}
            </div>
            {!isCollapsed && (
              <button
                onClick={handleLogout}
                className="p-1.5 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                title="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

      </motion.aside>
    </>
  );
};

export default AdminSidebar;
