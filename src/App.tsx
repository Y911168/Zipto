import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { AndroidFrame } from './components/android/AndroidFrame';
import { AndroidHeader } from './components/android/AndroidHeader';
import { AndroidBottomNav } from './components/android/AndroidBottomNav';
import { HomeScreen } from './components/android/screens/HomeScreen';
import { RestaurantDetailScreen } from './components/android/screens/RestaurantDetailScreen';
import { CartScreen } from './components/android/screens/CartScreen';
import { OrderTrackingScreen } from './components/android/screens/OrderTrackingScreen';
import { ProfileScreen } from './components/android/screens/ProfileScreen';
import { FlutterExportScreen } from './components/android/screens/FlutterExportScreen';
import { FoodCustomizationModal } from './components/android/modals/FoodCustomizationModal';
import { LocationModal } from './components/android/modals/LocationModal';
import { RatingModal } from './components/android/modals/RatingModal';
import { AuthModal } from './components/android/modals/AuthModal';
import { CompanionWebsite } from './components/website/CompanionWebsite';
import { RestaurantPartnerPortal } from './components/partner/RestaurantPartnerPortal';
import { DeliveryPartnerPortal } from './components/delivery/DeliveryPartnerPortal';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { PortalSwitcher } from './components/navigation/PortalSwitcher';
import { CheckCircle2 } from 'lucide-react';

const AppContent: React.FC = () => {
  const { viewMode, androidScreen, toastMessage } = useApp();
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 relative pb-16">
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-stone-900 text-white px-4 py-2.5 rounded-2xl shadow-2xl border border-stone-700 flex items-center gap-2 text-xs font-bold animate-in fade-in slide-in-from-top-4 duration-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Mode Routing */}
      {viewMode === 'website' && <CompanionWebsite />}
      {viewMode === 'restaurant-portal' && <RestaurantPartnerPortal />}
      {viewMode === 'delivery-portal' && <DeliveryPartnerPortal />}
      {viewMode === 'admin-portal' && <AdminDashboard />}
      {viewMode === 'mobile' && (
        <AndroidFrame>
          {/* Top Location and Search Header */}
          {androidScreen !== 'flutter-export' && androidScreen !== 'restaurant-detail' && (
            <AndroidHeader 
              onOpenLocationModal={() => setIsLocationModalOpen(true)} 
              showSearch={androidScreen === 'home'}
            />
          )}

          {/* Screen Switcher */}
          <main className="flex-1">
            {androidScreen === 'home' && <HomeScreen />}
            {androidScreen === 'restaurant-detail' && <RestaurantDetailScreen />}
            {androidScreen === 'cart' && <CartScreen onOpenLocationModal={() => setIsLocationModalOpen(true)} />}
            {androidScreen === 'order-tracking' && <OrderTrackingScreen />}
            {androidScreen === 'profile' && <ProfileScreen />}
            {androidScreen === 'flutter-export' && <FlutterExportScreen />}
          </main>

          {/* Bottom Navigation Bar */}
          <AndroidBottomNav />
        </AndroidFrame>
      )}

      {/* Global Modals & Sheets */}
      <FoodCustomizationModal />
      <LocationModal 
        isOpen={isLocationModalOpen} 
        onClose={() => setIsLocationModalOpen(false)} 
      />
      <RatingModal />
      <AuthModal />

      {/* Persistent Cross-Portal Navigation Dock */}
      <PortalSwitcher />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

