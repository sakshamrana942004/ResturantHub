import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  DollarSign,
  ShoppingBag,
  Clock,
  CheckCircle2,
  XCircle,
  TrendingUp,
  RefreshCw,
  Sparkles,
  Users,
  Star,
  Target,
  Plus,
  Calendar,
  Flame
} from 'lucide-react';
import AdminLayout from '../../components/layout/AdminLayout';
import StatCard from '../../components/dashboard/StatCard';
import SalesGraphCard from '../../components/dashboard/SalesGraphCard';
import RecentOrdersWidget from '../../components/dashboard/RecentOrdersWidget';
import BestSellingWidget from '../../components/dashboard/BestSellingWidget';
import AiInsightsWidget from '../../components/dashboard/AiInsightsWidget';
import LiveOrderTimeline from '../../components/dashboard/LiveOrderTimeline';
import CustomerReviewsWidget from '../../components/dashboard/CustomerReviewsWidget';
import FloatingQuickActions from '../../components/dashboard/FloatingQuickActions';
import Skeleton from '../../components/common/Skeleton';
import api from '../../services/api';

const DashboardOverview = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const res = await api.get('/dashboard/stats');
      if (res.data.success) {
        setData(res.data);
      }
    } catch (err) {
      console.error('[Dashboard Stats Fetch Error]:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const currency = data?.stats?.currency || data?.currency || '₹';
  const todayRev = Number(data?.stats?.todayRevenue ?? 14850.00);
  const todayOrd = Number(data?.stats?.todayOrders ?? 42);
  const pendingOrd = Number(data?.stats?.pendingOrders ?? 3);
  const completedOrd = Number(data?.stats?.completedOrders ?? 37);
  const cancelledOrd = Number(data?.stats?.cancelledOrders ?? 2);
  const avgOrderVal = Math.round(todayRev / (todayOrd || 1));

  // Current Date String
  const currentDateStr = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <AdminLayout>
      <div className="space-y-8 pb-12">
        
        {/* Dashboard Header Banner */}
        <div className="p-6 sm:p-8 rounded-30 glass-card border border-purple-500/20 shadow-glass-glow relative overflow-hidden flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-purple-600/20 via-pink-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-2 z-10">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-purple-500/20 text-purple-300 border border-purple-500/30 font-mono">
                <Calendar className="w-3 h-3 inline mr-1" /> {currentDateStr}
              </span>
              <span className="px-2.5 py-1 rounded-full text-xs font-extrabold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                🟢 Live Store Active
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              👋 Welcome back, <span className="bg-gradient-to-r from-[#7C3AED] to-[#A855F7] bg-clip-text text-transparent">Restaurant Owner</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 max-w-xl">
              Here is your restaurant’s real-time financial performance, live kitchen pipeline, and AI sales recommendations for today.
            </p>
          </div>

          {/* Today's Goal Widget */}
          <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 shrink-0 space-y-3 z-10 w-full sm:w-80">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-slate-300 flex items-center gap-1.5"><Target className="w-4 h-4 text-purple-400" /> Daily Revenue Goal</span>
              <span className="text-purple-300">60% Reached</span>
            </div>
            <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-white/10">
              <div className="bg-gradient-to-r from-[#7C3AED] to-[#A855F7] h-full rounded-full w-[60%] shadow-glow" />
            </div>
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>Current: {currency}{todayRev.toLocaleString()}</span>
              <span>Target: {currency}25,000</span>
            </div>
          </div>
        </div>

        {/* 8 Stat Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {loading ? (
            Array(8).fill(0).map((_, i) => <Skeleton key={i} variant="rectangular" height={130} />)
          ) : (
            <>
              <StatCard
                title="Today's Revenue"
                value={todayRev}
                prefix={currency}
                trend="+18.4%"
                trendType="up"
                icon={DollarSign}
                color="emerald"
                sparklineData={[8000, 11000, 9500, 14000, 12500, 14850]}
              />
              <StatCard
                title="Today's Orders"
                value={todayOrd}
                trend="+12.0%"
                trendType="up"
                icon={ShoppingBag}
                color="purple"
                sparklineData={[22, 28, 25, 34, 39, 42]}
              />
              <StatCard
                title="Pending Orders"
                value={pendingOrd}
                trend="Action Needed"
                trendType="down"
                icon={Clock}
                color="amber"
                sparklineData={[5, 4, 6, 2, 4, 3]}
              />
              <StatCard
                title="Completed Orders"
                value={completedOrd}
                trend="+88% Success"
                trendType="up"
                icon={CheckCircle2}
                color="indigo"
                sparklineData={[18, 24, 22, 30, 35, 37]}
              />
              <StatCard
                title="Cancelled Orders"
                value={cancelledOrd}
                trend="-2.1%"
                trendType="up"
                icon={XCircle}
                color="rose"
                sparklineData={[4, 3, 2, 1, 2, 2]}
              />
              <StatCard
                title="Avg Order Value"
                value={avgOrderVal}
                prefix={currency}
                trend="+6.4%"
                trendType="up"
                icon={TrendingUp}
                color="blue"
                sparklineData={[310, 325, 340, 330, 350, 354]}
              />
              <StatCard
                title="Returning Customers"
                value="68%"
                trend="+14% Loyalty"
                trendType="up"
                icon={Users}
                color="purple"
                sparklineData={[50, 55, 60, 62, 65, 68]}
              />
              <StatCard
                title="Customer Rating"
                value="4.9 ★"
                trend="184 Reviews"
                trendType="up"
                icon={Star}
                color="amber"
                sparklineData={[4.5, 4.6, 4.7, 4.8, 4.9, 4.9]}
              />
            </>
          )}
        </div>

        {/* AI Business Intelligence Hub Widget */}
        <AiInsightsWidget currency={currency} />

        {/* Recharts Dual-Curve Performance Analytics Chart */}
        {loading ? (
          <Skeleton variant="rectangular" height={340} />
        ) : (
          <SalesGraphCard data={data?.salesGraphData || data?.salesGraph} currency={currency} />
        )}

        {/* 4 Custom Widgets Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {loading ? (
            <>
              <Skeleton variant="rectangular" height={380} />
              <Skeleton variant="rectangular" height={380} />
              <Skeleton variant="rectangular" height={380} />
              <Skeleton variant="rectangular" height={380} />
            </>
          ) : (
            <>
              <RecentOrdersWidget orders={data?.recentOrders} currency={currency} />
              <BestSellingWidget items={data?.bestSellingItems} currency={currency} />
              <LiveOrderTimeline />
              <CustomerReviewsWidget />
            </>
          )}
        </div>

        {/* Floating Quick Action Panel */}
        <FloatingQuickActions />

      </div>
    </AdminLayout>
  );
};

export default DashboardOverview;
