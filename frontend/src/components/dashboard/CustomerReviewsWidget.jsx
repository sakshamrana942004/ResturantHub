import React from 'react';
import { Star, MessageSquareQuote, ThumbsUp } from 'lucide-react';

const CustomerReviewsWidget = () => {
  const reviews = [
    {
      id: 1,
      name: 'Ananya Roy',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80',
      stars: 5,
      comment: 'The Butter Chicken Special and Garlic Naan were out of this world! Super fast delivery via WhatsApp updates.',
      time: '2 hours ago'
    },
    {
      id: 2,
      name: 'Vikram Singh',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
      stars: 5,
      comment: 'Paneer Butter Masala was perfectly spiced. QR ordering on table was so smooth!',
      time: '5 hours ago'
    }
  ];

  return (
    <div className="p-6 rounded-20 glass-card border border-white/10 shadow-glass space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
          Customer Ratings & Reviews
        </h3>
        <span className="text-xs font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-full">
          4.9 ★ (184 reviews)
        </span>
      </div>

      <div className="space-y-3">
        {reviews.map((r) => (
          <div key={r.id} className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img src={r.avatar} alt={r.name} className="w-8 h-8 rounded-full object-cover border border-white/10" />
                <div>
                  <h4 className="text-xs font-bold text-white">{r.name}</h4>
                  <div className="flex items-center gap-0.5">
                    {Array(r.stars).fill(0).map((_, i) => (
                      <Star key={i} className="w-3 h-3 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                </div>
              </div>
              <span className="text-[10px] text-slate-500">{r.time}</span>
            </div>
            <p className="text-xs text-slate-300 italic">"{r.comment}"</p>
            <div className="flex justify-end pt-1">
              <button className="text-[11px] font-semibold text-purple-400 hover:underline flex items-center gap-1">
                <MessageSquareQuote className="w-3 h-3" /> Reply
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CustomerReviewsWidget;
