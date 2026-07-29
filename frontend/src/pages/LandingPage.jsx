import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  QrCode,
  MessageSquare,
  Sparkles,
  BarChart3,
  UtensilsCrossed,
  ShieldCheck,
  Zap,
  ArrowRight,
  CheckCircle,
  Smartphone,
  ChevronRight
} from 'lucide-react';
import Button from '../components/common/Button';

const LandingPage = () => {
  return (
    <div className="relative overflow-hidden bg-slate-950 text-slate-100">
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden bg-ambient-grid">
        
        {/* Glow Effects */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-brand-600/30 via-pink-500/20 to-indigo-600/30 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-4xl mx-auto space-y-6">
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border-brand-500/30 text-xs font-semibold text-brand-300 shadow-glow"
            >
              <Sparkles className="w-4 h-4 text-brand-400" />
              <span>Next-Gen Restaurant Ordering & Management SaaS</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] text-white"
            >
              Transform Your Restaurant into a <span className="bg-gradient-to-r from-brand-400 via-pink-400 to-indigo-300 bg-clip-text text-transparent">Digital Powerhouse</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed"
            >
              Instant QR menus, automated WhatsApp ordering, AI menu generation, and real-time analytics. Built for modern food businesses.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            >
              <Link to="/register" className="w-full sm:w-auto">
                <Button variant="primary" size="lg" icon={ArrowRight} className="w-full sm:w-auto shadow-glow">
                  Start Free Trial
                </Button>
              </Link>
              <Link to="/login" className="w-full sm:w-auto">
                <Button variant="glass" size="lg" icon={UtensilsCrossed} className="w-full sm:w-auto">
                  Owner Dashboard Demo
                </Button>
              </Link>
            </motion.div>

            {/* Quick Proof Badges */}
            <div className="pt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
              <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-400" /> No Payment Gateway Setup Required</span>
              <span className="flex items-center gap-1.5"><Zap className="w-4 h-4 text-amber-400" /> 60-Second Instant Store Setup</span>
              <span className="flex items-center gap-1.5"><Smartphone className="w-4 h-4 text-brand-400" /> 100% Mobile Responsive</span>
            </div>

          </div>

          {/* Interactive Floating Preview Card Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-16 relative max-w-5xl mx-auto rounded-3xl overflow-hidden glass-card border border-white/10 p-4 sm:p-8 shadow-2xl"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Card 1: Today's Overview */}
              <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Today's Revenue</span>
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">+24.5%</span>
                </div>
                <div className="text-3xl font-extrabold text-white">$1,845.50</div>
                <div className="text-xs text-slate-400">42 Orders Processed Today</div>
                <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div className="w-3/4 h-full bg-gradient-to-r from-brand-500 to-pink-500 rounded-full" />
                </div>
              </div>

              {/* Card 2: AI Menu Generator */}
              <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
                <div className="flex items-center gap-2 text-brand-400 text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-4 h-4" /> AI Menu Generator
                </div>
                <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 text-xs text-slate-300 italic">
                  "Butter Chicken - Tender chicken chunks simmered in rich creamy tomato butter gravy..."
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">Spicy Level: Mild</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">Popular Badge</span>
                </div>
              </div>

              {/* Card 3: Instant WhatsApp Ordering */}
              <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
                <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                  <MessageSquare className="w-4 h-4" /> WhatsApp Order
                </div>
                <div className="text-xs font-mono bg-emerald-950/60 p-3 rounded-xl border border-emerald-500/20 text-emerald-300">
                  New Order #1042<br />
                  Burger x2 • Pizza x1<br />
                  Total: $34.00
                </div>
                <div className="text-xs text-slate-400">Auto-sent straight to restaurant phone</div>
              </div>

            </div>
          </motion.div>

        </div>
      </section>

      {/* Features Grid Section */}
      <section id="features" className="py-24 relative bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-widest text-brand-400">Engineered for Food Businesses</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-white">Everything You Need to Run & Scale Your Restaurant</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="p-8 rounded-3xl glass-card space-y-4 border-slate-800 hover:border-brand-500/50 transition-all duration-300 group">
              <div className="p-4 rounded-2xl bg-brand-600/20 text-brand-400 w-fit group-hover:scale-110 transition-transform">
                <QrCode className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-white">Contactless QR Menu</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Generate high-resolution custom QR codes for your tables. Customers scan and view your live interactive menu instantly without downloading any apps.
              </p>
            </div>

            <div className="p-8 rounded-3xl glass-card space-y-4 border-slate-800 hover:border-brand-500/50 transition-all duration-300 group">
              <div className="p-4 rounded-2xl bg-emerald-600/20 text-emerald-400 w-fit group-hover:scale-110 transition-transform">
                <MessageSquare className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-white">WhatsApp Direct Orders</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Skip expensive payment gateway transaction fees. Orders generate beautifully formatted WhatsApp messages sent directly to your kitchen.
              </p>
            </div>

            <div className="p-8 rounded-3xl glass-card space-y-4 border-slate-800 hover:border-brand-500/50 transition-all duration-300 group">
              <div className="p-4 rounded-2xl bg-pink-600/20 text-pink-400 w-fit group-hover:scale-110 transition-transform">
                <Sparkles className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-white">AI Dish Copywriting</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Type a food item name and let our built-in AI generate professional descriptions, spicy levels, recommended tags, and SEO keywords automatically.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-widest text-brand-400">Simple Transparent Pricing</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-white">Choose the Plan That Fits Your Vision</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            
            {/* Starter Plan */}
            <div className="p-8 rounded-3xl glass-card border-slate-800 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-white">Starter Owner</h3>
                <p className="text-xs text-slate-400 mt-1">Perfect for new food trucks & cafes</p>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-white">$29</span>
                <span className="text-sm text-slate-400">/ month</span>
              </div>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-brand-400" /> Digital QR Menu Generator</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-brand-400" /> Direct WhatsApp Ordering</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-brand-400" /> Up to 50 Food Items</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-brand-400" /> Basic Sales Analytics</li>
              </ul>
              <Link to="/register" className="block w-full">
                <Button variant="glass" size="lg" className="w-full">Choose Starter</Button>
              </Link>
            </div>

            {/* Pro Plan */}
            <div className="p-8 rounded-3xl glass-card border-brand-500/50 space-y-6 relative shadow-glow">
              <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-gradient-to-r from-brand-600 to-pink-500 text-white text-[10px] font-bold uppercase tracking-wider">
                Most Popular
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Pro SaaS Suite</h3>
                <p className="text-xs text-slate-400 mt-1">For growing restaurants & chains</p>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-white">$69</span>
                <span className="text-sm text-slate-400">/ month</span>
              </div>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-400" /> Unlimited Food Items & Categories</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-400" /> AI Menu Description Generator</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-400" /> Advanced Revenue & Sales Graphs</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-400" /> Custom Domain & Branding</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-400" /> Promo Codes & Coupons</li>
              </ul>
              <Link to="/register" className="block w-full">
                <Button variant="primary" size="lg" className="w-full shadow-glow">Get Pro Plan</Button>
              </Link>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default LandingPage;
