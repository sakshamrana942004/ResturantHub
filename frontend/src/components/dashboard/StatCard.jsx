import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

const StatCard = ({
  title,
  value,
  prefix = '',
  suffix = '',
  trend = '+12.5%',
  trendType = 'up',
  icon: Icon,
  color = 'purple',
  sparklineData = [10, 18, 14, 25, 20, 32, 28]
}) => {
  const colorGradients = {
    purple: 'from-[#7C3AED] to-[#A855F7] text-white shadow-glow',
    emerald: 'from-emerald-600 to-teal-400 text-white shadow-glow-success',
    amber: 'from-amber-500 to-orange-400 text-white shadow-glow',
    indigo: 'from-indigo-600 to-purple-500 text-white shadow-glow',
    rose: 'from-rose-600 to-pink-500 text-white shadow-glow',
    blue: 'from-blue-600 to-cyan-400 text-white shadow-glow'
  };

  const gradientClass = colorGradients[color] || colorGradients.purple;

  // Render SVG Sparkline
  const min = Math.min(...sparklineData);
  const max = Math.max(...sparklineData);
  const points = sparklineData
    .map((val, index) => {
      const x = (index / (sparklineData.length - 1)) * 100;
      const y = 30 - ((val - min) / (max - min || 1)) * 24;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <motion.div
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className="p-5 rounded-20 glass-card glass-card-hover relative overflow-hidden flex flex-col justify-between"
    >
      {/* Background Accent Blur */}
      <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />

      {/* Top Header */}
      <div className="flex items-center justify-between gap-3">
        <div className={`p-3 rounded-2xl bg-gradient-to-tr ${gradientClass} shrink-0`}>
          <Icon className="w-5 h-5" />
        </div>
        <span
          className={`inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-1 rounded-full border ${
            trendType === 'up'
              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
              : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
          }`}
        >
          {trendType === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {trend}
        </span>
      </div>

      {/* Value & Sparkline Row */}
      <div className="mt-4 flex items-end justify-between gap-2">
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{title}</p>
          <h3 className="text-2xl font-extrabold text-white tracking-tight mt-0.5">
            {prefix}{typeof value === 'number' ? value.toLocaleString() : value}{suffix}
          </h3>
        </div>

        {/* Mini Sparkline Chart */}
        <div className="w-20 h-9 shrink-0">
          <svg className="w-full h-full overflow-visible" viewBox="0 0 100 30">
            <polyline
              fill="none"
              stroke={trendType === 'up' ? '#22C55E' : '#EF4444'}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={points}
            />
          </svg>
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;
