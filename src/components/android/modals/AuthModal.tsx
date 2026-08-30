import React, { useState } from 'react';
import { X, Smartphone, ArrowRight, ShieldCheck, Sparkles, UserCheck } from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import { MOCK_USER } from '../../../data/mockData';

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, setIsAuthModalOpen, user, setUser, showToast } = useApp();

  const [authStep, setAuthStep] = useState<'phone' | 'otp'>('phone');
  const [phoneNumber, setPhoneNumber] = useState('9845012345');
  const [otpCode, setOtpCode] = useState(['5', '8', '2', '0']);

  if (!isAuthModalOpen) return null;

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.length < 10) {
      showToast('Please enter a valid 10-digit phone number');
      return;
    }
    setAuthStep('otp');
    showToast(`OTP sent to +91 ${phoneNumber}`);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setUser({
      ...user,
      phone: `+91 ${phoneNumber}`,
    });
    setIsAuthModalOpen(false);
    setAuthStep('phone');
    showToast('Logged in successfully!');
  };

  const handleQuickLogin = (name: string, phone: string, avatar: string) => {
    setUser({
      ...user,
      name,
      phone,
      avatar,
    });
    setIsAuthModalOpen(false);
    showToast(`Signed in as ${name}`);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end justify-center p-0 sm:p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-[420px] bg-white rounded-t-3xl sm:rounded-3xl max-h-[85vh] flex flex-col overflow-hidden shadow-2xl animate-in slide-in-from-bottom-6 duration-300">
        
        {/* Header */}
        <div className="p-4 bg-[#E23744] text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center font-black text-white text-base">
              Z
            </div>
            <div>
              <h3 className="font-display font-black text-base leading-tight">
                ZIPTO Account
              </h3>
              <p className="text-[10px] text-white/80 font-medium">
                Local Fast Delivery & Live GPS Tracking
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsAuthModalOpen(false)}
            className="w-8 h-8 rounded-full bg-black/20 text-white flex items-center justify-center hover:bg-black/40 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 overflow-y-auto space-y-4 text-xs">
          {authStep === 'phone' ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="font-extrabold text-xs text-stone-900 block mb-1">
                  Enter Mobile Number
                </label>
                <div className="flex items-center bg-stone-50 border border-stone-200 rounded-xl px-3 py-2.5 focus-within:border-[#E23744] focus-within:bg-white transition">
                  <span className="font-extrabold text-stone-600 text-xs pr-2 border-r border-stone-300">
                    +91
                  </span>
                  <input
                    type="tel"
                    maxLength={10}
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                    placeholder="98765 43210"
                    className="flex-1 pl-2 text-xs font-bold tracking-wider outline-none bg-transparent"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#E23744] hover:bg-[#c82b37] text-white font-black text-xs rounded-xl shadow-md transition flex items-center justify-center gap-1.5"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div>
                <label className="font-extrabold text-xs text-stone-900 block mb-1">
                  Enter 4-Digit OTP
                </label>
                <p className="text-[11px] text-stone-500 mb-2">Sent to +91 {phoneNumber}</p>
                <div className="flex justify-between gap-2">
                  {[0, 1, 2, 3].map((idx) => (
                    <input
                      key={idx}
                      type="text"
                      maxLength={1}
                      value={otpCode[idx] || ''}
                      onChange={(e) => {
                        const copy = [...otpCode];
                        copy[idx] = e.target.value;
                        setOtpCode(copy);
                      }}
                      className="w-14 h-12 text-center text-lg font-black bg-stone-50 border border-stone-200 rounded-xl focus:border-[#E23744] outline-none"
                    />
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#E23744] hover:bg-[#c82b37] text-white font-black text-xs rounded-xl shadow-md transition"
              >
                Verify & Sign In
              </button>
            </form>
          )}

          {/* Quick Demo Accounts */}
          <div className="pt-3 border-t border-stone-100">
            <h4 className="font-bold text-[11px] text-stone-400 uppercase tracking-wider mb-2">
              Quick Test Profiles
            </h4>

            <div className="space-y-1.5">
              <button
                type="button"
                onClick={() => handleQuickLogin('Yash Sharma', '+91 98450 12345', 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200')}
                className="w-full p-2.5 bg-stone-50 hover:bg-[#E23744]/10 rounded-xl border border-stone-200 flex items-center justify-between text-left transition"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-[#E23744]/20 text-[#E23744] font-bold flex items-center justify-center text-xs">
                    YS
                  </div>
                  <div>
                    <p className="font-bold text-xs text-stone-900">Yash Sharma (Indiranagar)</p>
                    <p className="text-[10px] text-stone-500">+91 98450 12345</p>
                  </div>
                </div>
                <UserCheck className="w-4 h-4 text-[#E23744]" />
              </button>

              <button
                type="button"
                onClick={() => handleQuickLogin('Priya Verma', '+91 97123 45678', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200')}
                className="w-full p-2.5 bg-stone-50 hover:bg-[#E23744]/10 rounded-xl border border-stone-200 flex items-center justify-between text-left transition"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-[#E23744]/20 text-[#E23744] font-bold flex items-center justify-center text-xs">
                    PV
                  </div>
                  <div>
                    <p className="font-bold text-xs text-stone-900">Priya Verma (Koramangala)</p>
                    <p className="text-[10px] text-stone-500">+91 97123 45678</p>
                  </div>
                </div>
                <UserCheck className="w-4 h-4 text-[#E23744]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
