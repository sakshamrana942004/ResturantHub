import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { LayoutDashboard, Store, User, Mail, ShieldCheck, Sparkles, CheckCircle2, Phone } from 'lucide-react';
import Button from '../components/common/Button';

const DashboardPlaceholder = () => {
  const { user, restaurant, logout } = useAuth();

  return (
    <div className="min-h-[calc(100vh-4rem)] p-4 sm:p-8 bg-ambient-grid">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Welcome Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-8 rounded-3xl glass-card border border-white/10 shadow-glass relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-80 h-80 bg-brand-600/20 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-semibold border border-brand-500/30">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Authenticated Session Active
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
                Welcome, {user?.name || 'Restaurant Owner'}! 👋
              </h1>
              <p className="text-sm text-slate-300 max-w-xl">
                Module 1 (Project Structure & Authentication System) is live. You are logged into <span className="text-brand-400 font-semibold">{restaurant?.name || 'Your Restaurant'}</span>.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Button onClick={logout} variant="glass" size="md">
                Sign Out
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Status Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* User Account Card */}
          <div className="p-6 rounded-3xl glass-card border-slate-800 space-y-4">
            <div className="flex items-center gap-3 text-brand-400">
              <User className="w-6 h-6" />
              <h3 className="text-lg font-bold text-white">Owner Profile</h3>
            </div>
            <div className="space-y-2 text-sm text-slate-300 font-medium">
              <div className="flex items-center justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">Name</span>
                <span>{user?.name}</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">Email</span>
                <span>{user?.email}</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">Role</span>
                <span className="capitalize px-2 py-0.5 rounded bg-brand-500/20 text-brand-300 text-xs font-bold">{user?.role}</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-slate-400">Phone</span>
                <span>{user?.phone || 'Not set'}</span>
              </div>
            </div>
          </div>

          {/* Restaurant Details Card */}
          <div className="p-6 rounded-3xl glass-card border-slate-800 space-y-4">
            <div className="flex items-center gap-3 text-pink-400">
              <Store className="w-6 h-6" />
              <h3 className="text-lg font-bold text-white">Restaurant Setup</h3>
            </div>
            <div className="space-y-2 text-sm text-slate-300 font-medium">
              <div className="flex items-center justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">Restaurant Name</span>
                <span className="font-semibold text-white">{restaurant?.name || 'Default Kitchen'}</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">Slug ID</span>
                <span className="font-mono text-xs text-brand-400">{restaurant?.slug || 'setup-pending'}</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">Currency</span>
                <span>{restaurant?.currency || '$'}</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-slate-400">Status</span>
                <span className="text-emerald-400 text-xs font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Ready for Module 2
                </span>
              </div>
            </div>
          </div>

          {/* Module 1 Verification Card */}
          <div className="p-6 rounded-3xl glass-card border-slate-800 space-y-4">
            <div className="flex items-center gap-3 text-emerald-400">
              <Sparkles className="w-6 h-6" />
              <h3 className="text-lg font-bold text-white">Module 1 Status</h3>
            </div>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="flex items-center gap-2 text-emerald-400 font-medium">
                <CheckCircle2 className="w-4 h-4 shrink-0" /> Full Backend API & Express Setup
              </li>
              <li className="flex items-center gap-2 text-emerald-400 font-medium">
                <CheckCircle2 className="w-4 h-4 shrink-0" /> JWT Token Auth & Password Hashing
              </li>
              <li className="flex items-center gap-2 text-emerald-400 font-medium">
                <CheckCircle2 className="w-4 h-4 shrink-0" /> Forgot / Reset Password System
              </li>
              <li className="flex items-center gap-2 text-emerald-400 font-medium">
                <CheckCircle2 className="w-4 h-4 shrink-0" /> Tailwind Glassmorphism Auth UI
              </li>
              <li className="flex items-center gap-2 text-emerald-400 font-medium">
                <CheckCircle2 className="w-4 h-4 shrink-0" /> Protected Route Guard System
              </li>
            </ul>
          </div>

        </div>

      </div>
    </div>
  );
};

export default DashboardPlaceholder;
