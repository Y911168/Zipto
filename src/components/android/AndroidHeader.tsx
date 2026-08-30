import React, { useState } from 'react';
import { MapPin, ChevronDown, Bell, Search, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface AndroidHeaderProps {
  onOpenLocationModal: () => void;
  showSearch?: boolean;
}

export const AndroidHeader: React.FC<AndroidHeaderProps> = ({ 
  onOpenLocationModal, 
  showSearch = true 
}) => {
  const { selectedAddress, user, setAndroidScreen, searchQuery, setSearchQuery, setIsAuthModalOpen } = useApp();
  const [notificationOpen, setNotificationOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-stone-100 px-4 pt-3 pb-2.5 shadow-xs">
      {/* Location Bar & Profile */}
      <div className="flex items-center justify-between gap-2">
        <button 
          id="location-picker-btn"
          onClick={onOpenLocationModal}
          className="flex items-center gap-2 text-left flex-1 min-w-0 group hover:opacity-85 transition"
        >
          <div className="w-8 h-8 rounded-full bg-[#E23744]/10 flex items-center justify-center text-[#E23744] shrink-0">
            <MapPin className="w-4 h-4 text-[#E23744] fill-[#E23744]/20" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1">
              <span className="font-extrabold text-sm text-stone-900 tracking-tight truncate">
                {selectedAddress.label || selectedAddress.type}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-stone-500 shrink-0 group-hover:translate-y-0.5 transition-transform" />
            </div>
            <p className="text-[11px] text-stone-500 truncate leading-tight">
              {selectedAddress.fullAddress}
            </p>
          </div>
        </button>

        {/* Right Action Icons */}
        <div className="flex items-center gap-1.5 shrink-0">
          <div className="relative">
            <button 
              id="notifications-btn"
              onClick={() => setNotificationOpen(!notificationOpen)}
              className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 flex items-center justify-center transition relative"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#E23744] rounded-full ring-2 ring-white"></span>
            </button>

            {notificationOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-stone-100 p-3 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="flex items-center justify-between pb-2 border-b border-stone-100">
                  <span className="font-bold text-xs text-stone-900">Notifications</span>
                  <span className="text-[10px] text-[#E23744] font-semibold cursor-pointer">Mark read</span>
                </div>
                <div className="mt-2 space-y-2 text-xs">
                  <div className="p-2 bg-red-50/70 rounded-xl border border-red-100">
                    <p className="font-bold text-[#E23744] text-[11px]">🎉 50% OFF Applied!</p>
                    <p className="text-stone-600 text-[10px] mt-0.5">Use code ZIPTO50 on your dinner order.</p>
                  </div>
                  <div className="p-2 bg-stone-50 rounded-xl">
                    <p className="font-semibold text-stone-800 text-[11px]">⚡ 15-Min Express is Live</p>
                    <p className="text-stone-500 text-[10px] mt-0.5">Faster delivery in Indiranagar & Koramangala.</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <button 
            id="user-profile-badge"
            onClick={() => setAndroidScreen('profile')}
            className="w-8 h-8 rounded-full ring-2 ring-[#E23744]/30 overflow-hidden shrink-0 hover:ring-[#E23744] transition"
          >
            <img 
              src={user.avatar} 
              alt={user.name} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </button>
        </div>
      </div>

      {/* Search Input Bar */}
      {showSearch && (
        <div className="mt-2.5">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-[#E23744] absolute left-3.5 pointer-events-none" />
            <input 
              id="home-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes, restaurants or cuisines..."
              className="w-full bg-stone-100/90 hover:bg-stone-100 focus:bg-white text-stone-900 text-xs pl-9 pr-8 py-2.5 rounded-xl border border-transparent focus:border-[#E23744] focus:ring-2 focus:ring-[#E23744]/20 outline-none transition placeholder:text-stone-400 font-medium"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 text-xs text-stone-400 hover:text-stone-600 font-bold"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
