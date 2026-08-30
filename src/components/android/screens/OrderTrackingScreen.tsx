import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Bike, 
  CheckCircle2, 
  Clock, 
  Phone, 
  MessageSquare, 
  ShieldCheck, 
  Star, 
  ChefHat, 
  ShoppingBag, 
  MapPin, 
  RotateCcw,
  Sparkles,
  Navigation,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import { OrderStage } from '../../../types';

export const OrderTrackingScreen: React.FC = () => {
  const { 
    activeOrder, 
    setAndroidScreen, 
    advanceOrderStage, 
    setRatingModalOrder,
    showToast 
  } = useApp();

  const [isSimulating, setIsSimulating] = useState(false);
  const [showOrderSummary, setShowOrderSummary] = useState(false);
  const [etaMinutes, setEtaMinutes] = useState(16);

  // Auto progression effect if simulation is enabled
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isSimulating && activeOrder && activeOrder.stage !== 'delivered') {
      timer = setTimeout(() => {
        advanceOrderStage(activeOrder.id);
        if (activeOrder.stage === 'placed') setEtaMinutes(18);
        else if (activeOrder.stage === 'preparing') setEtaMinutes(12);
        else if (activeOrder.stage === 'out_for_delivery') {
          setEtaMinutes(0);
          setIsSimulating(false);
        }
      }, 3500);
    }
    return () => clearTimeout(timer);
  }, [isSimulating, activeOrder, advanceOrderStage]);

  if (!activeOrder) {
    return (
      <div className="p-8 text-center text-stone-900 min-h-full flex flex-col items-center justify-center">
        <Bike className="w-12 h-12 text-[#E23744] mb-3" />
        <h3 className="font-bold text-base">No Active Orders to Track</h3>
        <p className="text-xs text-stone-500 mt-1">Place an order from any restaurant to see live GPS tracking.</p>
        <button
          onClick={() => setAndroidScreen('home')}
          className="mt-4 px-5 py-2.5 bg-[#E23744] hover:bg-[#CB202D] text-white font-bold text-xs rounded-xl shadow-md transition"
        >
          Explore Restaurants
        </button>
      </div>
    );
  }

  const stages: { key: OrderStage; title: string; subtitle: string; icon: React.ReactNode }[] = [
    {
      key: 'placed',
      title: 'Order Placed & Confirmed',
      subtitle: 'Restaurant has received your order',
      icon: <CheckCircle2 className="w-4 h-4" />,
    },
    {
      key: 'preparing',
      title: 'Restaurant Preparing Food',
      subtitle: 'Chef is cooking your fresh hot meal with hygiene checks',
      icon: <ChefHat className="w-4 h-4" />,
    },
    {
      key: 'out_for_delivery',
      title: 'Out for Delivery',
      subtitle: `${activeOrder.deliveryPartner.name} is on the way on an electric scooter`,
      icon: <Bike className="w-4 h-4" />,
    },
    {
      key: 'delivered',
      title: 'Delivered at Doorstep',
      subtitle: 'Order delivered successfully. Enjoy your meal!',
      icon: <Sparkles className="w-4 h-4" />,
    },
  ];

  const getStageIndex = (stage: OrderStage) => {
    switch (stage) {
      case 'placed': return 0;
      case 'preparing': return 1;
      case 'out_for_delivery': return 2;
      case 'delivered': return 3;
      default: return 0;
    }
  };

  const currentStageIndex = getStageIndex(activeOrder.stage);

  return (
    <div className="min-h-full pb-20 text-stone-900 bg-stone-50">
      {/* Top Header Bar */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-stone-200/80 px-4 py-3 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setAndroidScreen('home')}
            className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center text-stone-700 hover:bg-stone-200 transition"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-display font-black text-sm text-stone-900">
                Order #{activeOrder.orderNumber}
              </h2>
              <span className={`text-[9px] font-black px-1.5 py-0.2 rounded-full ${
                activeOrder.stage === 'delivered'
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-amber-100 text-amber-900 animate-pulse'
              }`}>
                {activeOrder.stage === 'delivered' ? 'DELIVERED' : 'LIVE TRACKING'}
              </span>
            </div>
            <p className="text-[10px] text-stone-500 truncate max-w-[200px]">
              {activeOrder.restaurant.name}
            </p>
          </div>
        </div>

        {/* Live Simulation Controls */}
        <button
          onClick={() => {
            if (activeOrder.stage === 'delivered') {
              advanceOrderStage(activeOrder.id, 'placed');
              setEtaMinutes(20);
            } else {
              advanceOrderStage(activeOrder.id);
            }
          }}
          className="text-[11px] font-extrabold bg-[#0F0F0F] text-white px-2.5 py-1.5 rounded-xl hover:bg-black transition flex items-center gap-1 shadow-xs"
        >
          <RotateCcw className="w-3 h-3 text-[#E23744]" />
          <span>{activeOrder.stage === 'delivered' ? 'Re-track' : 'Next Stage ⏩'}</span>
        </button>
      </div>

      {/* Live Visual Map Route Simulator */}
      <div className="relative h-56 w-full bg-[#1C1C1C] overflow-hidden border-b border-stone-800">
        {/* Map stylized background grid and roads */}
        <div className="absolute inset-0 opacity-25">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#475569" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
            {/* Road vectors */}
            <path d="M 20 80 Q 140 40 220 120 T 380 90" fill="none" stroke="#64748b" strokeWidth="12" strokeLinecap="round" opacity="0.4" />
            <path d="M 40 180 Q 180 160 260 80 T 400 160" fill="none" stroke="#64748b" strokeWidth="12" strokeLinecap="round" opacity="0.4" />
            {/* Active Delivery Route in Neon Red */}
            <path 
              d="M 50 140 C 120 140, 160 70, 240 80 S 330 140, 360 70" 
              fill="none" 
              stroke="#E23744" 
              strokeWidth="4" 
              strokeDasharray="6 4"
              strokeLinecap="round" 
            />
          </svg>
        </div>

        {/* Restaurant Marker (Origin) */}
        <div className="absolute left-10 top-24 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          <div className="w-8 h-8 rounded-full bg-[#E23744] text-white flex items-center justify-center shadow-lg ring-4 ring-[#E23744]/30">
            <ChefHat className="w-4 h-4" />
          </div>
          <span className="bg-stone-900/90 text-white text-[9px] font-black px-2 py-0.5 rounded-full mt-1 border border-stone-700">
            {activeOrder.restaurant.name.slice(0, 14)}...
          </span>
        </div>

        {/* Destination Marker (Home) */}
        <div className="absolute right-8 top-12 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          <div className="w-8 h-8 rounded-full bg-[#24963F] text-white flex items-center justify-center shadow-lg ring-4 ring-emerald-500/30">
            <MapPin className="w-4 h-4" />
          </div>
          <span className="bg-stone-900/90 text-white text-[9px] font-black px-2 py-0.5 rounded-full mt-1 border border-stone-700">
            Your Home
          </span>
        </div>

        {/* Dynamic Delivery Rider Moving Along Path */}
        <div 
          className="absolute transition-all duration-1000 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
          style={{
            left: currentStageIndex === 0 ? '25%' : currentStageIndex === 1 ? '38%' : currentStageIndex === 2 ? '68%' : '85%',
            top: currentStageIndex === 0 ? '58%' : currentStageIndex === 1 ? '42%' : currentStageIndex === 2 ? '38%' : '26%',
          }}
        >
          <div className="relative">
            <div className="absolute -inset-2 bg-[#E23744] rounded-full animate-pulse opacity-75 pointer-events-none" />
            <div className="w-10 h-10 rounded-full bg-[#E23744] text-white flex items-center justify-center shadow-xl ring-2 ring-white">
              <Bike className="w-5 h-5 stroke-[2.5]" />
            </div>
          </div>
          <div className="bg-[#E23744] text-white font-black text-[10px] px-2 py-0.5 rounded-full mt-1 shadow-md flex items-center gap-1">
            <Navigation className="w-2.5 h-2.5" />
            <span>{currentStageIndex >= 3 ? 'Arrived' : 'On The Way'}</span>
          </div>
        </div>

        {/* Map Floating Status Pill */}
        <div className="absolute bottom-2.5 left-3 right-3 bg-stone-900/95 backdrop-blur-md rounded-xl p-2 flex items-center justify-between text-white border border-stone-700/70 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#24963F] animate-ping" />
            <span className="font-bold text-[11px]">
              {activeOrder.stage === 'delivered' 
                ? 'Delivered at Doorstep' 
                : activeOrder.stage === 'out_for_delivery'
                ? `Rider is ${activeOrder.restaurant.area ? 'near ' + activeOrder.restaurant.area : 'approaching'}`
                : 'Kitchen preparing your food'}
            </span>
          </div>
          <span className="text-[10px] text-[#E23744] bg-white px-2 py-0.5 rounded font-black">
            {activeOrder.stage === 'delivered' ? 'Delivered' : `ETA: ~${etaMinutes} mins`}
          </span>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Estimated Time Card */}
        <div className="bg-[#E23744] text-white rounded-2xl p-4 shadow-md flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-white/80 uppercase tracking-wider block">
              Estimated Delivery
            </span>
            <h3 className="font-display font-black text-2xl leading-none mt-1">
              {activeOrder.stage === 'delivered' ? 'Delivered!' : `${etaMinutes} Minutes`}
            </h3>
            <p className="text-xs text-white/90 font-medium mt-1">
              {activeOrder.stage === 'delivered' 
                ? 'Order completed at doorstep' 
                : 'Hot & fresh food arriving shortly'}
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-xs flex items-center justify-center text-white">
            <Clock className="w-7 h-7" />
          </div>
        </div>

        {/* Step-by-Step Progress Timeline */}
        <div className="bg-white rounded-2xl p-4 border border-stone-200/80 shadow-xs">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-stone-100">
            <h3 className="font-display font-extrabold text-sm text-stone-900">
              Live Order Timeline
            </h3>
            <button
              onClick={() => setIsSimulating(!isSimulating)}
              className={`text-[10px] font-extrabold px-2.5 py-1 rounded-lg transition ${
                isSimulating 
                  ? 'bg-rose-100 text-rose-800' 
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {isSimulating ? '⏸ Pause Auto-Sim' : '▶ Auto-Simulate (10s)'}
            </button>
          </div>

          <div className="space-y-4">
            {stages.map((stage, idx) => {
              const isDone = currentStageIndex >= idx;
              const isCurrent = currentStageIndex === idx;

              return (
                <div key={stage.key} className="flex items-start gap-3 relative">
                  {/* Vertical Connecting Line */}
                  {idx < stages.length - 1 && (
                    <div 
                      className={`absolute left-3.5 top-7 bottom-0 w-0.5 -mb-4 transition-colors duration-500 ${
                        currentStageIndex > idx ? 'bg-[#E23744]' : 'bg-stone-200'
                      }`}
                    />
                  )}

                  {/* Step Node Icon */}
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 z-10 transition duration-300 ${
                    isDone 
                      ? 'bg-[#E23744] text-white shadow-xs ring-4 ring-red-100' 
                      : 'bg-stone-100 text-stone-400 border border-stone-300'
                  }`}>
                    {stage.icon}
                  </div>

                  {/* Step Description */}
                  <div className="flex-1 min-w-0 pt-0.5">
                    <div className="flex items-center justify-between">
                      <h4 className={`text-xs ${isCurrent ? 'font-black text-[#E23744]' : isDone ? 'font-bold text-stone-900' : 'font-medium text-stone-400'}`}>
                        {stage.title}
                      </h4>
                      {isCurrent && (
                        <span className="text-[9px] bg-red-100 text-[#E23744] font-extrabold px-1.5 py-0.2 rounded-full animate-pulse">
                          IN PROGRESS
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-stone-500 mt-0.5 leading-tight">
                      {stage.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Delivery Partner Profile Card */}
        <div className="bg-white rounded-2xl p-4 border border-stone-200/80 shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-black uppercase tracking-wider text-stone-400">
              Delivery Partner Assigned
            </span>
            <div className="flex items-center gap-1 text-[10px] font-bold text-[#24963F] bg-emerald-50 px-2 py-0.5 rounded-md">
              <ShieldCheck className="w-3 h-3 text-[#24963F]" />
              <span>Verified & Vaccinated</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full overflow-hidden bg-stone-200 ring-2 ring-red-200 shrink-0">
              <img 
                src={activeOrder.deliveryPartner.photo} 
                alt={activeOrder.deliveryPartner.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="flex-1 min-w-0">
              <h4 className="font-extrabold text-sm text-stone-900 truncate">
                {activeOrder.deliveryPartner.name}
              </h4>
              <div className="flex items-center gap-1 text-xs text-stone-600 mt-0.5">
                <Star className="w-3 h-3 text-[#24963F] fill-[#24963F]" />
                <span className="font-bold">{activeOrder.deliveryPartner.rating}</span>
                <span className="text-[10px] text-stone-400">({activeOrder.deliveryPartner.totalDeliveries} trips)</span>
              </div>
              <p className="text-[10px] text-stone-500 font-medium truncate mt-0.5">
                {activeOrder.deliveryPartner.vehicleNumber} ({activeOrder.deliveryPartner.vehicleType})
              </p>
            </div>

            {/* Call & Chat Buttons */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={() => showToast(`Calling ${activeOrder.deliveryPartner.name} (${activeOrder.deliveryPartner.phone})...`)}
                className="w-9 h-9 rounded-full bg-[#24963F] text-white flex items-center justify-center hover:bg-emerald-600 shadow-xs transition"
              >
                <Phone className="w-4 h-4" />
              </button>
              <button
                onClick={() => showToast(`Chat with ${activeOrder.deliveryPartner.name} opened: "I am near the gate"`)}
                className="w-9 h-9 rounded-full bg-[#0F0F0F] text-white flex items-center justify-center hover:bg-black shadow-xs transition"
              >
                <MessageSquare className="w-4 h-4 text-[#E23744]" />
              </button>
            </div>
          </div>
        </div>

        {/* Rate Order CTA if Delivered */}
        {activeOrder.stage === 'delivered' && (
          <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-200 shadow-xs text-center space-y-2">
            <h4 className="font-display font-black text-sm text-emerald-950">
              How was your Zipto experience?
            </h4>
            <p className="text-xs text-emerald-800 font-medium">
              Rate your food and delivery partner to help local chefs & riders!
            </p>
            <button
              onClick={() => setRatingModalOrder(activeOrder)}
              className="mt-1 px-5 py-2.5 bg-[#24963F] hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-md transition"
            >
              ★ Rate Food & Delivery Partner
            </button>
          </div>
        )}

        {/* Order Details Accordion */}
        <div className="bg-white rounded-2xl p-3.5 border border-stone-200/80 shadow-xs">
          <button
            onClick={() => setShowOrderSummary(!showOrderSummary)}
            className="w-full flex items-center justify-between text-left font-bold text-xs text-stone-800"
          >
            <span className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-[#E23744]" />
              <span>Order Summary ({activeOrder.items.length} items)</span>
            </span>
            {showOrderSummary ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {showOrderSummary && (
            <div className="mt-3 pt-3 border-t border-stone-100 space-y-2 text-xs text-stone-600">
              {activeOrder.items.map((item) => (
                <div key={item.id} className="flex justify-between items-center">
                  <span>{item.quantity}x {item.menuItem.name}</span>
                  <span className="font-semibold text-stone-800">₹{item.itemTotal * item.quantity}</span>
                </div>
              ))}
              <div className="pt-2 border-t border-stone-100 flex justify-between font-bold text-stone-900">
                <span>Total Paid via {activeOrder.paymentMethod}</span>
                <span className="text-[#E23744]">₹{activeOrder.grandTotal}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
