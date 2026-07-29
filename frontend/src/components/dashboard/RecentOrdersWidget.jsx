import React from 'react';
import { ShoppingBag, Clock, AlertCircle, Truck, CheckCircle2, XCircle } from 'lucide-react';

const RecentOrdersWidget = ({ orders = [], currency = '$' }) => {
  const statusBadges = {
    pending: { label: 'Pending', bg: 'bg-amber-500/10 text-amber-400 border-amber-500/20', icon: Clock },
    preparing: { label: 'Preparing', bg: 'bg-brand-500/10 text-brand-400 border-brand-500/20', icon: AlertCircle },
    out_for_delivery: { label: 'Out for Delivery', bg: 'bg-purple-500/10 text-purple-400 border-purple-500/20', icon: Truck },
    completed: { label: 'Completed', bg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20', icon: CheckCircle2 },
    cancelled: { label: 'Cancelled', bg: 'bg-rose-500/10 text-rose-400 border-rose-500/20', icon: XCircle }
  };

  return (
    <div className="p-6 sm:p-8 rounded-3xl glass-card border border-white/10 shadow-glass space-y-6">
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShoppingBag className="w-5 h-5 text-brand-400" />
          <h3 className="text-lg font-bold text-white">Recent Orders Feed</h3>
        </div>
        <span className="text-xs font-semibold text-brand-400 cursor-pointer hover:underline">
          View Pipeline →
        </span>
      </div>

      <div className="space-y-3">
        {orders.length === 0 ? (
          <p className="text-xs text-slate-500 font-semibold py-6 text-center">No orders recorded yet</p>
        ) : (
          orders.map((order, index) => {
            const badge = statusBadges[order.status] || statusBadges.pending;
            const BadgeIcon = badge.icon;
            const total = Number(order.total || order.grandTotal || 0);

            // Safe formatting for order items (whether array or number)
            let itemsSummary = '';
            if (Array.isArray(order.items)) {
              itemsSummary = order.items
                .map((i) => (typeof i === 'string' ? i : `${i.name || 'Dish'} x${i.quantity || 1}`))
                .join(', ');
            } else if (order.itemsCount) {
              itemsSummary = `${order.itemsCount} item(s)`;
            } else {
              itemsSummary = 'Food items order';
            }

            return (
              <div
                key={order._id || order.id || index}
                className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800/80 hover:border-slate-700 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-mono font-bold text-slate-400">{order.id || order.orderNumber}</span>
                    <span className="text-sm font-bold text-white">{order.customer || order.customerName}</span>
                    <span className="text-[11px] text-slate-500">• {order.time || 'Recent'}</span>
                  </div>
                  <p className="text-xs text-slate-300 font-medium">{itemsSummary}</p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                  <span className="text-sm font-extrabold text-white">
                    {currency}{total.toFixed(2)}
                  </span>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold border flex items-center gap-1.5 ${badge.bg}`}>
                    <BadgeIcon className="w-3.5 h-3.5" />
                    {badge.label}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>

    </div>
  );
};

export default RecentOrdersWidget;
