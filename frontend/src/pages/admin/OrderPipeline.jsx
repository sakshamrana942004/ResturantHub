import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingBag,
  Clock,
  Flame,
  Truck,
  CheckCircle2,
  XCircle,
  Volume2,
  VolumeX,
  RefreshCw,
  MessageSquare,
  ChevronRight,
  PhoneCall,
  User,
  QrCode
} from 'lucide-react';
import AdminLayout from '../../components/layout/AdminLayout';
import Button from '../../components/common/Button';
import Toast from '../../components/common/Toast';
import Skeleton from '../../components/common/Skeleton';
import api from '../../services/api';

const OrderPipeline = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [currency, setCurrency] = useState('$');
  const [toast, setToast] = useState({ isOpen: false, message: '', type: 'success' });
  const [activeTab, setActiveTab] = useState('ALL');

  const previousCountRef = useRef(0);

  // Play Web Audio Chime on New Order
  const playNewOrderChime = () => {
    if (!audioEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5 note
      osc.frequency.setValueAtTime(880, audioCtx.currentTime + 0.15); // A5 note
      gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.5);
    } catch (e) {
      console.error(e);
    }
  };

  const fetchOrders = async (isManual = false) => {
    if (isManual) setLoading(true);
    try {
      const res = await api.get('/orders');
      if (res.data.success) {
        const fetchedOrders = res.data.orders;
        
        // Trigger audio bell if new orders arrived
        if (fetchedOrders.length > previousCountRef.current && previousCountRef.current > 0) {
          playNewOrderChime();
          setToast({ isOpen: true, message: '🔔 New Order Received!', type: 'success' });
        }
        previousCountRef.current = fetchedOrders.length;
        setOrders(fetchedOrders);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Poll orders every 10 seconds for real-time order updates
  useEffect(() => {
    fetchOrders(true);
    const interval = setInterval(() => {
      fetchOrders(false);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      const res = await api.put(`/orders/${id}/status`, { status: newStatus });
      if (res.data.success) {
        setToast({ isOpen: true, message: `Order updated to ${newStatus.replace('_', ' ')}`, type: 'success' });
        fetchOrders(false);
      }
    } catch (err) {
      console.error(err);
      setToast({ isOpen: true, message: 'Failed to update order status.', type: 'error' });
    }
  };

  // Trigger WhatsApp notification message to customer
  const handleNotifyWhatsApp = (order) => {
    const phone = order.customerPhone.replace(/[^0-9]/g, '');
    let statusText = order.status.replace('_', ' ').toUpperCase();
    let text = `Hi ${order.customerName}! Your order *${order.orderNumber}* at the restaurant is now *${statusText}*.`;
    if (order.status === 'preparing') text += ` 👨‍🍳 Chef is preparing your delicious meal now!`;
    if (order.status === 'out_for_delivery') text += ` 🛵 Driver is on the way with your food!`;
    if (order.status === 'completed') text += ` 🎉 Thank you for dining with us! Enjoy your food!`;

    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const columns = [
    { key: 'pending', label: '⏳ Pending', bg: 'bg-amber-500/10 border-amber-500/20 text-amber-400' },
    { key: 'preparing', label: '👨‍🍳 Kitchen Preparing', bg: 'bg-brand-500/10 border-brand-500/20 text-brand-400' },
    { key: 'out_for_delivery', label: '🛵 Out for Delivery', bg: 'bg-purple-500/10 border-purple-500/20 text-purple-400' },
    { key: 'completed', label: '✅ Completed', bg: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' },
    { key: 'cancelled', label: '❌ Cancelled', bg: 'bg-rose-500/10 border-rose-500/20 text-rose-400' }
  ];

  return (
    <AdminLayout>
      <Toast
        isOpen={toast.isOpen}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast((prev) => ({ ...prev, isOpen: false }))}
      />

      <div className="space-y-8 pb-12">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Real-Time Orders Pipeline
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Live Kanban pipeline tracking orders from kitchen prep to customer delivery.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setAudioEnabled(!audioEnabled)}
              className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-2 ${
                audioEnabled
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                  : 'bg-slate-900 text-slate-500 border-slate-800'
              }`}
            >
              {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              {audioEnabled ? 'Order Bell On' : 'Bell Muted'}
            </button>

            <button
              onClick={() => fetchOrders(true)}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Pipeline Columns Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
          {columns.map((col) => {
            const colOrders = orders.filter((o) => o.status === col.key);

            return (
              <div
                key={col.key}
                className="p-4 rounded-3xl glass-card border border-white/10 shadow-glass space-y-4 bg-slate-950/80 min-h-[500px]"
              >
                {/* Column Header */}
                <div className={`p-3 rounded-2xl border ${col.bg} flex items-center justify-between`}>
                  <span className="text-xs font-extrabold uppercase tracking-wider">{col.label}</span>
                  <span className="w-5 h-5 rounded-full bg-slate-950/80 text-white text-[11px] font-bold flex items-center justify-center">
                    {colOrders.length}
                  </span>
                </div>

                {/* Orders Stack */}
                <div className="space-y-3">
                  {colOrders.length === 0 ? (
                    <div className="py-12 text-center text-xs text-slate-600 font-semibold">
                      No orders in this stage
                    </div>
                  ) : (
                    colOrders.map((order) => (
                      <motion.div
                        key={order._id}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3 shadow-md"
                      >
                        {/* Order Header */}
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono font-extrabold text-brand-400">
                            {order.orderNumber}
                          </span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300 capitalize">
                            {order.orderType.replace('_', ' ')}
                            {order.tableNumber && ` • T#${order.tableNumber}`}
                          </span>
                        </div>

                        {/* Customer Info */}
                        <div>
                          <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                            <User className="w-3.5 h-3.5 text-slate-400" /> {order.customerName}
                          </h4>
                          <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                            <PhoneCall className="w-3 h-3" /> {order.customerPhone}
                          </p>
                        </div>

                        {/* Order Items Summary */}
                        <div className="py-2 border-t border-b border-slate-800/80 space-y-1">
                          {order.items.map((it, idx) => (
                            <div key={idx} className="text-xs text-slate-300 flex justify-between">
                              <span className="truncate max-w-[140px]">{it.name}</span>
                              <span className="font-bold text-slate-400">x{it.quantity}</span>
                            </div>
                          ))}
                        </div>

                        {/* Total & WhatsApp Action */}
                        <div className="flex items-center justify-between pt-1">
                          <span className="text-sm font-extrabold text-white">
                            {currency}{order.grandTotal.toFixed(2)}
                          </span>

                          <button
                            onClick={() => handleNotifyWhatsApp(order)}
                            className="p-1.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold flex items-center gap-1"
                            title="Notify Customer via WhatsApp"
                          >
                            <MessageSquare className="w-3.5 h-3.5" /> WA Update
                          </button>
                        </div>

                        {/* Status Pipeline Step Action Buttons */}
                        <div className="pt-2 flex gap-1.5 flex-wrap">
                          {order.status === 'pending' && (
                            <button
                              onClick={() => handleUpdateStatus(order._id, 'preparing')}
                              className="w-full py-1.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold shadow-glow"
                            >
                              Accept & Prepare →
                            </button>
                          )}

                          {order.status === 'preparing' && (
                            <button
                              onClick={() => handleUpdateStatus(order._id, 'out_for_delivery')}
                              className="w-full py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold"
                            >
                              Out for Delivery / Ready →
                            </button>
                          )}

                          {order.status === 'out_for_delivery' && (
                            <button
                              onClick={() => handleUpdateStatus(order._id, 'completed')}
                              className="w-full py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
                            >
                              Mark Completed ✓
                            </button>
                          )}

                          {order.status !== 'completed' && order.status !== 'cancelled' && (
                            <button
                              onClick={() => handleUpdateStatus(order._id, 'cancelled')}
                              className="text-[10px] text-rose-400 hover:underline mt-1 w-full text-center"
                            >
                              Cancel Order
                            </button>
                          )}
                        </div>

                      </motion.div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </AdminLayout>
  );
};

export default OrderPipeline;
