import React from 'react';
import { 
  ArrowLeft, 
  User, 
  MapPin, 
  Clock, 
  Receipt, 
  Star, 
  HelpCircle, 
  ShieldCheck, 
  LogOut, 
  ChevronRight,
  ShoppingBag,
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../../context/AppContext';

export const ProfileScreen: React.FC = () => {
  const { 
    user, 
    orderHistory, 
    setActiveOrder, 
    setAndroidScreen, 
    setIsAuthModalOpen, 
    setRatingModalOrder,
    showToast 
  } = useApp();

  return (
    <div className="min-h-full pb-20 text-stone-900 bg-stone-50">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-stone-200/80 px-4 py-3 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setAndroidScreen('home')}
            className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center text-stone-700 hover:bg-stone-200 transition"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h2 className="font-display font-black text-base text-stone-900">
            Account & Orders
          </h2>
        </div>

        <button
          onClick={() => setIsAuthModalOpen(true)}
          className="text-xs font-bold text-[#E23744] hover:underline"
        >
          Switch Profile
        </button>
      </div>

      <div className="p-4 space-y-4">
        {/* User Card */}
        <div className="bg-white rounded-2xl p-4 border border-stone-200/80 shadow-xs flex items-center gap-3">
          <div className="w-14 h-14 rounded-full overflow-hidden ring-2 ring-[#E23744]/40 shrink-0">
            <img 
              src={user.avatar} 
              alt={user.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <h3 className="font-display font-black text-base text-stone-900 truncate">
                {user.name}
              </h3>
              <span className="text-[9px] bg-[#E23744] text-white font-extrabold px-1.5 py-0.2 rounded-md shadow-xs">
                ZIPTO GOLD
              </span>
            </div>
            <p className="text-xs text-stone-500 font-medium truncate mt-0.5">
              {user.phone} • {user.email}
            </p>
          </div>
        </div>

        {/* Recent Orders History */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-extrabold text-sm text-stone-900">
              Your Orders ({orderHistory.length})
            </h3>
          </div>

          {orderHistory.length === 0 ? (
            <div className="p-6 text-center bg-white rounded-2xl border border-stone-200 text-stone-500 text-xs">
              No orders placed yet.
            </div>
          ) : (
            <div className="space-y-3">
              {orderHistory.map((order) => (
                <div
                  key={order.id}
                  className="bg-white rounded-2xl p-3.5 border border-stone-200/80 shadow-xs space-y-2.5"
                >
                  <div className="flex items-start justify-between pb-2 border-b border-stone-100">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-extrabold text-xs text-stone-900">
                          {order.restaurant.name}
                        </h4>
                        <span className={`text-[9px] font-black px-1.5 py-0.2 rounded ${
                          order.stage === 'delivered'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-red-100 text-[#E23744]'
                        }`}>
                          {order.stage === 'delivered' ? 'DELIVERED' : 'IN PROGRESS'}
                        </span>
                      </div>
                      <p className="text-[10px] text-stone-500 mt-0.5">
                        Order #{order.orderNumber} • {order.createdAt}
                      </p>
                    </div>

                    <span className="font-black text-xs text-stone-900">
                      ₹{order.grandTotal}
                    </span>
                  </div>

                  <div className="text-[11px] text-stone-600 space-y-1">
                    {order.items.map((it) => (
                      <p key={it.id} className="truncate">
                        {it.quantity}x {it.menuItem.name}
                      </p>
                    ))}
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-2">
                    <button
                      onClick={() => {
                        setActiveOrder(order);
                        setAndroidScreen('order-tracking');
                      }}
                      className="flex-1 py-1.5 bg-[#0F0F0F] hover:bg-black text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-1 shadow-xs"
                    >
                      <Clock className="w-3.5 h-3.5 text-[#E23744]" />
                      <span>Track Order</span>
                    </button>

                    {order.stage === 'delivered' && !order.hasRatedFood && (
                      <button
                        onClick={() => setRatingModalOrder(order)}
                        className="py-1.5 px-3 bg-red-50 hover:bg-red-100 text-[#E23744] border border-red-200 text-xs font-bold rounded-xl transition flex items-center gap-1"
                      >
                        <Star className="w-3.5 h-3.5 text-[#E23744] fill-[#E23744]" />
                        <span>Rate</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Settings Links */}
        <div className="bg-white rounded-2xl p-2 border border-stone-200/80 shadow-xs space-y-1 text-xs">
          <div 
            onClick={() => showToast('Help & 24/7 Support line: support@zipto.delivery')}
            className="p-2.5 rounded-xl hover:bg-stone-50 flex items-center justify-between cursor-pointer"
          >
            <div className="flex items-center gap-2.5 text-stone-800">
              <HelpCircle className="w-4 h-4 text-[#E23744]" />
              <span className="font-semibold">24x7 Customer Support & Help</span>
            </div>
            <ChevronRight className="w-4 h-4 text-stone-400" />
          </div>

          <div 
            onClick={() => showToast('All food partner certificates & food safety licenses are verified')}
            className="p-2.5 rounded-xl hover:bg-stone-50 flex items-center justify-between cursor-pointer"
          >
            <div className="flex items-center gap-2.5 text-stone-800">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span className="font-semibold">Food Hygiene & Safety Certificates</span>
            </div>
            <ChevronRight className="w-4 h-4 text-stone-400" />
          </div>
        </div>
      </div>
    </div>
  );
};
