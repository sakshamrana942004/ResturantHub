import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine
} from 'recharts';
import { TrendingUp, Calendar, Zap, DollarSign } from 'lucide-react';

const SalesGraphCard = ({ data = [], currency = '₹' }) => {
  const [timeframe, setTimeframe] = useState('7D');

  const defaultData7D = [
    { day: 'Mon', revenue: 8400, orders: 24 },
    { day: 'Tue', revenue: 11200, orders: 32 },
    { day: 'Wed', revenue: 9600, orders: 28 },
    { day: 'Thu', revenue: 14500, orders: 39 },
    { day: 'Fri', revenue: 22000, orders: 58 },
    { day: 'Sat', revenue: 28500, orders: 74 },
    { day: 'Sun', revenue: 24000, orders: 62 }
  ];

  const chartData = data && data.length > 0 ? data : defaultData7D;

  const totalRevenue = chartData.reduce((acc, curr) => acc + Number(curr.revenue || 0), 0);
  const avgRevenue = Math.round(totalRevenue / (chartData.length || 1));
  const peakDayObj = chartData.reduce((max, obj) => (obj.revenue > max.revenue ? obj : max), chartData[0]);

  // Custom Glassmorphic Tooltip
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3 rounded-2xl glass-card border border-white/20 shadow-glass text-xs space-y-1 z-50">
          <p className="font-extrabold text-white">{label}</p>
          <div className="flex items-center gap-2 text-purple-300">
            <span className="w-2 h-2 rounded-full bg-[#7C3AED]" />
            <span>Revenue: <strong className="text-white">{currency}{payload[0].value.toLocaleString()}</strong></span>
          </div>
          {payload[1] && (
            <div className="flex items-center gap-2 text-emerald-300">
              <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
              <span>Orders: <strong className="text-white">{payload[1].value} orders</strong></span>
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="p-6 sm:p-8 rounded-20 glass-card border border-white/10 shadow-glass space-y-6">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
              <TrendingUp className="w-4 h-4" />
            </div>
            <h3 className="text-lg font-extrabold text-white tracking-tight">
              Revenue & Order Trends
            </h3>
            <span className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
              <Zap className="w-3 h-3 fill-current" /> Peak: {peakDayObj?.day} ({currency}{peakDayObj?.revenue})
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Real-time performance analytics with dual trend projections.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex items-center gap-1 p-1 rounded-2xl bg-[#09090b] border border-white/[0.08] w-fit">
          {['7D', '30D', '365D'].map((t) => (
            <button
              key={t}
              onClick={() => setTimeframe(t)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                timeframe === t
                  ? 'bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-white shadow-glow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {t === '7D' ? '7 Days' : t === '30D' ? '30 Days' : '365 Days'}
            </button>
          ))}
        </div>
      </div>

      {/* Recharts Area Chart Canvas */}
      <div className="h-80 w-full pt-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.45} />
                <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22C55E" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" />
            <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} tickLine={false} />
            <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            
            <ReferenceLine y={avgRevenue} stroke="#A855F7" strokeDasharray="4 4" label={{ value: `Avg: ${currency}${avgRevenue}`, fill: '#A855F7', fontSize: 10 }} />

            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#7C3AED"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorRevenue)"
            />
            <Area
              type="monotone"
              dataKey="orders"
              stroke="#22C55E"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorOrders)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Chart Legend Footer */}
      <div className="flex items-center justify-between border-t border-white/[0.08] pt-4 text-xs">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#7C3AED] shadow-glow" />
            <span className="text-slate-300 font-semibold">Revenue ({currency})</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#22C55E]" />
            <span className="text-slate-300 font-semibold">Order Volume</span>
          </div>
        </div>
        <span className="text-slate-400 font-mono text-[11px]">Average Daily: {currency}{avgRevenue}</span>
      </div>

    </div>
  );
};

export default SalesGraphCard;
