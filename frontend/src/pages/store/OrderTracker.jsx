import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, CheckCircle2, Flame, Truck, XCircle, ShoppingBag, UtensilsCrossed, PhoneCall } from 'lucide-react';
import Skeleton from '../../components/common/Skeleton';
import api from '../../services/api';

const OrderTracker = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchStatus = async () => {
    try {
      const res = await api.get(`/orders/track/${id}`);
      if (res.data.success) {
        setOrder(res.data.order);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatus();
    const interval = setInterval(fetchStatus, 8000);
    return () => clearInterval(interval);
  }, [id]);

  const steps = [
    { key: 'pending', label: 'Order Received', icon: Clock },
    { key: 'preparing', label: 'Chef Preparing', icon: Flame },
    { key: 'out_for_delivery', label: 'Out for Delivery / Table', icon: Truck },
    { key: 'completed', label: 'Completed', icon: CheckCircle2 }
  ];

  const getStepIndex = (status) => {
    switch (status) {
      case 'pending': return 0;
      case 'preparing': return 1;
      case 'out_for_delivery': return 2;
      case 'completed': return 3;
      default: return 0;
    }
  };

  const currentStep = getStepIndex(order?.status);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-xl space-y-6">
        
        {loading ? (
          <Skeleton variant="rectangular" height={350} />
        ) : !order ? (
          <div className="p-8 rounded-3xl glass-card text-center space-y-4">
            <UtensilsCrossed className="w-10 h-10 text-slate-600 mx-auto" />
            <h3 className="text-xl font-bold text-white">Order Status Unavailable</h3>
            <p className="text-xs text-slate-400">Invalid order reference link.</p>
          </div>
        ) : (
          <div className="p-6 sm:p-8 rounded-3xl glass-card border border-white/10 shadow-2xl space-y-6 bg-slate-900/90">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-bold text-brand-400 uppercase tracking-wider">
                  Live Order Tracker
                </span>
                <h2 className="text-2xl font-extrabold text-white">{order.orderNumber}</h2>
              </div>

              <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-brand-500/20 text-brand-300 border border-brand-500/30 capitalize">
                {order.orderType.replace('_', ' ')} {order.tableNumber && `• Table #${order.tableNumber}`}
              </span>
            </div>

            {/* Stepper Progress Bar */}
            <div className="relative pt-4 pb-2">
              <div className="flex items-center justify-between relative z-10">
                {steps.map((st, i) => {
                  const Icon = st.icon;
                  const isDone = i <= currentStep;
                  const isCurrent = i === currentStep;

                  return (
                    <div key={st.key} className="flex flex-col items-center gap-2 flex-1 text-center">
                      <div
                        className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all ${
                          isDone
                            ? 'bg-brand-600 text-white shadow-glow border border-brand-400'
                            : 'bg-slate-900 text-slate-600 border border-slate-800'
                        } ${isCurrent ? 'ring-4 ring-brand-500/30 scale-110' : ''}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className={`text-[10px] sm:text-xs font-bold ${isDone ? 'text-white' : 'text-slate-500'}`}>
                        {st.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Order Items Breakdown */}
            <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Your Order Items</h4>
              <div className="space-y-1.5 pt-1">
                {order.items.map((it, idx) => (
                  <div key={idx} className="flex justify-between text-xs text-slate-300">
                    <span>{it.name} x{it.quantity}</span>
                    <span className="font-bold">{order.restaurant?.currency || '$'}{(it.price * it.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="pt-2 border-t border-slate-800 flex justify-between text-sm font-extrabold text-white">
                <span>Total Paid/Due</span>
                <span className="text-brand-400">{order.restaurant?.currency || '$'}{order.grandTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Store Contact Footer */}
            <div className="text-center pt-2">
              <p className="text-xs text-slate-400">
                Prepared by <strong className="text-white">{order.restaurant?.name}</strong>
              </p>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default OrderTracker;
