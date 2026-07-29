import React from 'react';
import { Award, Flame } from 'lucide-react';

const BestSellingWidget = ({ items = [], currency = '$' }) => {
  return (
    <div className="p-6 sm:p-8 rounded-3xl glass-card border border-white/10 shadow-glass space-y-6">
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Flame className="w-5 h-5 text-amber-400" />
          <h3 className="text-lg font-bold text-white">Best Selling Food Items</h3>
        </div>
        <span className="text-xs font-semibold text-slate-400">Top Rankers</span>
      </div>

      <div className="space-y-3">
        {items.length === 0 ? (
          <p className="text-xs text-slate-500 font-semibold py-6 text-center">No sales records yet</p>
        ) : (
          items.map((item, index) => {
            const revenue = Number(item.revenue || 0);
            return (
              <div
                key={item._id || item.id || item.name || index}
                className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800/80 flex items-center justify-between gap-3 hover:border-amber-500/30 transition-all"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold flex items-center justify-center shrink-0">
                    #{index + 1}
                  </span>
                  <img
                    src={item.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=300&q=80'}
                    alt={item.name}
                    className="w-10 h-10 rounded-xl object-cover border border-slate-700 shrink-0"
                  />
                  <div className="truncate">
                    <h4 className="text-xs sm:text-sm font-bold text-white truncate">{item.name}</h4>
                    <p className="text-[11px] text-slate-400 font-medium">{item.category}</p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-xs sm:text-sm font-extrabold text-amber-400">
                    {currency}{revenue.toFixed(2)}
                  </div>
                  <p className="text-[10px] text-slate-400 font-semibold">{item.salesCount || 0} sold</p>
                </div>
              </div>
            );
          })
        )}
      </div>

    </div>
  );
};

export default BestSellingWidget;
