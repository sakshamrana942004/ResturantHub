import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, TrendingUp, AlertTriangle, Lightbulb, Package, Flame, Target } from 'lucide-react';

const AiInsightsWidget = ({ currency = '₹' }) => {
  return (
    <div className="p-6 sm:p-8 rounded-20 glass-card border border-purple-500/20 shadow-glass-glow relative overflow-hidden space-y-6">
      
      {/* Background Glowing AI Aura */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-purple-600/15 via-pink-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-gradient-to-tr from-[#7C3AED] to-[#A855F7] text-white shadow-glow animate-pulse">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-white tracking-tight flex items-center gap-2">
              AI Business Intelligence
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 uppercase font-mono">
                GPT-4o Live
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Automated data insights and AI menu revenue optimizations.
            </p>
          </div>
        </div>
      </div>

      {/* Insights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        
        {/* Metric 1: Revenue Surge */}
        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:border-purple-500/30 transition-all space-y-2">
          <div className="flex items-center justify-between text-emerald-400 text-xs font-bold">
            <span className="flex items-center gap-1.5"><TrendingUp className="w-4 h-4" /> Revenue Surge</span>
            <span>+24.8%</span>
          </div>
          <p className="text-xs text-slate-300">
            Friday dinner rush generated <strong>{currency}14,850</strong>. Weekend orders projected to break all-time records.
          </p>
        </div>

        {/* Metric 2: Bestseller & Low Performer */}
        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:border-purple-500/30 transition-all space-y-2">
          <div className="flex items-center justify-between text-purple-300 text-xs font-bold">
            <span className="flex items-center gap-1.5"><Flame className="w-4 h-4 text-amber-400" /> Bestseller vs Slow Item</span>
          </div>
          <p className="text-xs text-slate-300">
            🔥 <strong>Paneer Butter Masala</strong> is #1. Consider bundling with slow item <strong>Tandoori Roti</strong> to boost margins.
          </p>
        </div>

        {/* Metric 3: AI Recommended Combo */}
        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:border-purple-500/30 transition-all space-y-2">
          <div className="flex items-center justify-between text-purple-400 text-xs font-bold">
            <span className="flex items-center gap-1.5"><Lightbulb className="w-4 h-4 text-yellow-400" /> Suggested AI Combo</span>
            <span>+₹180 Margin</span>
          </div>
          <p className="text-xs text-slate-300">
            "Royal Feast Combo" (Butter Chicken + Garlic Naan + Mango Lassi) can increase average order value by <strong>18%</strong>.
          </p>
        </div>

      </div>

      {/* Target Growth Bar */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-900/30 to-pink-900/30 border border-purple-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Target className="w-5 h-5 text-purple-400 shrink-0" />
          <div>
            <p className="text-xs font-bold text-white">Monthly Target Projection: {currency}3,50,000</p>
            <p className="text-[11px] text-slate-400">On track to surpass goal by Day 24 based on current velocity.</p>
          </div>
        </div>
        <div className="w-full sm:w-48 bg-slate-900 rounded-full h-2.5 overflow-hidden border border-white/10 shrink-0">
          <div className="bg-gradient-to-r from-[#7C3AED] to-[#A855F7] h-full rounded-full w-[78%] shadow-glow" />
        </div>
      </div>

    </div>
  );
};

export default AiInsightsWidget;
