import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Store, 
  Plus, 
  Percent, 
  TrendingUp, 
  DollarSign, 
  ShoppingBag, 
  Bike, 
  Users, 
  Search, 
  Filter, 
  Tag, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Trash2, 
  Power, 
  ExternalLink, 
  Sliders, 
  ArrowUpRight,
  Sparkles,
  Layers,
  ChevronRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Coupon, Order, Restaurant } from '../../types';
import { AddCouponModal } from './modals/AddCouponModal';
import { OnboardRestaurantModal } from './modals/OnboardRestaurantModal';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';

export const AdminDashboard: React.FC = () => {
  const { 
    restaurants, 
    orderHistory, 
    coupons, 
    addCoupon, 
    toggleCouponStatus, 
    deleteCoupon,
    onboardNewRestaurant,
    updateCommissionRate,
    toggleRestaurantOpenStatus,
    setPartnerRestaurantId,
    setViewMode,
    showToast,
    activeRider
  } = useApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'restaurants' | 'orders' | 'coupons' | 'fleet' | 'settings'>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCouponModalOpen, setIsCouponModalOpen] = useState(false);
  const [isOnboardModalOpen, setIsOnboardModalOpen] = useState(false);
  const [platformFeeInput, setPlatformFeeInput] = useState('5');
  const [surgeActive, setSurgeActive] = useState(false);

  // Platform Metrics
  const totalGMV = orderHistory.reduce((sum, o) => sum + (o.grandTotal || 0), 0) + 148500;
  const totalOrdersCount = orderHistory.length + 384;
  const totalPlatformCommission = totalGMV * 0.15;
  const activeRestaurantsCount = restaurants.filter(r => r.isOpen !== false).length;

  // Chart Data
  const weeklyTrendData = [
    { day: 'Mon', gmv: 18400, orders: 48, commission: 2760 },
    { day: 'Tue', gmv: 21200, orders: 56, commission: 3180 },
    { day: 'Wed', gmv: 24500, orders: 64, commission: 3675 },
    { day: 'Thu', gmv: 28900, orders: 76, commission: 4335 },
    { day: 'Fri', gmv: 38200, orders: 98, commission: 5730 },
    { day: 'Sat', gmv: 49800, orders: 128, commission: 7470 },
    { day: 'Sun (Today)', gmv: 54600, orders: 142, commission: 8190 },
  ];

  const categoryDistribution = [
    { name: 'Biryani & Kebabs', value: 42, color: '#E23744' },
    { name: 'Pizza & Pasta', value: 24, color: '#FF7E8B' },
    { name: 'North Indian Thali', value: 18, color: '#24963F' },
    { name: 'Burgers & Wraps', value: 16, color: '#F4A261' },
  ];

  const handleOpenPartnerPortal = (restaurantId: string) => {
    setPartnerRestaurantId(restaurantId);
    setViewMode('restaurant-portal');
    showToast(`Switched to partner portal for ${restaurants.find(r => r.id === restaurantId)?.name}`);
  };

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-stone-100 flex flex-col font-sans">
      {/* Top Super Admin Header */}
      <header className="sticky top-0 z-40 bg-[#1C1C1C] border-b border-stone-800 px-6 py-3.5 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          
          {/* Logo & Super Admin Badge */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#E23744] flex items-center justify-center font-black text-white text-xl shadow-lg shadow-[#E23744]/20">
              Z
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-black text-xl text-white tracking-tight">
                  ZIPTO<span className="text-[#E23744]">.</span> Admin
                </span>
                <span className="bg-[#E23744]/20 text-[#E23744] border border-[#E23744]/30 text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Platform Headquarters
                </span>
              </div>
              <span className="text-[11px] text-stone-400">Master Operations, Partner Network & System Analytics</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setIsOnboardModalOpen(true)}
              className="bg-[#1C1C1C] hover:bg-stone-800 text-stone-200 border border-stone-700 px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-sm"
            >
              <Store className="w-3.5 h-3.5 text-[#E23744]" />
              <span>+ Onboard Restaurant</span>
            </button>

            <button
              onClick={() => setIsCouponModalOpen(true)}
              className="bg-[#E23744] hover:bg-[#c82b37] text-white px-3.5 py-2 rounded-xl text-xs font-black transition flex items-center gap-1.5 shadow-lg shadow-[#E23744]/20"
            >
              <Tag className="w-3.5 h-3.5" />
              <span>+ Create Promo Coupon</span>
            </button>
          </div>
        </div>
      </header>

      {/* Admin Navigation Sub-Bar */}
      <div className="bg-[#1C1C1C]/80 border-b border-stone-800 px-6 py-2">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-1 overflow-x-auto py-1">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition shrink-0 ${
                activeTab === 'overview'
                  ? 'bg-[#E23744] text-white shadow-md shadow-[#E23744]/20'
                  : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800/60'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              <span>Overview & Analytics</span>
            </button>

            <button
              onClick={() => setActiveTab('restaurants')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition shrink-0 ${
                activeTab === 'restaurants'
                  ? 'bg-[#E23744] text-white shadow-md shadow-[#E23744]/20'
                  : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800/60'
              }`}
            >
              <Store className="w-4 h-4" />
              <span>Restaurants ({restaurants.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('orders')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition shrink-0 ${
                activeTab === 'orders'
                  ? 'bg-[#E23744] text-white shadow-md shadow-[#E23744]/20'
                  : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800/60'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Live Orders ({orderHistory.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('coupons')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition shrink-0 ${
                activeTab === 'coupons'
                  ? 'bg-[#E23744] text-white shadow-md shadow-[#E23744]/20'
                  : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800/60'
              }`}
            >
              <Tag className="w-4 h-4" />
              <span>Coupons & Offers ({coupons.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('fleet')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition shrink-0 ${
                activeTab === 'fleet'
                  ? 'bg-[#E23744] text-white shadow-md shadow-[#E23744]/20'
                  : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800/60'
              }`}
            >
              <Bike className="w-4 h-4" />
              <span>Delivery Fleet</span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition shrink-0 ${
                activeTab === 'settings'
                  ? 'bg-[#E23744] text-white shadow-md shadow-[#E23744]/20'
                  : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800/60'
              }`}
            >
              <Sliders className="w-4 h-4" />
              <span>Platform Settings</span>
            </button>
          </div>

          <div className="hidden lg:flex items-center gap-3 text-xs text-stone-400 font-medium">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#24963F] animate-pulse"></span>
              Server Status: <strong>Operational (99.98%)</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 space-y-6">
        
        {/* ======================================================== */}
        {/* TAB 1: OVERVIEW & ANALYTICS                              */}
        {/* ======================================================== */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            
            {/* Top KPI Metrics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[#1C1C1C] border border-stone-800 rounded-3xl p-5 space-y-2 shadow-lg">
                <div className="flex items-center justify-between text-stone-400 text-xs font-semibold">
                  <span>Gross Merchandise Value (GMV)</span>
                  <DollarSign className="w-4 h-4 text-[#24963F]" />
                </div>
                <span className="text-3xl font-black text-white block">₹{totalGMV.toLocaleString('en-IN')}</span>
                <span className="text-[11px] text-[#24963F] font-bold flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" /> +24.6% this month
                </span>
              </div>

              <div className="bg-[#1C1C1C] border border-stone-800 rounded-3xl p-5 space-y-2 shadow-lg">
                <div className="flex items-center justify-between text-stone-400 text-xs font-semibold">
                  <span>Total Platform Commission (15%)</span>
                  <TrendingUp className="w-4 h-4 text-[#E23744]" />
                </div>
                <span className="text-3xl font-black text-[#E23744] block">₹{totalPlatformCommission.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
                <span className="text-[11px] text-stone-400 font-medium">Net platform revenue</span>
              </div>

              <div className="bg-[#1C1C1C] border border-stone-800 rounded-3xl p-5 space-y-2 shadow-lg">
                <div className="flex items-center justify-between text-stone-400 text-xs font-semibold">
                  <span>Total Orders Delivered</span>
                  <ShoppingBag className="w-4 h-4 text-sky-400" />
                </div>
                <span className="text-3xl font-black text-white block">{totalOrdersCount}</span>
                <span className="text-[11px] text-sky-400 font-medium">Avg delivery time: 22.4 mins</span>
              </div>

              <div className="bg-[#1C1C1C] border border-stone-800 rounded-3xl p-5 space-y-2 shadow-lg">
                <div className="flex items-center justify-between text-stone-400 text-xs font-semibold">
                  <span>Active Merchants & Fleet</span>
                  <Store className="w-4 h-4 text-purple-400" />
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-white block">{activeRestaurantsCount}/{restaurants.length}</span>
                  <span className="text-xs text-stone-400">Stores Live</span>
                </div>
                <span className="text-[11px] text-purple-400 font-medium">18 Active Riders On-Road</span>
              </div>
            </div>

            {/* Visual Analytics Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Main GMV & Orders Area Chart */}
              <div className="lg:col-span-2 bg-[#1C1C1C] border border-stone-800 rounded-3xl p-6 space-y-4 shadow-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold text-white">Weekly Platform Sales & Commission Revenue</h3>
                    <p className="text-xs text-stone-400">Aggregated daily GMV and commission take-rate</p>
                  </div>
                  <span className="text-xs bg-[#E23744]/10 text-[#E23744] px-3 py-1 rounded-full font-bold border border-[#E23744]/20">
                    Past 7 Days
                  </span>
                </div>

                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={weeklyTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="adminGmv" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#E23744" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#E23744" stopOpacity={0.0} />
                        </linearGradient>
                        <linearGradient id="adminCommission" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#24963F" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#24963F" stopOpacity={0.0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="day" stroke="#78716c" fontSize={11} />
                      <YAxis stroke="#78716c" fontSize={11} />
                      <Tooltip
                        contentStyle={{ backgroundColor: '#1C1C1C', borderColor: '#292524', borderRadius: '12px', fontSize: '12px' }}
                        formatter={(val: any, name: any) => [
                          `₹${val.toLocaleString()}`, 
                          name === 'gmv' ? 'Total GMV' : 'Net Commission (15%)'
                        ]}
                      />
                      <Area type="monotone" dataKey="gmv" stroke="#E23744" strokeWidth={3} fillOpacity={1} fill="url(#adminGmv)" />
                      <Area type="monotone" dataKey="commission" stroke="#24963F" strokeWidth={2} fillOpacity={1} fill="url(#adminCommission)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Category Breakdown Donut / List */}
              <div className="bg-[#1C1C1C] border border-stone-800 rounded-3xl p-6 space-y-4 shadow-xl flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-white">Order Share by Cuisine</h3>
                  <p className="text-xs text-stone-400">Demand distribution across local categories</p>
                </div>

                <div className="h-44 w-full flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={45}
                        outerRadius={70}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {categoryDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{ backgroundColor: '#1C1C1C', borderColor: '#292524', borderRadius: '12px', fontSize: '12px' }}
                        formatter={(val: any) => [`${val}%`, 'Order Volume']}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-2 pt-2 border-t border-stone-800">
                  {categoryDistribution.map((cat) => (
                    <div key={cat.name} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }}></span>
                        <span className="text-stone-300 font-medium">{cat.name}</span>
                      </div>
                      <span className="font-bold text-white">{cat.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 2: RESTAURANTS MANAGEMENT                            */}
        {/* ======================================================== */}
        {activeTab === 'restaurants' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 bg-[#1C1C1C] p-4 rounded-2xl border border-stone-800">
              <div className="flex items-center gap-3">
                <Store className="w-5 h-5 text-[#E23744]" />
                <h3 className="font-bold text-white text-base">Registered Restaurant Partners ({restaurants.length})</h3>
              </div>

              <button
                onClick={() => setIsOnboardModalOpen(true)}
                className="bg-[#E23744] hover:bg-[#c82b37] text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow-lg shadow-[#E23744]/20"
              >
                <Plus className="w-4 h-4" />
                <span>Onboard New Partner</span>
              </button>
            </div>

            {/* Restaurants Table */}
            <div className="bg-[#1C1C1C] border border-stone-800 rounded-3xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#0F0F0F] text-stone-400 font-bold uppercase tracking-wider border-b border-stone-800">
                    <tr>
                      <th className="px-6 py-4">Restaurant & Location</th>
                      <th className="px-4 py-4">Cuisines</th>
                      <th className="px-4 py-4">Rating</th>
                      <th className="px-4 py-4">Status</th>
                      <th className="px-4 py-4">Commission</th>
                      <th className="px-4 py-4">Total Orders</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-800/60 font-medium text-stone-300">
                    {restaurants.map((r) => (
                      <tr key={r.id} className="hover:bg-stone-800/40 transition">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={r.image}
                              alt={r.name}
                              className="w-10 h-10 rounded-xl object-cover border border-stone-800 shrink-0"
                            />
                            <div>
                              <strong className="text-white font-bold block text-sm">{r.name}</strong>
                              <span className="text-[11px] text-stone-400">{r.area} • {r.address}</span>
                            </div>
                          </div>
                        </td>

                        <td className="px-4 py-4">
                          <span className="text-stone-300">{r.cuisine.join(', ')}</span>
                          {r.pureVeg && (
                            <span className="ml-1.5 bg-[#24963F]/20 text-[#24963F] text-[10px] font-bold px-1.5 py-0.5 rounded border border-[#24963F]/30">
                              Veg
                            </span>
                          )}
                        </td>

                        <td className="px-4 py-4">
                          <span className="font-bold text-white">{r.rating} ★</span>
                          <span className="block text-[10px] text-stone-500">({r.ratingCount} reviews)</span>
                        </td>

                        <td className="px-4 py-4">
                          <button
                            onClick={() => toggleRestaurantOpenStatus(r.id)}
                            className={`px-2.5 py-1 rounded-full text-[10px] font-black border flex items-center gap-1.5 transition ${
                              r.isOpen !== false
                                ? 'bg-[#24963F]/20 border-[#24963F]/40 text-[#24963F]'
                                : 'bg-[#E23744]/20 border-[#E23744]/40 text-[#E23744]'
                            }`}
                          >
                            <span className={`w-1.5 h-1.5 rounded-full ${r.isOpen !== false ? 'bg-[#24963F]' : 'bg-[#E23744]'}`}></span>
                            {r.isOpen !== false ? 'ONLINE' : 'OFFLINE'}
                          </button>
                        </td>

                        <td className="px-4 py-4">
                          <div className="flex items-center gap-1.5">
                            <input
                              type="number"
                              min="0"
                              max="40"
                              value={r.commissionRate || 15}
                              onChange={(e) => updateCommissionRate(r.id, Number(e.target.value))}
                              className="w-14 bg-[#0F0F0F] border border-stone-800 rounded-lg px-2 py-1 text-white font-bold text-xs text-center focus:outline-none focus:border-[#E23744]"
                            />
                            <span className="font-bold text-stone-400">%</span>
                          </div>
                        </td>

                        <td className="px-4 py-4">
                          <span className="font-bold text-white">{r.totalOrdersCount || 142}</span>
                          <span className="block text-[10px] text-[#24963F]">₹{(r.totalEarnings || 48000).toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
                        </td>

                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => handleOpenPartnerPortal(r.id)}
                            className="bg-stone-800 hover:bg-stone-700 text-[#E23744] hover:text-[#ff4f5e] px-3 py-1.5 rounded-xl text-xs font-bold border border-stone-700 transition inline-flex items-center gap-1"
                          >
                            <span>Open Partner KDS</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 3: GLOBAL LIVE ORDERS FEED                           */}
        {/* ======================================================== */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <div className="bg-[#1C1C1C] border border-stone-800 rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-[#E23744]" />
                <div>
                  <h3 className="font-bold text-white text-base">Global Real-time Orders Feed</h3>
                  <p className="text-xs text-stone-400">Monitoring all active customer transactions across Bangalore & Jaipur</p>
                </div>
              </div>
              <span className="text-xs bg-[#24963F]/10 text-[#24963F] px-3 py-1 rounded-full font-bold border border-[#24963F]/20 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#24963F] animate-ping"></span>
                Live Syncing
              </span>
            </div>

            <div className="space-y-4">
              {orderHistory.map((ord) => (
                <div
                  key={ord.id}
                  className="bg-[#1C1C1C] border border-stone-800 rounded-3xl p-5 space-y-4 shadow-xl hover:border-stone-700 transition"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-800 pb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-[#E23744]/20 border border-[#E23744]/30 flex items-center justify-center font-black text-[#E23744] text-sm">
                        ZIP
                      </div>
                      <div>
                        <strong className="text-white font-black text-base">Order #{ord.orderNumber}</strong>
                        <span className="block text-xs text-stone-400">Placed {ord.createdAt} • Store: {ord.restaurant.name}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${
                        ord.stage === 'delivered'
                          ? 'bg-[#24963F]/20 border-[#24963F] text-[#24963F]'
                          : ord.stage === 'out_for_delivery'
                          ? 'bg-sky-950/80 border-sky-500 text-sky-400'
                          : 'bg-[#E23744]/20 border-[#E23744] text-[#E23744] animate-pulse'
                      }`}>
                        {ord.stage.replace(/_/g, ' ')}
                      </span>
                      <span className="text-sm font-black text-white bg-[#0F0F0F] px-3 py-1 rounded-xl border border-stone-800">
                        ₹{ord.grandTotal} ({ord.paymentMethod})
                      </span>
                    </div>
                  </div>

                  {/* Items Grid & Address */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                    <div className="md:col-span-2 space-y-1.5 bg-[#0F0F0F] p-3.5 rounded-2xl border border-stone-800">
                      <span className="text-[11px] text-stone-400 font-bold uppercase block">Ordered Food Items:</span>
                      {ord.items.map((it, idx) => (
                        <div key={idx} className="flex justify-between text-stone-200">
                          <span>
                            <strong className="text-[#E23744]">{it.quantity}x</strong> {it.menuItem.name}
                            {it.selectedOptions && it.selectedOptions.length > 0 && (
                              <span className="text-stone-500 text-[11px] block">
                                ({it.selectedOptions.map(o => o.optionName).join(', ')})
                              </span>
                            )}
                          </span>
                          <span className="font-bold text-stone-300">₹{it.itemTotal * it.quantity}</span>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-2 bg-[#0F0F0F] p-3.5 rounded-2xl border border-stone-800 text-stone-300">
                      <div>
                        <span className="text-[10px] text-stone-500 font-bold uppercase block">Delivery Address</span>
                        <span className="font-semibold text-white block">{ord.deliveryAddress.label}</span>
                        <p className="text-[11px] text-stone-400 truncate">{ord.deliveryAddress.fullAddress}</p>
                      </div>

                      <div className="pt-2 border-t border-stone-800/80 flex items-center justify-between">
                        <span className="text-[11px] text-stone-400">Assigned Courier:</span>
                        <span className="font-bold text-[#E23744]">{ord.deliveryPartner.name}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 4: COUPONS & MARKETING PROMOS                        */}
        {/* ======================================================== */}
        {activeTab === 'coupons' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 bg-[#1C1C1C] p-4 rounded-2xl border border-stone-800">
              <div>
                <h3 className="font-bold text-white text-base flex items-center gap-2">
                  <Tag className="w-5 h-5 text-[#E23744]" />
                  Promo Codes & Discount Campaigns ({coupons.length})
                </h3>
                <p className="text-xs text-stone-400">Manage checkout discounts, flat savings, and minimum order rules</p>
              </div>

              <button
                onClick={() => setIsCouponModalOpen(true)}
                className="bg-[#E23744] hover:bg-[#c82b37] text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow-lg shadow-[#E23744]/20"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Coupon</span>
              </button>
            </div>

            {/* Coupons Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {coupons.map((c) => (
                <div
                  key={c.code}
                  className={`bg-[#1C1C1C] border rounded-3xl p-5 space-y-4 shadow-xl transition flex flex-col justify-between ${
                    c.isActive !== false ? 'border-stone-800' : 'border-stone-800/50 opacity-60 bg-[#0F0F0F]'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm font-black text-[#E23744] bg-[#E23744]/10 border border-[#E23744]/30 px-3 py-1 rounded-xl">
                        {c.code}
                      </span>
                      <button
                        onClick={() => toggleCouponStatus(c.code)}
                        className={`text-[10px] font-black px-2.5 py-1 rounded-full border transition ${
                          c.isActive !== false
                            ? 'bg-[#24963F]/20 border-[#24963F]/40 text-[#24963F]'
                            : 'bg-[#0F0F0F] border-stone-800 text-stone-500'
                        }`}
                      >
                        {c.isActive !== false ? 'ACTIVE' : 'DISABLED'}
                      </button>
                    </div>

                    <h4 className="font-bold text-white text-sm">{c.title}</h4>
                    <p className="text-xs text-stone-400">{c.description}</p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-stone-800/80 text-xs">
                    <div className="grid grid-cols-2 gap-2 text-[11px] text-stone-400">
                      <div>
                        <span>Min Order: </span>
                        <strong className="text-white">₹{c.minOrderValue}</strong>
                      </div>
                      <div>
                        <span>Total Uses: </span>
                        <strong className="text-[#E23744]">{c.redemptionCount || 82} times</strong>
                      </div>
                    </div>

                    <div className="flex justify-end pt-1">
                      <button
                        onClick={() => {
                          if (confirm(`Delete coupon "${c.code}" permanently?`)) {
                            deleteCoupon(c.code);
                          }
                        }}
                        className="p-1.5 rounded-lg bg-stone-800 hover:bg-red-950 text-stone-400 hover:text-red-400 transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 5: DELIVERY FLEET FLEET MONITOR                      */}
        {/* ======================================================== */}
        {activeTab === 'fleet' && (
          <div className="space-y-6">
            <div className="bg-[#1C1C1C] border border-stone-800 rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bike className="w-5 h-5 text-sky-400" />
                <div>
                  <h3 className="font-bold text-white text-base">Delivery Fleet & Courier Partners</h3>
                  <p className="text-xs text-stone-400">Real-time driver roster, vehicle details, and ratings</p>
                </div>
              </div>
              <button
                onClick={() => setViewMode('delivery-portal')}
                className="bg-[#E23744] hover:bg-[#c82b37] text-white font-black px-4 py-2 rounded-xl text-xs transition flex items-center gap-1.5 shadow-lg shadow-[#E23744]/20"
              >
                <span>Launch Rider App Simulation</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-[#1C1C1C] border border-stone-800 rounded-3xl p-5 space-y-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <img
                    src={activeRider.photo}
                    alt={activeRider.name}
                    className="w-12 h-12 rounded-2xl object-cover border-2 border-[#E23744]"
                  />
                  <div>
                    <strong className="text-white font-bold block text-sm">{activeRider.name}</strong>
                    <span className="text-xs text-stone-400">{activeRider.vehicleType} • {activeRider.vehicleNumber}</span>
                  </div>
                </div>
                <div className="bg-[#0F0F0F] p-3 rounded-2xl border border-stone-800 space-y-1.5 text-xs text-stone-300">
                  <div className="flex justify-between">
                    <span className="text-stone-400">Total Lifetime Runs:</span>
                    <strong className="text-white">{activeRider.totalDeliveries}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-400">Rating:</span>
                    <strong className="text-[#E23744]">{activeRider.rating} ★ (490 reviews)</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-400">Current Duty:</span>
                    <span className="text-[#24963F] font-bold">🟢 Online & Active</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 6: PLATFORM SETTINGS                                 */}
        {/* ======================================================== */}
        {activeTab === 'settings' && (
          <div className="max-w-2xl space-y-6">
            <div className="bg-[#1C1C1C] border border-stone-800 rounded-3xl p-6 space-y-6 shadow-xl">
              <div>
                <h3 className="text-base font-bold text-white">Zipto Global Platform Parameters</h3>
                <p className="text-xs text-stone-400">Configure global customer fees, taxes, and surge controls</p>
              </div>

              <div className="space-y-4 text-xs">
                <div className="space-y-1.5">
                  <label className="text-stone-300 font-semibold">Standard Platform Convenience Fee (₹)</label>
                  <input
                    type="number"
                    value={platformFeeInput}
                    onChange={(e) => setPlatformFeeInput(e.target.value)}
                    className="w-full bg-[#0F0F0F] border border-stone-800 rounded-xl px-3.5 py-2.5 text-white font-bold focus:outline-none focus:border-[#E23744]"
                  />
                  <p className="text-[11px] text-stone-500">Charged per completed order from customer</p>
                </div>

                <div className="space-y-1.5">
                  <label className="text-stone-300 font-semibold">Goods & Services Tax (GST %)</label>
                  <input
                    type="number"
                    defaultValue="5"
                    className="w-full bg-[#0F0F0F] border border-stone-800 rounded-xl px-3.5 py-2.5 text-white font-bold focus:outline-none focus:border-[#E23744]"
                  />
                  <p className="text-[11px] text-stone-500">Government statutory restaurant food GST</p>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSurgeActive(!surgeActive);
                      showToast(`Rain / Rush Surge ${!surgeActive ? 'Activated (+₹15 delivery)' : 'Deactivated'}`);
                    }}
                    className={`w-full py-3 rounded-2xl font-bold text-xs transition border flex items-center justify-center gap-2 ${
                      surgeActive
                        ? 'bg-[#E23744] text-white border-[#E23744] shadow-lg shadow-[#E23744]/20'
                        : 'bg-[#0F0F0F] text-stone-300 border-stone-800 hover:border-stone-700'
                    }`}
                  >
                    <span>⛈️ Rain / Peak Rush Hour Surge Protocol:</span>
                    <strong>{surgeActive ? 'ON' : 'OFF'}</strong>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Modals */}
      <AddCouponModal
        isOpen={isCouponModalOpen}
        onClose={() => setIsCouponModalOpen(false)}
        onSave={addCoupon}
      />

      <OnboardRestaurantModal
        isOpen={isOnboardModalOpen}
        onClose={() => setIsOnboardModalOpen(false)}
        onSave={onboardNewRestaurant}
      />
    </div>
  );
};
