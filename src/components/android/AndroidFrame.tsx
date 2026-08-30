import React, { useState, useEffect } from 'react';
import { Wifi, BatteryMedium, Signal, Sparkles, Smartphone, Monitor, Code } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface AndroidFrameProps {
  children: React.ReactNode;
}

export const AndroidFrame: React.FC<AndroidFrameProps> = ({ children }) => {
  const { viewMode, setViewMode, androidScreen, setAndroidScreen } = useApp();
  const [currentTime, setCurrentTime] = useState('09:41');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours().toString().padStart(2, '0');
      const minutes = now.getMinutes().toString().padStart(2, '0');
      setCurrentTime(`${hours}:${minutes}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full min-h-screen bg-stone-950 flex flex-col items-center justify-start p-2 sm:p-6 select-none">
      {/* Top Floating Viewport Control Bar */}
      <div className="w-full max-w-4xl mb-4 bg-stone-900/90 backdrop-blur-md border border-stone-800 rounded-2xl p-2.5 flex flex-wrap items-center justify-between gap-3 text-xs text-stone-300 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
            <span className="font-extrabold text-stone-100 tracking-wider">ZIPTO PLATFORM</span>
          </div>
          <span className="hidden sm:inline text-stone-600">|</span>
          <span className="hidden sm:inline text-stone-400 text-[11px]">Android Customer App + Companion Website</span>
        </div>

        {/* View Mode Tabs */}
        <div className="flex items-center bg-stone-950 p-1 rounded-xl border border-stone-800 gap-1">
          <button
            id="viewmode-mobile-btn"
            onClick={() => setViewMode('mobile')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold text-xs transition ${
              viewMode === 'mobile'
                ? 'bg-[#E23744] text-white shadow-sm'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Android App</span>
          </button>

          <button
            id="viewmode-website-btn"
            onClick={() => setViewMode('website')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold text-xs transition ${
              viewMode === 'website'
                ? 'bg-[#E23744] text-white shadow-sm'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Companion Web</span>
          </button>

          <button
            id="viewmode-code-btn"
            onClick={() => {
              setViewMode('mobile');
              setAndroidScreen('flutter-export');
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold text-xs transition ${
              androidScreen === 'flutter-export' && viewMode === 'mobile'
                ? 'bg-[#E23744] text-white shadow-sm'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            <Code className="w-3.5 h-3.5" />
            <span>Flutter Code</span>
          </button>
        </div>
      </div>

      {/* Android Device Chassis */}
      <div className="relative w-full max-w-[420px] aspect-[9/19.5] max-h-[890px] rounded-[48px] bg-stone-900 p-3 shadow-2xl ring-1 ring-stone-700/80 shadow-black/90 flex flex-col transition-all duration-300">
        
        {/* Device Outer Metallic Frame Rim */}
        <div className="absolute inset-0 rounded-[48px] border-2 border-stone-700/40 pointer-events-none" />
        
        {/* Android Display Surface */}
        <div className="relative w-full h-full bg-stone-50 rounded-[38px] overflow-hidden flex flex-col border border-stone-300/30">
          
          {/* Android Top Status Bar */}
          <div className="w-full bg-white/95 backdrop-blur-md px-6 pt-3 pb-1 flex items-center justify-between text-stone-800 text-[11px] font-bold z-40 select-none border-b border-stone-100/50">
            <span className="tracking-tighter">{currentTime}</span>

            {/* Front Camera Punch Hole */}
            <div className="w-4 h-4 rounded-full bg-stone-900 ring-2 ring-stone-800/40 flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-900/50" />
            </div>

            {/* System Status Icons */}
            <div className="flex items-center gap-1.5 text-stone-700">
              <span className="text-[10px] font-extrabold text-stone-500">5G</span>
              <Signal className="w-3 h-3" />
              <Wifi className="w-3 h-3" />
              <BatteryMedium className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Main App Scrollable Viewport */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar bg-stone-50 relative flex flex-col">
            {children}
          </div>

          {/* Android Gesture Navigation Indicator */}
          <div className="w-full bg-white/95 py-1.5 flex items-center justify-center border-t border-stone-100 select-none">
            <div className="w-32 h-1 bg-stone-300 rounded-full" />
          </div>

        </div>
      </div>
    </div>
  );
};
