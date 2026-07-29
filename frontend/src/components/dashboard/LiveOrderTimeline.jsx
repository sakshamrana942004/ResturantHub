import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, Truck, ChefHat, ShoppingBag } from 'lucide-react';

const LiveOrderTimeline = () => {
  const steps = [
    { title: 'Order Received', desc: 'Rahul S. placed Order #ORD-9821 (₹430.50)', time: '14:32 PM', status: 'completed', icon: ShoppingBag },
    { title: 'Accepted by Kitchen', desc: 'Chef confirmed order preparation', time: '14:34 PM', status: 'completed', icon: CheckCircle2 },
    { title: 'Preparing Dish', desc: 'Paneer Butter Masala & Garlic Naan on flame', time: '14:36 PM', status: 'current', icon: ChefHat },
    { title: 'Ready for Pickup / Delivery', desc: 'Packing in insulated thermal box', time: '14:48 PM', status: 'upcoming', icon: Clock },
    { title: 'Out for Delivery', desc: 'Rider assigned via WhatsApp notification', time: 'Pending', status: 'upcoming', icon: Truck }
  ];

  return (
    <div className="p-6 rounded-20 glass-card border border-white/10 shadow-glass space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <ChefHat className="w-5 h-5 text-purple-400" />
          Live Order Processing Timeline
        </h3>
        <span className="text-[11px] font-mono font-bold text-purple-400">#ORD-9821</span>
      </div>

      <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-white/10">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isCompleted = step.status === 'completed';
          const isCurrent = step.status === 'current';

          return (
            <div key={idx} className="relative flex items-start gap-4">
              <div
                className={`absolute -left-6 top-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                  isCompleted
                    ? 'bg-emerald-500 text-white shadow-glow-success'
                    : isCurrent
                    ? 'bg-purple-600 text-white shadow-glow animate-pulse'
                    : 'bg-slate-800 text-slate-500 border border-slate-700'
                }`}
              >
                <Icon className="w-3 h-3" />
              </div>

              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <h4 className={`text-xs font-bold ${isCurrent ? 'text-purple-300' : isCompleted ? 'text-white' : 'text-slate-400'}`}>
                    {step.title}
                  </h4>
                  <span className="text-[10px] text-slate-500 font-mono">{step.time}</span>
                </div>
                <p className="text-[11px] text-slate-400">{step.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LiveOrderTimeline;
