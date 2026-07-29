import React from 'react';
import { MapPin, Clock, MessageSquare, UtensilsCrossed, PhoneCall, QrCode } from 'lucide-react';

const StoreHeader = ({ restaurant, tableNo }) => {
  if (!restaurant) return null;

  return (
    <div className="relative rounded-3xl overflow-hidden glass-card border border-white/10 shadow-2xl mb-8">
      {/* Banner Background */}
      <div className="h-44 sm:h-56 w-full relative overflow-hidden bg-slate-900">
        <img
          src={restaurant.banner}
          alt={restaurant.name}
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
        
        {tableNo && (
          <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-brand-600/90 text-white font-extrabold text-xs shadow-glow flex items-center gap-1.5 border border-brand-400">
            <QrCode className="w-4 h-4" /> Table #{tableNo}
          </div>
        )}
      </div>

      {/* Restaurant Header Content */}
      <div className="px-6 pb-6 pt-0 relative -mt-16 sm:-mt-20 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
        <div className="flex items-end gap-4">
          <img
            src={restaurant.logo}
            alt={restaurant.name}
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover border-4 border-slate-950 shadow-glow bg-slate-900 shrink-0"
          />
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {restaurant.name}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-lg line-clamp-2">
              {restaurant.description || 'Welcome to our digital restaurant menu! Browse dishes and order.'}
            </p>
          </div>
        </div>

        {/* Quick Details Pills */}
        <div className="flex flex-wrap gap-2 text-xs font-semibold shrink-0">
          <span className="px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-brand-400" />
            {restaurant.openingHours}
          </span>
          {restaurant.address && (
            <span className="px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-pink-400" />
              {restaurant.address}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default StoreHeader;
