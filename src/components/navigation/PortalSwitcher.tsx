import React from 'react';
import { 
  Smartphone, 
  Globe, 
  ChefHat, 
  Bike, 
  ShieldCheck, 
  Layers
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ViewMode } from '../../types';

export const PortalSwitcher: React.FC = () => {
  const { viewMode, setViewMode, orderHistory } = useApp();

  const pendingCount = orderHistory.filter(o => o.stage === 'placed').length;
  const activeDeliveryCount = orderHistory.filter(o => o.stage === 'preparing' || o.stage === 'out_for_delivery').length;

  const portals: { id: ViewMode; label: string; icon: React.ReactNode; badge?: number; color: string }[] = [
    {
      id: 'mobile',
      label: 'Android App',
      icon: <Smartphone className="w-3.5 h-3.5" />,
      color: 'amber',
    },
    {
      id: 'website',
      label: 'Consumer Web',
      icon: <Globe className="w-3.5 h-3.5" />,
      color: 'amber',
    },
    {
      id: 'restaurant-portal',
      label: 'Partner KDS',
      icon: <ChefHat className="w-3.5 h-3.5" />,
      badge: pendingCount > 0 ? pendingCount : undefined,
      color: 'emerald',
    },
    {
      id: 'delivery-portal',
      label: 'Rider App',
      icon: <Bike className="w-3.5 h-3.5" />,
      badge: activeDeliveryCount > 0 ? activeDeliveryCount : undefined,
      color: 'sky',
    },
    {
      id: 'admin-portal',
      label: 'Admin Control',
      icon: <ShieldCheck className="w-3.5 h-3.5" />,
      color: 'purple',
    },
  ];

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 bg-stone-900/95 backdrop-blur-md border border-stone-700/80 rounded-2xl p-1.5 shadow-2xl flex items-center gap-1 max-w-[95vw] overflow-x-auto">
      <div className="flex items-center gap-1 px-2 text-[10px] font-bold uppercase tracking-wider text-stone-400 hidden sm:flex">
        <Layers className="w-3 h-3 text-[#E23744]" />
        <span>Portals:</span>
      </div>

      {portals.map((p) => {
        const isActive = viewMode === p.id;
        return (
          <button
            key={p.id}
            onClick={() => setViewMode(p.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition shrink-0 relative ${
              isActive
                ? 'bg-[#E23744] text-white shadow-lg shadow-[#E23744]/30'
                : 'text-stone-300 hover:text-white hover:bg-stone-800'
            }`}
          >
            {p.icon}
            <span>{p.label}</span>

            {/* Notification Badge */}
            {p.badge !== undefined && (
              <span className={`w-4 h-4 rounded-full text-[10px] font-black flex items-center justify-center -mr-1 ${
                isActive ? 'bg-stone-950 text-white ring-1 ring-white/30' : 'bg-red-500 text-white'
              }`}>
                {p.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
