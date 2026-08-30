import React, { useState } from 'react';
import { 
  Store, 
  Plus, 
  Edit3, 
  Trash2, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  DollarSign, 
  TrendingUp, 
  ShoppingBag, 
  Search, 
  Filter, 
  Power, 
  Bike, 
  Flame, 
  ChefHat, 
  UtensilsCrossed, 
  Phone, 
  MapPin, 
  Check, 
  X, 
  ChevronDown, 
  Sparkles,
  Layers,
  ArrowUpRight,
  Sliders,
  Settings,
  HelpCircle
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { MenuItem, Order, Restaurant } from '../../types';
import { AddEditFoodModal } from './modals/AddEditFoodModal';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  BarChart, 
  Bar 
} from 'recharts';

export const RestaurantPartnerPortal: React.FC = () => {
  const { 
    restaurants, 
    partnerRestaurantId, 
    setPartnerRestaurantId, 
    currentPartnerRestaurant,
    toggleRestaurantOpenStatus,
    addMenuItem,
    updateMenuItem,
    deleteMenuItem,
    toggleMenuItemAvailability,
    updateRestaurantDetails,
    orderHistory,
    acceptPartnerOrder,
    rejectPartnerOrder,
    markOrderReadyForPickup,
    showToast,
    setViewMode
  } = useApp();

  const [activeTab, setActiveTab] = useState<'orders' | 'menu' | 'analytics' | 'settings'>('orders');
  const [menuSearch, setMenuSearch] = useState('');
  const [selectedMenuCategory, setSelectedMenuCategory] = useState('All');
  const [menuVegFilter, setMenuVegFilter] = useState<'all' | 'veg' | 'non-veg'>('all');
  
  // Modal states
  const [isFoodModalOpen, setIsFoodModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [rejectingOrderId, setRejectingOrderId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState('Item out of stock');

  const rest = currentPartnerRestaurant || restaurants[0];

  // Extract categories for this restaurant
  const categories = Array.from(new Set(rest.menu.map((m) => m.category)));

  // Orders for this restaurant
  const restaurantOrders = orderHistory.filter(
    (o) => o.restaurant.id === rest.id || o.restaurant.name === rest.name
  );

  const pendingOrders = restaurantOrders.filter(
    (o) => o.stage === 'placed' && o.kitchenStatus !== 'rejected'
  );
  const cookingOrders = restaurantOrders.filter(
    (o) => o.stage === 'preparing' && o.kitchenStatus === 'cooking'
  );
  const readyOrders = restaurantOrders.filter(
    (o) => o.kitchenStatus === 'ready_for_pickup' || (o.stage === 'preparing' && !o.kitchenStatus)
  );
  const completedOrders = restaurantOrders.filter((o) => o.stage === 'delivered');

  // Filtered menu
  const filteredMenu = rest.menu.filter((item) => {
    if (selectedMenuCategory !== 'All' && item.category !== selectedMenuCategory) return false;
    if (menuVegFilter === 'veg' && item.type !== 'veg') return false;
    if (menuVegFilter === 'non-veg' && item.type === 'veg') return false;
    if (menuSearch.trim()) {
      const q = menuSearch.toLowerCase();
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    }
    return true;
  });

  // Calculate stats
  const totalSales = restaurantOrders.reduce((sum, o) => sum + (o.grandTotal || 0), 0);
  const netEarnings = totalSales * (1 - (rest.commissionRate || 15) / 100);

  // Hourly order stats for chart
  const salesChartData = [
    { time: '11 AM', orders: 2, sales: 580 },
    { time: '12 PM', orders: 6, sales: 1740 },
    { time: '1 PM', orders: 11, sales: 3200 },
    { time: '2 PM', orders: 8, sales: 2350 },
    { time: '3 PM', orders: 3, sales: 890 },
    { time: '5 PM', orders: 4, sales: 1100 },
    { time: '7 PM', orders: 14, sales: 4200 },
    { time: '8 PM', orders: 19, sales: 5800 },
    { time: '9 PM', orders: 16, sales: 4900 },
    { time: '10 PM', orders: 7, sales: 2100 },
  ];

  const handleSaveFoodItem = (foodData: any) => {
    if (editingItem) {
      updateMenuItem(rest.id, foodData);
    } else {
      addMenuItem(rest.id, foodData);
    }
    setEditingItem(null);
  };

  const handleConfirmReject = () => {
    if (rejectingOrderId) {
      rejectPartnerOrder(rejectingOrderId, rejectReason);
      setRejectingOrderId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-stone-100 flex flex-col font-sans">
      {/* Top Header Bar */}
      <header className="sticky top-0 z-40 bg-[#1C1C1C] border-b border-stone-800 px-6 py-3.5 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          
          {/* Restaurant Switcher & Brand */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-[#E23744] flex items-center justify-center font-black text-white text-xl shadow-lg shadow-[#E23744]/20">
                Z
              </div>
              <div>
                <span className="font-display font-black text-xl text-white tracking-tight">
                  ZIPTO<span className="text-[#E23744]">.</span> Partner
                </span>
                <span className="block text-[10px] text-[#E23744] font-bold uppercase tracking-wider">
                  Restaurant Merchant Portal
                </span>
              </div>
            </div>

            {/* Restaurant Select Dropdown */}
            <div className="relative">
              <select
                value={partnerRestaurantId}
                onChange={(e) => setPartnerRestaurantId(e.target.value)}
                className="bg-[#0F0F0F] border border-stone-800 hover:border-stone-700 text-stone-200 text-xs font-bold rounded-xl px-3.5 py-2 pr-8 appearance-none focus:outline-none focus:border-[#E23744] cursor-pointer shadow-inner"
              >
                {restaurants.map((r) => (
                  <option key={r.id} value={r.id}>
                    🏪 {r.name} ({r.area})
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-stone-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Quick Metrics & Live Store Status Switch */}
          <div className="flex items-center gap-3">
            {/* Live Orders Pulse Indicator */}
            {pendingOrders.length > 0 && (
              <div className="flex items-center gap-2 bg-[#E23744]/20 border border-[#E23744]/40 text-[#E23744] px-3 py-1.5 rounded-full text-xs font-black animate-pulse">
                <span className="w-2 h-2 rounded-full bg-[#E23744]"></span>
                <span>{pendingOrders.length} INCOMING ORDER{pendingOrders.length > 1 ? 'S' : ''}!</span>
              </div>
            )}

            {/* Store Open/Closed Toggle */}
            <button
              onClick={() => toggleRestaurantOpenStatus(rest.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black transition shadow-sm ${
                rest.isOpen !== false
                  ? 'bg-[#24963F] hover:bg-[#1e7e34] text-white'
                  : 'bg-red-500/20 border border-red-500/40 text-red-400 hover:bg-red-500/30'
              }`}
            >
              <Power className="w-3.5 h-3.5" />
              <span>{rest.isOpen !== false ? 'ONLINE (Accepting)' : 'STORE OFFLINE'}</span>
            </button>

            {/* Quick Preview in Android Customer App */}
            <button
              onClick={() => {
                setViewMode('mobile');
                showToast(`Viewing ${rest.name} as customer in mobile simulator`);
              }}
              className="hidden sm:flex items-center gap-1.5 bg-stone-800 hover:bg-stone-700 text-stone-300 px-3 py-2 rounded-xl text-xs font-semibold border border-stone-700 transition"
            >
              <span>Test Customer View</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Sub-Header */}
      <div className="bg-[#1C1C1C]/90 border-b border-stone-800 px-6 py-2">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Tabs */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => setActiveTab('orders')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition ${
                activeTab === 'orders'
                  ? 'bg-[#E23744] text-white shadow-md shadow-[#E23744]/20'
                  : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800/60'
              }`}
            >
              <ChefHat className="w-4 h-4" />
              <span>Live Kitchen KDS</span>
              {pendingOrders.length > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-white text-[#E23744] text-[10px] font-black">
                  {pendingOrders.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('menu')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition ${
                activeTab === 'menu'
                  ? 'bg-[#E23744] text-white shadow-md shadow-[#E23744]/20'
                  : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800/60'
              }`}
            >
              <UtensilsCrossed className="w-4 h-4" />
              <span>Menu & Food Items ({rest.menu.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition ${
                activeTab === 'analytics'
                  ? 'bg-[#E23744] text-white shadow-md shadow-[#E23744]/20'
                  : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800/60'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              <span>Revenue & Payouts</span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition ${
                activeTab === 'settings'
                  ? 'bg-[#E23744] text-white shadow-md shadow-[#E23744]/20'
                  : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800/60'
              }`}
            >
              <Sliders className="w-4 h-4" />
              <span>Prep Time & Store Settings</span>
            </button>
          </div>

          {/* Quick Summary Pill */}
          <div className="hidden lg:flex items-center gap-4 text-xs text-stone-400">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#24963F]"></span>
              Rating: <strong className="text-white font-bold">{rest.rating} ★ ({rest.ratingCount})</strong>
            </span>
            <span className="text-stone-700">|</span>
            <span>
              Commission: <strong className="text-[#E23744]">{rest.commissionRate || 15}%</strong>
            </span>
            <span className="text-stone-700">|</span>
            <span>
              Default Prep: <strong className="text-white">{rest.deliveryTimeMinutes || 20}m</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Main Tab Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 space-y-6">
        
        {/* ======================================================== */}
        {/* TAB 1: LIVE ORDERS / KITCHEN DISPLAY SYSTEM (KDS)        */}
        {/* ======================================================== */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            
            {/* Top Operational Status Banner */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[#1C1C1C] border border-stone-800 rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <span className="text-xs text-stone-400 font-semibold block">New Orders</span>
                  <span className="text-2xl font-black text-[#E23744]">{pendingOrders.length}</span>
                </div>
                <div className="w-10 h-10 rounded-xl bg-[#E23744]/10 border border-[#E23744]/30 flex items-center justify-center text-[#E23744]">
                  <AlertCircle className="w-5 h-5" />
                </div>
              </div>

              <div className="bg-[#1C1C1C] border border-stone-800 rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <span className="text-xs text-stone-400 font-semibold block">Cooking in Kitchen</span>
                  <span className="text-2xl font-black text-amber-400">{cookingOrders.length}</span>
                </div>
                <div className="w-10 h-10 rounded-xl bg-amber-950/80 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <Flame className="w-5 h-5" />
                </div>
              </div>

              <div className="bg-[#1C1C1C] border border-stone-800 rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <span className="text-xs text-stone-400 font-semibold block">Ready for Delivery Rider</span>
                  <span className="text-2xl font-black text-sky-400">{readyOrders.length}</span>
                </div>
                <div className="w-10 h-10 rounded-xl bg-sky-950/80 border border-sky-500/30 flex items-center justify-center text-sky-400">
                  <Bike className="w-5 h-5" />
                </div>
              </div>

              <div className="bg-[#1C1C1C] border border-stone-800 rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <span className="text-xs text-stone-400 font-semibold block">Today's Revenue</span>
                  <span className="text-2xl font-black text-[#24963F]">₹{totalSales.toFixed(0)}</span>
                </div>
                <div className="w-10 h-10 rounded-xl bg-[#24963F]/10 border border-[#24963F]/30 flex items-center justify-center text-[#24963F]">
                  <DollarSign className="w-5 h-5" />
                </div>
              </div>
            </div>

            {/* In-Kitchen Order Columns */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Column 1: Incoming / Action Required */}
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-stone-800">
                  <h3 className="font-bold text-sm text-stone-200 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#E23744] animate-ping"></span>
                    Incoming Requests ({pendingOrders.length})
                  </h3>
                  <span className="text-[11px] text-stone-500">Need confirmation</span>
                </div>

                {pendingOrders.length === 0 ? (
                  <div className="bg-[#1C1C1C]/60 border border-stone-800/60 rounded-2xl p-8 text-center space-y-2">
                    <CheckCircle2 className="w-8 h-8 text-stone-600 mx-auto" />
                    <p className="text-xs text-stone-400 font-medium">All incoming orders accepted!</p>
                    <p className="text-[11px] text-stone-600">New orders from customers will pop up here instantly.</p>
                  </div>
                ) : (
                  pendingOrders.map((ord) => (
                    <div
                      key={ord.id}
                      className="bg-[#1C1C1C] border-2 border-[#E23744]/70 rounded-2xl p-4 space-y-3 shadow-xl shadow-[#E23744]/5 animate-in fade-in slide-in-from-top-2"
                    >
                      {/* Order Title & Timer */}
                      <div className="flex items-center justify-between border-b border-stone-800 pb-2">
                        <div>
                          <span className="text-xs font-black text-[#E23744] tracking-wider">
                            #{ord.orderNumber}
                          </span>
                          <span className="block text-[11px] text-stone-400">{ord.createdAt}</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs font-bold text-stone-300 bg-stone-800 px-2 py-1 rounded-lg">
                          <Clock className="w-3.5 h-3.5 text-[#E23744]" />
                          <span>{ord.estimatedDeliveryTime}</span>
                        </div>
                      </div>

                      {/* Food Items Ordered */}
                      <div className="space-y-2 text-xs">
                        {ord.items.map((it, idx) => (
                          <div key={idx} className="flex justify-between items-start">
                            <div className="flex items-start gap-2">
                              <span className="font-bold text-[#E23744] shrink-0">{it.quantity}x</span>
                              <div>
                                <span className="font-semibold text-white">{it.menuItem.name}</span>
                                {it.selectedOptions && it.selectedOptions.length > 0 && (
                                  <span className="block text-[11px] text-stone-400">
                                    + {it.selectedOptions.map((o) => o.optionName).join(', ')}
                                  </span>
                                )}
                                {it.specialInstructions && (
                                  <span className="block text-[11px] text-amber-300/90 italic mt-0.5">
                                    Note: "{it.specialInstructions}"
                                  </span>
                                )}
                              </div>
                            </div>
                            <span className="font-bold text-stone-300">₹{it.itemTotal * it.quantity}</span>
                          </div>
                        ))}
                      </div>

                      {/* Customer & Address */}
                      <div className="bg-[#0F0F0F] p-2.5 rounded-xl text-[11px] space-y-1 text-stone-400 border border-stone-800">
                        <div className="flex items-center justify-between font-medium">
                          <span className="text-stone-300">Customer: {ord.deliveryAddress.label}</span>
                          <span className="text-[#24963F] font-bold">₹{ord.grandTotal} ({ord.paymentMethod})</span>
                        </div>
                        <p className="truncate">{ord.deliveryAddress.fullAddress}</p>
                      </div>

                      {/* Action Buttons */}
                      <div className="grid grid-cols-3 gap-2 pt-1">
                        <button
                          onClick={() => acceptPartnerOrder(ord.id, 15)}
                          className="bg-[#24963F] hover:bg-[#1e7e34] text-white font-bold py-2 rounded-xl text-xs transition flex items-center justify-center gap-1 shadow-md shadow-[#24963F]/20"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Accept (15m)</span>
                        </button>
                        <button
                          onClick={() => acceptPartnerOrder(ord.id, 25)}
                          className="bg-[#E23744] hover:bg-[#c82b37] text-white font-bold py-2 rounded-xl text-xs transition flex items-center justify-center gap-1 shadow-md shadow-[#E23744]/20"
                        >
                          <span>Accept (25m)</span>
                        </button>
                        <button
                          onClick={() => setRejectingOrderId(ord.id)}
                          className="bg-stone-800 hover:bg-red-950 text-stone-400 hover:text-red-400 font-bold py-2 rounded-xl text-xs transition border border-stone-700"
                        >
                          <X className="w-3.5 h-3.5 mx-auto" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Column 2: Cooking in Progress */}
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-stone-800">
                  <h3 className="font-bold text-sm text-stone-200 flex items-center gap-2">
                    <Flame className="w-4 h-4 text-amber-500" />
                    Kitchen Cooking ({cookingOrders.length})
                  </h3>
                  <span className="text-[11px] text-stone-500">Preparing dishes</span>
                </div>

                {cookingOrders.length === 0 ? (
                  <div className="bg-[#1C1C1C]/60 border border-stone-800/60 rounded-2xl p-8 text-center space-y-2">
                    <Flame className="w-8 h-8 text-stone-700 mx-auto" />
                    <p className="text-xs text-stone-400 font-medium">No items currently on the grill</p>
                  </div>
                ) : (
                  cookingOrders.map((ord) => (
                    <div
                      key={ord.id}
                      className="bg-[#1C1C1C] border border-stone-800 rounded-2xl p-4 space-y-3 shadow-lg"
                    >
                      <div className="flex items-center justify-between border-b border-stone-800 pb-2">
                        <div>
                          <span className="text-xs font-black text-[#E23744] tracking-wider">
                            #{ord.orderNumber}
                          </span>
                          <span className="block text-[10px] text-stone-400">Prep time: {ord.prepTimeMinutes || 20}m</span>
                        </div>
                        <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                          <Flame className="w-3 h-3" /> In Kitchen
                        </span>
                      </div>

                      {/* Items */}
                      <div className="space-y-1.5 text-xs">
                        {ord.items.map((it, idx) => (
                          <div key={idx} className="flex justify-between">
                            <span className="text-white font-medium">
                              <strong className="text-[#E23744] font-bold">{it.quantity}x</strong> {it.menuItem.name}
                            </span>
                            <span className="text-stone-400">₹{it.itemTotal * it.quantity}</span>
                          </div>
                        ))}
                      </div>

                      {/* Assigned Rider Info */}
                      <div className="bg-[#0F0F0F] p-2 rounded-xl text-[11px] flex items-center justify-between text-stone-400 border border-stone-800">
                        <div className="flex items-center gap-2">
                          <img
                            src={ord.deliveryPartner.photo}
                            alt="Rider"
                            className="w-6 h-6 rounded-full object-cover"
                          />
                          <span>Rider: <strong>{ord.deliveryPartner.name}</strong></span>
                        </div>
                        <span className="text-sky-400 font-bold">{ord.deliveryPartner.vehicleType}</span>
                      </div>

                      {/* Action Button */}
                      <button
                        onClick={() => markOrderReadyForPickup(ord.id)}
                        className="w-full bg-[#E23744] hover:bg-[#c82b37] text-white font-black py-2.5 rounded-xl text-xs transition shadow-lg shadow-[#E23744]/20 flex items-center justify-center gap-1.5"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Food Ready - Handover to Rider</span>
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Column 3: Ready / Handover / Out for delivery */}
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-stone-800">
                  <h3 className="font-bold text-sm text-stone-200 flex items-center gap-2">
                    <Bike className="w-4 h-4 text-sky-400" />
                    Pickup & Delivery ({readyOrders.length})
                  </h3>
                  <span className="text-[11px] text-stone-500">Out with rider</span>
                </div>

                {readyOrders.length === 0 ? (
                  <div className="bg-[#1C1C1C]/60 border border-stone-800/60 rounded-2xl p-8 text-center space-y-2">
                    <Bike className="w-8 h-8 text-stone-700 mx-auto" />
                    <p className="text-xs text-stone-400 font-medium">No orders in transit right now</p>
                  </div>
                ) : (
                  readyOrders.map((ord) => (
                    <div
                      key={ord.id}
                      className="bg-[#1C1C1C] border border-sky-500/30 rounded-2xl p-4 space-y-3 shadow-lg"
                    >
                      <div className="flex items-center justify-between border-b border-stone-800 pb-2">
                        <div>
                          <span className="text-xs font-black text-sky-400 tracking-wider">
                            #{ord.orderNumber}
                          </span>
                          <span className="block text-[10px] text-stone-400">Total: ₹{ord.grandTotal}</span>
                        </div>
                        <span className="bg-sky-500/20 text-sky-400 border border-sky-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                          <Bike className="w-3 h-3" /> On The Way
                        </span>
                      </div>

                      {/* Items */}
                      <div className="text-xs text-stone-300">
                        {ord.items.map((it) => `${it.quantity}x ${it.menuItem.name}`).join(', ')}
                      </div>

                      {/* Delivery Driver */}
                      <div className="bg-[#0F0F0F] p-2.5 rounded-xl text-xs flex items-center justify-between border border-stone-800">
                        <div className="flex items-center gap-2">
                          <img
                            src={ord.deliveryPartner.photo}
                            alt="Rider"
                            className="w-7 h-7 rounded-full object-cover"
                          />
                          <div>
                            <span className="font-bold text-white block text-[11px]">{ord.deliveryPartner.name}</span>
                            <span className="text-[10px] text-stone-400">{ord.deliveryPartner.vehicleNumber}</span>
                          </div>
                        </div>
                        <a
                          href={`tel:${ord.deliveryPartner.phone}`}
                          className="p-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-[#E23744]"
                        >
                          <Phone className="w-3.5 h-3.5" />
                        </a>
                      </div>

                      <div className="text-[11px] text-stone-400 flex items-center justify-between pt-1">
                        <span>Destination: {ord.deliveryAddress.label}</span>
                        <span className="text-[#24963F] font-bold">ETA ~10 mins</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 2: MENU MANAGEMENT & PRICING                         */}
        {/* ======================================================== */}
        {activeTab === 'menu' && (
          <div className="space-y-6">
            
            {/* Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-[#1C1C1C] p-4 rounded-2xl border border-stone-800">
              
              {/* Search & Category Filter */}
              <div className="flex flex-wrap items-center gap-3 flex-1">
                <div className="relative min-w-[220px]">
                  <Search className="w-4 h-4 text-stone-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={menuSearch}
                    onChange={(e) => setMenuSearch(e.target.value)}
                    placeholder="Search menu items..."
                    className="w-full bg-[#0F0F0F] border border-stone-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-stone-600 focus:outline-none focus:border-[#E23744]"
                  />
                </div>

                {/* Category Select */}
                <select
                  value={selectedMenuCategory}
                  onChange={(e) => setSelectedMenuCategory(e.target.value)}
                  className="bg-[#0F0F0F] border border-stone-800 text-stone-200 text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-[#E23744]"
                >
                  <option value="All">All Categories ({rest.menu.length})</option>
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>

                {/* Veg / Non-Veg Toggle */}
                <div className="flex bg-[#0F0F0F] border border-stone-800 p-1 rounded-xl gap-1">
                  <button
                    onClick={() => setMenuVegFilter('all')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                      menuVegFilter === 'all' ? 'bg-[#E23744] text-white' : 'text-stone-400'
                    }`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setMenuVegFilter('veg')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition flex items-center gap-1 ${
                      menuVegFilter === 'veg' ? 'bg-[#24963F] text-white' : 'text-stone-400'
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full bg-white"></span> Veg
                  </button>
                  <button
                    onClick={() => setMenuVegFilter('non-veg')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition flex items-center gap-1 ${
                      menuVegFilter === 'non-veg' ? 'bg-[#E23744] text-white' : 'text-stone-400'
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full bg-white"></span> Non-Veg
                  </button>
                </div>
              </div>

              {/* Add New Item Button */}
              <button
                onClick={() => {
                  setEditingItem(null);
                  setIsFoodModalOpen(true);
                }}
                className="bg-[#E23744] hover:bg-[#c82b37] text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-[#E23744]/20 transition shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Add Food Item</span>
              </button>
            </div>

            {/* Menu Items Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredMenu.map((item) => (
                <div
                  key={item.id}
                  className={`bg-[#1C1C1C] border rounded-2xl p-4 flex flex-col justify-between transition shadow-md ${
                    item.isAvailable === false
                      ? 'border-stone-800/40 opacity-60 bg-[#0F0F0F]'
                      : 'border-stone-800 hover:border-stone-700'
                  }`}
                >
                  <div className="space-y-3">
                    {/* Top Type & Badges */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {/* Food Type Icon */}
                        <div
                          className={`w-4 h-4 border-2 flex items-center justify-center rounded-sm ${
                            item.type === 'veg'
                              ? 'border-[#24963F]'
                              : item.type === 'egg'
                              ? 'border-amber-500'
                              : 'border-[#E23744]'
                          }`}
                        >
                          <div
                            className={`w-2 h-2 rounded-full ${
                              item.type === 'veg'
                                ? 'bg-[#24963F]'
                                : item.type === 'egg'
                                ? 'bg-amber-500'
                                : 'bg-[#E23744]'
                            }`}
                          />
                        </div>
                        <span className="text-[11px] text-stone-400 font-semibold uppercase">{item.category}</span>
                      </div>

                      {/* Stock Switch */}
                      <button
                        onClick={() => toggleMenuItemAvailability(rest.id, item.id)}
                        className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full border transition flex items-center gap-1 ${
                          item.isAvailable !== false
                            ? 'bg-[#24963F]/20 border-[#24963F]/40 text-[#24963F]'
                            : 'bg-[#E23744]/20 border-[#E23744]/40 text-[#E23744]'
                        }`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${item.isAvailable !== false ? 'bg-[#24963F]' : 'bg-[#E23744]'}`}></span>
                        {item.isAvailable !== false ? 'IN STOCK' : 'OUT OF STOCK'}
                      </button>
                    </div>

                    {/* Image & Title */}
                    <div className="flex gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 rounded-xl object-cover border border-stone-800 shrink-0"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&auto=format&fit=crop&q=80';
                        }}
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-sm text-white truncate">{item.name}</h4>
                        <p className="text-[11px] text-stone-400 line-clamp-2 mt-0.5">{item.description}</p>
                        <div className="flex items-center gap-2 mt-1.5">
                          <span className="font-black text-sm text-[#E23744]">₹{item.price}</span>
                          {item.originalPrice && (
                            <span className="text-xs text-stone-500 line-through">₹{item.originalPrice}</span>
                          )}
                          {item.isBestseller && (
                            <span className="bg-[#E23744]/10 text-[#E23744] text-[10px] font-bold px-1.5 py-0.5 rounded border border-[#E23744]/20">
                              ⭐ Bestseller
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-3 mt-3 border-t border-stone-800/80">
                    <span className="text-[11px] text-stone-500">
                      Rating: <strong className="text-stone-300">{item.rating || 4.5} ★</strong>
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setEditingItem(item);
                          setIsFoodModalOpen(true);
                        }}
                        className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white transition text-xs font-semibold flex items-center gap-1"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Remove "${item.name}" from your restaurant menu?`)) {
                            deleteMenuItem(rest.id, item.id);
                          }
                        }}
                        className="p-1.5 rounded-lg bg-stone-800 hover:bg-red-950 text-stone-400 hover:text-red-400 transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 3: REVENUE & PAYOUTS ANALYTICS                       */}
        {/* ======================================================== */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            {/* Top Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[#1C1C1C] border border-stone-800 rounded-2xl p-5 space-y-1">
                <span className="text-xs text-stone-400 font-semibold">Total Gross Sales (GMV)</span>
                <span className="text-3xl font-black text-white block">₹{totalSales.toFixed(2)}</span>
                <span className="text-[11px] text-[#24963F] font-bold flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" /> +18.4% vs last week
                </span>
              </div>

              <div className="bg-[#1C1C1C] border border-stone-800 rounded-2xl p-5 space-y-1">
                <span className="text-xs text-stone-400 font-semibold">Net Payout to Bank (85%)</span>
                <span className="text-3xl font-black text-[#24963F] block">₹{netEarnings.toFixed(2)}</span>
                <span className="text-[11px] text-stone-400 font-medium">After {rest.commissionRate || 15}% Zipto Fee</span>
              </div>

              <div className="bg-[#1C1C1C] border border-stone-800 rounded-2xl p-5 space-y-1">
                <span className="text-xs text-stone-400 font-semibold">Delivered Orders</span>
                <span className="text-3xl font-black text-[#E23744] block">{restaurantOrders.length}</span>
                <span className="text-[11px] text-stone-400">Avg order value: ₹{(totalSales / Math.max(1, restaurantOrders.length)).toFixed(0)}</span>
              </div>

              <div className="bg-[#1C1C1C] border border-stone-800 rounded-2xl p-5 space-y-1">
                <span className="text-xs text-stone-400 font-semibold">Customer Ratings</span>
                <span className="text-3xl font-black text-white block">{rest.rating} ★</span>
                <span className="text-[11px] text-stone-400 font-medium">{rest.ratingCount} Verified Reviews</span>
              </div>
            </div>

            {/* Sales Chart */}
            <div className="bg-[#1C1C1C] border border-stone-800 rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-white">Daily Hourly Revenue Trend</h3>
                  <p className="text-xs text-stone-400">Peak dining and delivery order spikes throughout the day</p>
                </div>
                <span className="text-xs bg-[#E23744]/10 text-[#E23744] px-3 py-1 rounded-full font-bold border border-[#E23744]/20">
                  Today's Live Traffic
                </span>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={salesChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#E23744" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#E23744" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="time" stroke="#78716c" fontSize={11} />
                    <YAxis stroke="#78716c" fontSize={11} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#1C1C1C', borderColor: '#292524', borderRadius: '12px', fontSize: '12px' }}
                      formatter={(val: any) => [`₹${val}`, 'Sales Volume']}
                    />
                    <Area type="monotone" dataKey="sales" stroke="#E23744" strokeWidth={3} fillOpacity={1} fill="url(#salesGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 4: STORE SETTINGS & PREPARATION TIME                 */}
        {/* ======================================================== */}
        {activeTab === 'settings' && (
          <div className="max-w-3xl space-y-6">
            <div className="bg-[#1C1C1C] border border-stone-800 rounded-3xl p-6 space-y-6">
              <div>
                <h3 className="text-lg font-bold text-white">Kitchen Operations & Delivery Timing</h3>
                <p className="text-xs text-stone-400">Adjust preparation buffers and restaurant details visible to customers</p>
              </div>

              {/* Prep Time Slider */}
              <div className="space-y-3 bg-[#0F0F0F] p-4 rounded-2xl border border-stone-800">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-stone-200">Default Kitchen Cooking Time</label>
                  <span className="text-sm font-black text-[#E23744] bg-[#E23744]/10 px-3 py-1 rounded-xl border border-[#E23744]/20">
                    {rest.deliveryTimeMinutes || 20} Minutes
                  </span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="60"
                  step="5"
                  value={rest.deliveryTimeMinutes || 20}
                  onChange={(e) =>
                    updateRestaurantDetails(rest.id, {
                      deliveryTimeMinutes: Number(e.target.value),
                      deliveryTime: `${e.target.value}-${Number(e.target.value) + 5} mins`,
                    })
                  }
                  className="w-full accent-[#E23744] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-stone-500">
                  <span>10m (Fast Food)</span>
                  <span>30m (Standard)</span>
                  <span>60m (Slow Cook/Tandoori)</span>
                </div>
              </div>

              {/* Restaurant Profile Information */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase text-stone-400 tracking-wider">Store Profile Information</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-stone-300">Restaurant Name</label>
                    <input
                      type="text"
                      value={rest.name}
                      onChange={(e) => updateRestaurantDetails(rest.id, { name: e.target.value })}
                      className="w-full bg-[#0F0F0F] border border-stone-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#E23744]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-stone-300">Owner Contact Phone</label>
                    <input
                      type="text"
                      value={rest.phone || '+91 80 4123 7890'}
                      onChange={(e) => updateRestaurantDetails(rest.id, { phone: e.target.value })}
                      className="w-full bg-[#0F0F0F] border border-stone-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#E23744]"
                    />
                  </div>

                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="text-xs font-semibold text-stone-300">Store Full Address</label>
                    <input
                      type="text"
                      value={rest.address}
                      onChange={(e) => updateRestaurantDetails(rest.id, { address: e.target.value })}
                      className="w-full bg-[#0F0F0F] border border-stone-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#E23744]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Add / Edit Food Item Modal */}
      <AddEditFoodModal
        isOpen={isFoodModalOpen}
        onClose={() => {
          setIsFoodModalOpen(false);
          setEditingItem(null);
        }}
        onSave={handleSaveFoodItem}
        initialItem={editingItem}
        restaurantCategories={categories}
      />

      {/* Reject Order Reason Modal */}
      {rejectingOrderId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="bg-stone-900 border border-stone-800 w-full max-w-md rounded-3xl p-6 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-500" />
              Decline Incoming Order
            </h3>
            <p className="text-xs text-stone-400">
              Please select a cancellation reason to notify customer and dispatch immediately:
            </p>
            <div className="space-y-2">
              {[
                'Key ingredient out of stock',
                'Kitchen at maximum capacity',
                'Kitchen closing for the day',
                'Power or gas outage',
              ].map((reason) => (
                <button
                  key={reason}
                  type="button"
                  onClick={() => setRejectReason(reason)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs font-medium transition ${
                    rejectReason === reason
                      ? 'bg-red-950/80 border-red-500 text-red-400 font-bold'
                      : 'bg-stone-950 border-stone-800 text-stone-300 hover:border-stone-700'
                  }`}
                >
                  {reason}
                </button>
              ))}
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setRejectingOrderId(null)}
                className="px-4 py-2 rounded-xl border border-stone-700 text-xs font-semibold text-stone-300 hover:bg-stone-800"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmReject}
                className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold transition shadow-lg shadow-red-600/20"
              >
                Confirm Decline
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
