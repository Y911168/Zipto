import React from 'react';
import { Home, Compass, ShoppingBag, Bike, Code2, User as UserIcon } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AndroidScreen } from '../../types';

export const AndroidBottomNav: React.FC = () => {
  const { androidScreen, setAndroidScreen, cart, activeOrder } = useApp();

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navItems: { id: AndroidScreen; label: string; icon: React.ReactNode; badge?: number | string }[] = [
    {
      id: 'home',
      label: 'Home',
      icon: <Home className="w-5 h-5" />,
    },
    {
      id: 'restaurant-detail',
      label: 'Menu',
      icon: <Compass className="w-5 h-5" />,
    },
    {
      id: 'cart',
      label: 'Cart',
      icon: <ShoppingBag className="w-5 h-5" />,
      badge: totalCartItems > 0 ? totalCartItems : undefined,
    },
    {
      id: 'order-tracking',
      label: 'Live Track',
      icon: <Bike className="w-5 h-5" />,
      badge: activeOrder?.stage !== 'delivered' && activeOrder?.stage !== 'cancelled' ? 'Live' : undefined,
    },
    {
      id: 'flutter-export',
      label: 'Flutter Code',
      icon: <Code2 className="w-5 h-5" />,
    },
  ];

  return (
    <nav className="sticky bottom-0 z-30 bg-white/95 backdrop-blur-md border-t border-stone-200/80 px-2 py-1.5 shadow-lg">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const isActive = androidScreen === item.id;
          return (
            <button
              key={item.id}
              id={`nav-tab-${item.id}`}
              onClick={() => setAndroidScreen(item.id)}
              className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all relative ${
                isActive 
                  ? 'text-[#E23744] font-bold' 
                  : 'text-stone-400 hover:text-stone-600'
              }`}
            >
              <div className="relative">
                {item.icon}
                {item.badge !== undefined && (
                  <span className={`absolute -top-1.5 -right-2.5 text-[9px] font-black px-1.5 py-0.2 rounded-full ring-2 ring-white shadow-xs ${
                    item.badge === 'Live' ? 'bg-[#24963F] text-white animate-pulse' : 'bg-[#E23744] text-white'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </div>
              <span className={`text-[10px] mt-0.5 tracking-tight ${isActive ? 'font-bold' : 'font-medium'}`}>
                {item.label}
              </span>
              {isActive && (
                <span className="w-1.5 h-1.5 bg-[#E23744] rounded-full mt-0.5" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
