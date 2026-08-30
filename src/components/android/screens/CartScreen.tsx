import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Trash2, 
  Plus, 
  Minus, 
  MapPin, 
  Tag, 
  Check, 
  ChevronRight, 
  CreditCard, 
  Smartphone, 
  Banknote, 
  ShieldCheck, 
  Heart,
  ShoppingBag,
  Sparkles,
  Percent
} from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import { MOCK_COUPONS } from '../../../data/mockData';

interface CartScreenProps {
  onOpenLocationModal: () => void;
}

export const CartScreen: React.FC<CartScreenProps> = ({ onOpenLocationModal }) => {
  const { 
    cart, 
    updateQuantity, 
    removeFromCart, 
    clearCart, 
    cartRestaurant, 
    setAndroidScreen,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    tipAmount,
    setTipAmount,
    selectedAddress,
    itemTotal,
    deliveryFee,
    platformFee,
    taxesTotal,
    discountTotal,
    grandTotal,
    placeOrder,
    showToast
  } = useApp();

  const [couponInput, setCouponInput] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'UPI' | 'Card' | 'NetBanking'>('UPI');
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  if (cart.length === 0) {
    return (
      <div className="min-h-full flex flex-col items-center justify-center p-6 text-center text-stone-900">
        <div className="w-20 h-20 bg-red-50 text-[#E23744] rounded-full flex items-center justify-center mb-4">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h3 className="font-display font-black text-xl text-stone-900">Your Cart is Empty</h3>
        <p className="text-xs text-stone-500 max-w-xs mt-1">
          Good food is always cooking! Explore our best local restaurants and add your cravings.
        </p>
        <button
          onClick={() => setAndroidScreen('home')}
          className="mt-6 px-6 py-3 bg-[#E23744] hover:bg-[#CB202D] text-white font-extrabold text-xs rounded-xl shadow-md transition active:scale-95"
        >
          Browse Restaurants
        </button>
      </div>
    );
  }

  const handleApplyCoupon = (code: string) => {
    const res = applyCoupon(code);
    if (res.success) {
      setCouponInput('');
    } else {
      showToast(res.message);
    }
  };

  const handlePlaceOrder = () => {
    setIsPlacingOrder(true);
    setTimeout(() => {
      placeOrder(paymentMethod);
      setIsPlacingOrder(false);
    }, 600);
  };

  return (
    <div className="min-h-full pb-28 text-stone-900 bg-[#F8F8F8]">
      {/* Top Header */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-stone-200/80 px-4 py-3 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setAndroidScreen('restaurant-detail')}
            className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center text-stone-700 hover:bg-stone-200 transition"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="font-display font-black text-base text-stone-900">
              Cart & Checkout
            </h2>
            <p className="text-[10px] text-stone-500 font-medium">
              Ordering from {cartRestaurant?.name || 'Local Kitchen'}
            </p>
          </div>
        </div>

        <button
          onClick={clearCart}
          className="text-xs font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear</span>
        </button>
      </div>

      <div className="p-4 space-y-4">
        {/* Delivery Address Card */}
        <div className="bg-white rounded-2xl p-3.5 border border-stone-200/80 shadow-xs">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-2.5 flex-1 min-w-0">
              <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center text-[#E23744] shrink-0 mt-0.5">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-xs text-stone-900">
                    Delivering to {selectedAddress.type}
                  </span>
                  <span className="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.2 rounded">
                    15-25 Mins
                  </span>
                </div>
                <p className="text-[11px] text-stone-600 truncate mt-0.5">
                  {selectedAddress.fullAddress}
                </p>
                {selectedAddress.landmark && (
                  <p className="text-[10px] text-stone-400">Landmark: {selectedAddress.landmark}</p>
                )}
              </div>
            </div>

            <button
              onClick={onOpenLocationModal}
              className="text-xs font-extrabold text-[#E23744] hover:underline shrink-0 px-2 py-1"
            >
              CHANGE
            </button>
          </div>
        </div>

        {/* Cart Items List */}
        <div className="bg-white rounded-2xl p-3.5 border border-stone-200/80 shadow-xs space-y-3">
          <h3 className="font-display font-extrabold text-sm text-stone-900 pb-2 border-b border-stone-100">
            Order Items ({cart.length})
          </h3>

          <div className="divide-y divide-stone-100">
            {cart.map((item) => (
              <div key={item.id} className="py-2.5 flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${item.menuItem.type === 'veg' ? 'bg-emerald-600' : 'bg-rose-600'}`} />
                    <h4 className="font-bold text-xs text-stone-900 truncate">
                      {item.menuItem.name}
                    </h4>
                  </div>

                  {/* Selected Customizations summary */}
                  {item.selectedOptions && item.selectedOptions.length > 0 && (
                    <p className="text-[10px] text-stone-500 mt-0.5">
                      {item.selectedOptions.map((o) => o.optionName).join(', ')}
                    </p>
                  )}

                  <p className="font-extrabold text-xs text-stone-900 mt-1">
                    ₹{item.itemTotal * item.quantity}
                  </p>
                </div>

                {/* Quantity Controller */}
                <div className="flex items-center bg-[#E23744]/10 rounded-xl border border-[#E23744]/30 font-bold text-xs p-0.5 shrink-0">
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                    className="w-6 h-6 rounded-lg bg-white text-[#E23744] flex items-center justify-center shadow-xs hover:bg-red-50 transition"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="px-2 text-xs font-black text-[#E23744]">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                    className="w-6 h-6 rounded-lg bg-white text-[#E23744] flex items-center justify-center shadow-xs hover:bg-red-50 transition"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => setAndroidScreen('restaurant-detail')}
            className="w-full py-2 bg-red-50/50 hover:bg-red-50 rounded-xl text-xs font-bold text-[#E23744] border border-red-200 flex items-center justify-center gap-1 transition"
          >
            <Plus className="w-3.5 h-3.5 text-[#E23744]" />
            <span>Add more items</span>
          </button>
        </div>

        {/* Coupon Discount Section */}
        <div className="bg-white rounded-2xl p-3.5 border border-stone-200/80 shadow-xs space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-stone-900">
              <Tag className="w-4 h-4 text-[#E23744]" />
              <span>Offers & Coupons</span>
            </div>
            {appliedCoupon && (
              <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                Saved ₹{discountTotal}
              </span>
            )}
          </div>

          {appliedCoupon ? (
            <div className="bg-emerald-50 border border-emerald-300 rounded-xl p-2.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold">
                  ✓
                </div>
                <div>
                  <p className="font-extrabold text-xs text-emerald-950">
                    '{appliedCoupon.code}' Applied
                  </p>
                  <p className="text-[10px] text-emerald-800 font-medium">
                    {appliedCoupon.title}
                  </p>
                </div>
              </div>
              <button
                onClick={removeCoupon}
                className="text-[11px] font-bold text-rose-600 hover:underline"
              >
                Remove
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  placeholder="Enter Coupon Code"
                  className="flex-1 bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs font-bold uppercase tracking-wider outline-none focus:border-[#E23744] focus:ring-1 focus:ring-[#E23744]"
                />
                <button
                  onClick={() => handleApplyCoupon(couponInput)}
                  disabled={!couponInput.trim()}
                  className="px-4 py-2 bg-[#E23744] disabled:opacity-40 text-white font-bold text-xs rounded-xl shadow-xs hover:bg-[#CB202D] transition"
                >
                  Apply
                </button>
              </div>

              {/* Available Coupons list */}
              <div className="space-y-1.5 pt-1">
                {MOCK_COUPONS.slice(0, 2).map((c) => (
                  <div 
                    key={c.code}
                    className="p-2 bg-stone-50 hover:bg-red-50/50 rounded-xl border border-dashed border-stone-300 flex items-center justify-between transition"
                  >
                    <div>
                      <span className="font-black text-[11px] text-[#E23744] bg-red-50 px-1.5 py-0.5 rounded border border-red-200">
                        {c.code}
                      </span>
                      <p className="text-[10px] text-stone-600 mt-0.5 font-medium">{c.title}</p>
                    </div>
                    <button
                      onClick={() => handleApplyCoupon(c.code)}
                      className="text-[11px] font-black text-[#E23744] hover:text-[#CB202D]"
                    >
                      APPLY
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Tip Delivery Partner */}
        <div className="bg-white rounded-2xl p-3.5 border border-stone-200/80 shadow-xs">
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-stone-900">
              <Heart className="w-4 h-4 text-[#E23744] fill-[#E23744]/20" />
              <span>Tip your Delivery Partner</span>
            </div>
            <span className="text-[10px] text-stone-400 font-medium">100% goes to driver</span>
          </div>

          <div className="flex items-center gap-2 mt-2">
            {[0, 10, 20, 30, 50].map((amount) => (
              <button
                key={amount}
                onClick={() => setTipAmount(amount)}
                className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition border ${
                  tipAmount === amount
                    ? 'bg-[#E23744] text-white border-[#E23744] shadow-xs'
                    : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                }`}
              >
                {amount === 0 ? 'No Tip' : `₹${amount}`}
              </button>
            ))}
          </div>
        </div>

        {/* Payment Method Selector */}
        <div className="bg-white rounded-2xl p-3.5 border border-stone-200/80 shadow-xs space-y-2.5">
          <h3 className="font-display font-extrabold text-sm text-stone-900">
            Payment Option
          </h3>

          <div className="space-y-2">
            {/* UPI Option */}
            <div
              onClick={() => setPaymentMethod('UPI')}
              className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition ${
                paymentMethod === 'UPI' ? 'bg-red-50/60 border-[#E23744]' : 'bg-white border-stone-200'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center font-black text-xs">
                  UPI
                </div>
                <div>
                  <p className="font-bold text-xs text-stone-900">UPI (Google Pay, PhonePe, Paytm)</p>
                  <p className="text-[10px] text-stone-500">Fast & instant payment</p>
                </div>
              </div>
              <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                paymentMethod === 'UPI' ? 'border-[#E23744] bg-[#E23744] text-white' : 'border-stone-300'
              }`}>
                {paymentMethod === 'UPI' && <Check className="w-2.5 h-2.5 stroke-[3]" />}
              </div>
            </div>

            {/* Cash on Delivery */}
            <div
              onClick={() => setPaymentMethod('COD')}
              className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition ${
                paymentMethod === 'COD' ? 'bg-red-50/60 border-[#E23744]' : 'bg-white border-stone-200'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-black text-xs">
                  <Banknote className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-xs text-stone-900">Cash on Delivery (COD)</p>
                  <p className="text-[10px] text-stone-500">Pay cash or QR upon delivery</p>
                </div>
              </div>
              <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                paymentMethod === 'COD' ? 'border-[#E23744] bg-[#E23744] text-white' : 'border-stone-300'
              }`}>
                {paymentMethod === 'COD' && <Check className="w-2.5 h-2.5 stroke-[3]" />}
              </div>
            </div>

            {/* Card Option */}
            <div
              onClick={() => setPaymentMethod('Card')}
              className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition ${
                paymentMethod === 'Card' ? 'bg-red-50/60 border-[#E23744]' : 'bg-white border-stone-200'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-black text-xs">
                  <CreditCard className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-xs text-stone-900">Credit / Debit Card</p>
                  <p className="text-[10px] text-stone-500">Visa, Mastercard, RuPay</p>
                </div>
              </div>
              <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                paymentMethod === 'Card' ? 'border-[#E23744] bg-[#E23744] text-white' : 'border-stone-300'
              }`}>
                {paymentMethod === 'Card' && <Check className="w-2.5 h-2.5 stroke-[3]" />}
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Bill Summary */}
        <div className="bg-white rounded-2xl p-3.5 border border-stone-200/80 shadow-xs space-y-2 text-xs">
          <h3 className="font-display font-extrabold text-sm text-stone-900 pb-1 border-b border-stone-100">
            Bill Details
          </h3>

          <div className="flex justify-between text-stone-600">
            <span>Item Total</span>
            <span className="font-semibold text-stone-800">₹{itemTotal}</span>
          </div>

          <div className="flex justify-between text-stone-600">
            <span className="flex items-center gap-1">
              <span>Delivery Partner Fee</span>
              {deliveryFee === 0 && <span className="text-[9px] bg-emerald-100 text-emerald-800 px-1 rounded font-bold">FREE</span>}
            </span>
            <span className="font-semibold text-stone-800">
              {deliveryFee === 0 ? <span className="text-emerald-600">₹0</span> : `₹${deliveryFee}`}
            </span>
          </div>

          <div className="flex justify-between text-stone-600">
            <span>Platform Fee</span>
            <span className="font-semibold text-stone-800">₹{platformFee}</span>
          </div>

          <div className="flex justify-between text-stone-600">
            <span>GST & Restaurant Charges (5%)</span>
            <span className="font-semibold text-stone-800">₹{taxesTotal}</span>
          </div>

          {tipAmount > 0 && (
            <div className="flex justify-between text-stone-600">
              <span>Delivery Tip</span>
              <span className="font-semibold text-stone-800">₹{tipAmount}</span>
            </div>
          )}

          {discountTotal > 0 && (
            <div className="flex justify-between text-emerald-700 font-bold">
              <span>Coupon Discount ({appliedCoupon?.code})</span>
              <span>- ₹{discountTotal}</span>
            </div>
          )}

          <div className="pt-2 border-t border-stone-200 flex justify-between items-center font-black text-sm text-stone-950">
            <span>TO PAY</span>
            <span className="text-base font-black text-[#E23744]">₹{grandTotal}</span>
          </div>
        </div>
      </div>

      {/* Fixed Bottom Checkout Action Bar */}
      <div className="fixed bottom-14 left-0 right-0 max-w-[420px] mx-auto px-4 z-20">
        <div className="bg-[#0F0F0F] text-white p-3 rounded-2xl shadow-xl flex items-center justify-between border border-stone-800">
          <div>
            <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">
              Total with {paymentMethod}
            </span>
            <span className="font-extrabold text-base text-white">₹{grandTotal}</span>
          </div>

          <button
            id="place-order-btn"
            onClick={handlePlaceOrder}
            disabled={isPlacingOrder}
            className="bg-[#E23744] hover:bg-[#CB202D] active:scale-95 text-white font-black px-6 py-2.5 rounded-xl shadow-lg transition flex items-center gap-2 text-xs"
          >
            {isPlacingOrder ? (
              <span className="animate-spin">⏳ Placing...</span>
            ) : (
              <>
                <span>Place Order</span>
                <ChevronRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
