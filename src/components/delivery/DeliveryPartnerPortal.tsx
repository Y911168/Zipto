import React, { useState } from 'react';
import { 
  Bike, 
  MapPin, 
  Navigation, 
  Phone, 
  CheckCircle2, 
  Clock, 
  DollarSign, 
  TrendingUp, 
  ShieldCheck, 
  Power, 
  AlertCircle, 
  ChevronRight, 
  ArrowUpRight, 
  Sparkles,
  ShoppingBag,
  Store,
  User,
  Compass,
  Check
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Order } from '../../types';

export const DeliveryPartnerPortal: React.FC = () => {
  const { 
    isRiderOnline, 
    setIsRiderOnline, 
    activeRider, 
    riderWallet, 
    orderHistory,
    acceptDeliveryRun,
    markRiderArrivedAtStore,
    markRiderPickedUp,
    markRiderDelivered,
    showToast,
    setViewMode
  } = useApp();

  const [activeTab, setActiveTab] = useState<'runs' | 'wallet' | 'profile'>('runs');

  // Find orders available for delivery or active for this rider
  const activeDeliveryRun = orderHistory.find(
    (o) => o.stage === 'preparing' || o.stage === 'out_for_delivery'
  );

  const availableRequests = orderHistory.filter(
    (o) => o.stage === 'placed'
  );

  const pastDeliveries = orderHistory.filter((o) => o.stage === 'delivered');

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-stone-100 flex flex-col font-sans">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#1C1C1C] border-b border-stone-800 px-6 py-3.5 backdrop-blur-md">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#E23744] flex items-center justify-center font-black text-white text-xl shadow-lg shadow-[#E23744]/20">
              <Bike className="w-6 h-6" />
            </div>
            <div>
              <span className="font-display font-black text-xl text-white tracking-tight">
                ZIPTO<span className="text-[#E23744]">.</span> Driver
              </span>
              <span className="block text-[10px] text-[#E23744] font-bold uppercase tracking-wider">
                Rider Partner App
              </span>
            </div>
          </div>

          {/* Duty Toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                const next = !isRiderOnline;
                setIsRiderOnline(next);
                showToast(`You are now ${next ? '🟢 ONLINE (Ready for deliveries)' : '🔴 OFFLINE'}`);
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black transition shadow-sm ${
                isRiderOnline
                  ? 'bg-[#24963F] hover:bg-[#1e7e34] text-white'
                  : 'bg-stone-800 text-stone-400 border border-stone-700'
              }`}
            >
              <Power className="w-3.5 h-3.5" />
              <span>{isRiderOnline ? 'ON DUTY (Online)' : 'GO ON DUTY'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-4xl w-full mx-auto p-4 sm:p-6 space-y-6">
        
        {/* Rider Quick Earnings Header Card */}
        <div className="bg-gradient-to-br from-[#E23744]/20 via-[#1C1C1C] to-[#1C1C1C] border border-[#E23744]/30 rounded-3xl p-5 shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src={activeRider.photo}
                alt={activeRider.name}
                className="w-12 h-12 rounded-2xl object-cover border-2 border-[#E23744] shrink-0"
              />
              <div>
                <h3 className="font-bold text-white text-base">{activeRider.name}</h3>
                <span className="text-xs text-stone-400">{activeRider.vehicleType} ({activeRider.vehicleNumber}) • {activeRider.rating} ★</span>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-[#0F0F0F] px-4 py-2 rounded-2xl border border-stone-800">
              <div>
                <span className="text-[10px] text-stone-400 font-semibold uppercase block">Today's Payout</span>
                <span className="text-xl font-black text-[#24963F]">₹{riderWallet.todayEarnings}</span>
              </div>
              <div className="w-px h-8 bg-stone-800"></div>
              <div>
                <span className="text-[10px] text-stone-400 font-semibold uppercase block">Completed Runs</span>
                <span className="text-xl font-black text-white">{riderWallet.todayTrips}</span>
              </div>
            </div>
          </div>
        </div>

        {/* ACTIVE RUN WORKFLOW (If order is active) */}
        {activeDeliveryRun ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E23744] animate-ping"></span>
                Active Delivery Assignment (#{activeDeliveryRun.orderNumber})
              </h2>
              <span className="text-xs bg-[#E23744]/20 text-[#E23744] border border-[#E23744]/30 px-3 py-1 rounded-full font-bold">
                Payout for this trip: ₹55.00
              </span>
            </div>

            {/* Interactive Live Route Simulation Card */}
            <div className="bg-[#1C1C1C] border border-stone-800 rounded-3xl overflow-hidden shadow-2xl space-y-4">
              
              {/* Simulated Map View Canvas */}
              <div className="relative h-48 bg-[#0F0F0F] overflow-hidden border-b border-stone-800 flex items-center justify-center">
                {/* SVG Route Graphic */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#E23744_1px,transparent_1px)] [background-size:16px_16px]"></div>
                
                {/* Route Path Indicator */}
                <div className="relative z-10 flex items-center justify-between w-4/5 max-w-md">
                  {/* Restaurant Point */}
                  <div className="flex flex-col items-center gap-1 text-center">
                    <div className="w-10 h-10 rounded-2xl bg-[#E23744] text-white flex items-center justify-center shadow-lg font-black">
                      <Store className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-bold text-[#E23744] truncate max-w-[100px]">
                      {activeDeliveryRun.restaurant.name}
                    </span>
                  </div>

                  {/* Connecting Route Line */}
                  <div className="flex-1 mx-3 relative flex items-center">
                    <div className="w-full h-1 bg-stone-800 rounded-full overflow-hidden">
                      <div className={`h-full bg-[#E23744] transition-all duration-500 ${
                        activeDeliveryRun.stage === 'out_for_delivery' ? 'w-3/4' : 'w-1/3'
                      }`}></div>
                    </div>
                    <div className="absolute left-1/2 -translate-x-1/2 -top-3.5 bg-[#E23744] text-white p-1.5 rounded-full shadow-lg animate-bounce">
                      <Bike className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Customer Destination Point */}
                  <div className="flex flex-col items-center gap-1 text-center">
                    <div className="w-10 h-10 rounded-2xl bg-[#24963F] text-white flex items-center justify-center shadow-lg font-black">
                      <User className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-bold text-[#24963F] truncate max-w-[100px]">
                      {activeDeliveryRun.deliveryAddress.label}
                    </span>
                  </div>
                </div>
              </div>

              {/* Step-by-Step Delivery Action Center */}
              <div className="p-6 space-y-5">
                
                {/* Step 1 or 2 Details */}
                {activeDeliveryRun.stage === 'preparing' ? (
                  <div className="space-y-4">
                    <div className="bg-[#E23744]/10 border border-[#E23744]/30 rounded-2xl p-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#E23744] uppercase tracking-wider flex items-center gap-1.5">
                          <Store className="w-4 h-4" /> Step 1: Pickup from Restaurant
                        </span>
                        <span className="text-xs font-bold text-stone-300">1.4 km away</span>
                      </div>
                      <h4 className="font-black text-white text-base">{activeDeliveryRun.restaurant.name}</h4>
                      <p className="text-xs text-stone-400">{activeDeliveryRun.restaurant.address}</p>

                      <div className="pt-2 flex items-center gap-2">
                        <a
                          href={`tel:${activeDeliveryRun.restaurant.phone}`}
                          className="px-3.5 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-[#E23744] text-xs font-bold flex items-center gap-1.5 transition"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>Call Restaurant Kitchen</span>
                        </a>
                      </div>
                    </div>

                    {/* Food Items Checklist */}
                    <div className="bg-[#0F0F0F] p-4 rounded-2xl border border-stone-800 space-y-2 text-xs">
                      <span className="text-stone-400 font-bold uppercase text-[10px] block">Items in this Package ({activeDeliveryRun.items.length}):</span>
                      {activeDeliveryRun.items.map((it, idx) => (
                        <div key={idx} className="flex justify-between text-stone-200">
                          <span>{it.quantity}x {it.menuItem.name}</span>
                          <span className="text-[#24963F] font-semibold">Packed & Sealed</span>
                        </div>
                      ))}
                    </div>

                    {/* Action button */}
                    <button
                      onClick={() => markRiderPickedUp(activeDeliveryRun.id)}
                      className="w-full py-3.5 rounded-2xl bg-[#E23744] hover:bg-[#c82b37] text-white font-black text-sm transition shadow-lg shadow-[#E23744]/20 flex items-center justify-center gap-2"
                    >
                      <Check className="w-5 h-5" />
                      <span>Package Collected - Start Delivery to Customer</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="bg-[#24963F]/10 border border-[#24963F]/30 rounded-2xl p-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#24963F] uppercase tracking-wider flex items-center gap-1.5">
                          <Navigation className="w-4 h-4" /> Step 2: Deliver to Customer Doorstep
                        </span>
                        <span className="text-xs font-bold text-stone-300">2.1 km away (~8 mins)</span>
                      </div>
                      <h4 className="font-black text-white text-base">
                        Customer: {activeDeliveryRun.deliveryAddress.label}
                      </h4>
                      <p className="text-xs text-stone-400">{activeDeliveryRun.deliveryAddress.fullAddress}</p>

                      <div className="flex items-center justify-between pt-2">
                        <div className="text-xs text-stone-300">
                          <span>Payment: </span>
                          <strong className="text-[#24963F]">{activeDeliveryRun.paymentStatus} ({activeDeliveryRun.paymentMethod})</strong>
                        </div>

                        <a
                          href="tel:+919876543210"
                          className="px-3.5 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-[#24963F] text-xs font-bold flex items-center gap-1.5 transition"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>Call Customer</span>
                        </a>
                      </div>
                    </div>

                    {/* Action button */}
                    <button
                      onClick={() => markRiderDelivered(activeDeliveryRun.id)}
                      className="w-full py-3.5 rounded-2xl bg-[#24963F] hover:bg-[#1e7e34] text-white font-black text-sm transition shadow-lg shadow-[#24963F]/20 flex items-center justify-center gap-2"
                    >
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Confirm Package Delivered (+₹55.00)</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-[#1C1C1C] border border-stone-800 rounded-3xl p-8 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-[#24963F] mx-auto" />
            <h3 className="text-base font-bold text-white">You're All Caught Up!</h3>
            <p className="text-xs text-stone-400 max-w-md mx-auto">
              Place a new food order in the Android Customer App or Restaurant Portal to trigger a live delivery route request!
            </p>
            <button
              onClick={() => setViewMode('mobile')}
              className="bg-[#E23744] hover:bg-[#c82b37] text-white font-bold px-5 py-2.5 rounded-xl text-xs transition inline-flex items-center gap-1.5"
            >
              <span>Go to Android App to Place Test Order</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Available Requests */}
        {availableRequests.length > 0 && !activeDeliveryRun && (
          <div className="space-y-3">
            <h3 className="font-bold text-sm text-stone-300">Available Delivery Runs Nearby</h3>
            {availableRequests.map((ord) => (
              <div
                key={ord.id}
                className="bg-[#1C1C1C] border border-stone-800 rounded-2xl p-4 flex items-center justify-between gap-4"
              >
                <div>
                  <strong className="text-white font-bold block text-sm">{ord.restaurant.name}</strong>
                  <span className="text-xs text-stone-400">Deliver to {ord.deliveryAddress.label} • ₹{ord.grandTotal}</span>
                </div>
                <button
                  onClick={() => acceptDeliveryRun(ord.id)}
                  className="bg-[#E23744] hover:bg-[#c82b37] text-white font-bold px-4 py-2 rounded-xl text-xs transition shrink-0"
                >
                  Accept Delivery (₹55)
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
