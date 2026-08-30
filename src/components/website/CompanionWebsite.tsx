import React, { useState } from 'react';
import { 
  MapPin, 
  Search, 
  ShoppingBag, 
  User as UserIcon, 
  Smartphone, 
  Star, 
  Timer, 
  Percent, 
  ShieldCheck, 
  CheckCircle2, 
  Download, 
  QrCode, 
  ArrowRight, 
  ChevronRight, 
  Sparkles,
  Leaf,
  Store,
  Bike,
  Heart
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { MOCK_CATEGORIES, MOCK_RESTAURANTS } from '../../data/mockData';
import { Restaurant } from '../../types';

export const CompanionWebsite: React.FC = () => {
  const { 
    setViewMode, 
    setAndroidScreen, 
    setSelectedRestaurant, 
    cart, 
    setIsAuthModalOpen, 
    user,
    selectedAddress,
    showToast 
  } = useApp();

  const [webSearch, setWebSearch] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState('All');
  const [webVegOnly, setWebVegOnly] = useState(false);

  const totalCartQty = cart.reduce((sum, item) => sum + item.quantity, 0);

  const filteredRestaurants = MOCK_RESTAURANTS.filter((rest) => {
    if (webVegOnly && !rest.pureVeg) return false;
    if (selectedCuisine !== 'All') {
      const match = rest.cuisine.some((c) => c.toLowerCase().includes(selectedCuisine.toLowerCase()));
      if (!match) return false;
    }
    if (webSearch.trim()) {
      const q = webSearch.toLowerCase();
      const matchName = rest.name.toLowerCase().includes(q);
      const matchCuisine = rest.cuisine.some((c) => c.toLowerCase().includes(q));
      if (!matchName && !matchCuisine) return false;
    }
    return true;
  });

  const handleOpenRestaurantOnMobile = (restaurant: Restaurant) => {
    setSelectedRestaurant(restaurant);
    setAndroidScreen('restaurant-detail');
    setViewMode('mobile');
    showToast(`Viewing ${restaurant.name} menu in Android App Mode`);
  };

  return (
    <div className="w-full min-h-screen bg-[#0F0F0F] text-stone-100 flex flex-col font-sans">
      {/* Top Notification Announcement Bar */}
      <div className="bg-[#E23744] text-white font-extrabold text-xs py-2 px-4 text-center flex items-center justify-center gap-2 shadow-sm">
        <Sparkles className="w-3.5 h-3.5" />
        <span>⚡ ZIPTO EXPRESS LIVE: 15-25 min doorstep food delivery across top Bangalore & Jaipur neighborhoods!</span>
        <button 
          onClick={() => setViewMode('mobile')} 
          className="underline hover:opacity-85 text-white font-black ml-2"
        >
          Open Android Simulator →
        </button>
      </div>

      {/* Main Website Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#1C1C1C]/95 backdrop-blur-md border-b border-stone-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#E23744] flex items-center justify-center font-black text-white text-xl shadow-lg shadow-[#E23744]/20">
              Z
            </div>
            <div>
              <span className="font-display font-black text-2xl tracking-tight text-white">
                ZIPTO<span className="text-[#E23744]">.</span>
              </span>
              <span className="hidden sm:inline-block text-[10px] text-[#E23744] font-bold bg-[#E23744]/10 px-2 py-0.5 rounded-full ml-2 border border-[#E23744]/20">
                Local Food Delivery
              </span>
            </div>
          </div>

          {/* Location Pinned dropdown */}
          <div className="hidden md:flex items-center gap-2 bg-[#0F0F0F] border border-stone-700 px-3.5 py-2 rounded-xl text-xs text-stone-300">
            <MapPin className="w-4 h-4 text-[#E23744]" />
            <span className="font-bold text-white">{selectedAddress.label || 'Indiranagar, Bengaluru'}</span>
            <span className="text-stone-500 text-[11px] truncate max-w-[140px]">{selectedAddress.fullAddress}</span>
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-3">
            {/* View Mode Toggle Button */}
            <button
              onClick={() => setViewMode('mobile')}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-xl text-xs font-bold transition border border-stone-700"
            >
              <Smartphone className="w-3.5 h-3.5 text-[#E23744]" />
              <span className="hidden sm:inline">Switch to</span> <span>Android App View</span>
            </button>

            {/* Cart Button */}
            <button
              onClick={() => {
                setViewMode('mobile');
                setAndroidScreen('cart');
              }}
              className="relative p-2.5 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-xl transition border border-stone-700"
            >
              <ShoppingBag className="w-4 h-4 text-[#E23744]" />
              {totalCartQty > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#E23744] text-white font-black text-[10px] w-5 h-5 rounded-full flex items-center justify-center ring-2 ring-[#1C1C1C]">
                  {totalCartQty}
                </span>
              )}
            </button>

            {/* Customer Login Button */}
            <button
              onClick={() => setIsAuthModalOpen(true)}
              className="px-4 py-2 bg-[#E23744] hover:bg-[#c82b37] text-white font-extrabold text-xs rounded-xl shadow-md transition flex items-center gap-1.5"
            >
              <UserIcon className="w-3.5 h-3.5" />
              <span>{user.name ? user.name.split(' ')[0] : 'Sign In'}</span>
            </button>
          </div>

        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 px-6 max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E23744]/10 border border-[#E23744]/30 rounded-full text-[#E23744] text-xs font-bold">
            <Timer className="w-3.5 h-3.5" />
            <span>Guaranteed 15-25 Minute Hyperlocal Delivery</span>
          </div>

          <h1 className="font-display font-black text-4xl sm:text-6xl text-white leading-tight">
            Order from the finest <span className="text-[#E23744]">Local Food Spots</span> around you.
          </h1>

          <p className="text-stone-400 text-base sm:text-lg max-w-xl leading-relaxed">
            From slow-cooked royal dum biryanis to artisan wood-fired pizzas, gourmet smash burgers, and regional thalis. Track your food in real-time right to your doorstep.
          </p>

          {/* Search bar & Locate input */}
          <div className="bg-[#1C1C1C] border border-stone-800 p-2 rounded-2xl shadow-2xl flex flex-col sm:flex-row gap-2 max-w-2xl">
            <div className="flex-1 flex items-center gap-2.5 px-3 bg-[#0F0F0F] rounded-xl border border-stone-800">
              <Search className="w-4 h-4 text-[#E23744] shrink-0" />
              <input
                type="text"
                value={webSearch}
                onChange={(e) => setWebSearch(e.target.value)}
                placeholder="Search restaurants, biryani, pizza, thali..."
                className="w-full bg-transparent py-3 text-xs sm:text-sm text-stone-100 placeholder:text-stone-500 outline-none font-medium"
              />
            </div>

            <button
              onClick={() => {
                const el = document.getElementById('web-restaurant-section');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-6 py-3 bg-[#E23744] hover:bg-[#c82b37] text-white font-black text-xs sm:text-sm rounded-xl shadow-lg transition flex items-center justify-center gap-2"
            >
              <span>Explore Menu</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Stats */}
          <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-stone-400">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#24963F]/20 text-[#24963F] flex items-center justify-center font-bold">
                ✓
              </div>
              <span className="font-semibold text-stone-300">Live GPS Order Tracking</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#24963F]/20 text-[#24963F] flex items-center justify-center font-bold">
                ★
              </div>
              <span className="font-semibold text-stone-300">4.8+ Average Food Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#E23744]/20 text-[#E23744] flex items-center justify-center font-bold">
                ⚡
              </div>
              <span className="font-semibold text-stone-300">Contactless Eco Delivery</span>
            </div>
          </div>
        </div>

        {/* Hero Image Showcase with Floating Card */}
        <div className="lg:col-span-5 relative">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-stone-800 group">
            <img
              src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80"
              alt="Delicious Dum Biryani"
              className="w-full h-[420px] object-cover group-hover:scale-105 transition duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

            {/* Floating Live Tracking Card on Hero */}
            <div className="absolute bottom-4 left-4 right-4 bg-[#1C1C1C]/90 backdrop-blur-md p-4 rounded-2xl border border-stone-700 shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E23744] text-white flex items-center justify-center font-black">
                    <Bike className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-xs text-white">Rider on the Way</h4>
                    <p className="text-[10px] text-[#E23744] font-bold">Arriving in 14 mins • Royal Dum Biryani</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setViewMode('mobile');
                    setAndroidScreen('order-tracking');
                  }}
                  className="px-3 py-1.5 bg-white text-stone-950 font-black text-[11px] rounded-lg hover:bg-stone-200 transition"
                >
                  Live View
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Food Categories Strip */}
      <section className="bg-[#1C1C1C]/60 border-y border-stone-800 py-10 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-display font-black text-xl text-white">
                Explore by Food Categories
              </h2>
              <p className="text-xs text-stone-400">Handcrafted options cooked fresh on order</p>
            </div>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-9 gap-3">
            {MOCK_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                onClick={() => {
                  setSelectedCuisine(cat.name);
                  const el = document.getElementById('web-restaurant-section');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-[#1C1C1C] hover:bg-stone-800 border border-stone-800 hover:border-[#E23744]/50 p-2.5 rounded-2xl flex flex-col items-center gap-2 cursor-pointer transition group shadow-xs"
              >
                <div className="w-14 h-14 rounded-xl overflow-hidden relative">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="text-xs font-bold text-stone-200 group-hover:text-[#E23744] text-center truncate max-w-full">
                  {cat.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Restaurant Grid */}
      <section id="web-restaurant-section" className="py-16 px-6 max-w-7xl mx-auto w-full flex-1">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E23744] mb-1">
              <Store className="w-4 h-4" />
              <span>Top Rated Neighborhood Kitchens</span>
            </div>
            <h2 className="font-display font-black text-3xl text-white">
              Restaurants Delivering to You
            </h2>
          </div>

          {/* Quick Filter Buttons */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            <button
              onClick={() => setSelectedCuisine('All')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition border ${
                selectedCuisine === 'All'
                  ? 'bg-[#E23744] text-white border-[#E23744]'
                  : 'bg-[#1C1C1C] text-stone-400 border-stone-800 hover:bg-stone-800'
              }`}
            >
              All Cuisines
            </button>

            <button
              onClick={() => setWebVegOnly(!webVegOnly)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition border ${
                webVegOnly
                  ? 'bg-[#24963F] text-white border-[#24963F]'
                  : 'bg-[#1C1C1C] text-stone-400 border-stone-800 hover:bg-stone-800'
              }`}
            >
              <Leaf className="w-3.5 h-3.5" />
              <span>Pure Veg</span>
            </button>
          </div>
        </div>

        {/* Restaurant Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRestaurants.map((restaurant) => (
            <div
              key={restaurant.id}
              onClick={() => handleOpenRestaurantOnMobile(restaurant)}
              className="bg-[#1C1C1C] rounded-3xl overflow-hidden border border-stone-800 hover:border-[#E23744]/50 shadow-xl hover:shadow-[#E23744]/5 transition duration-300 cursor-pointer flex flex-col group"
            >
              {/* Cover Image */}
              <div className="relative h-48 w-full overflow-hidden bg-[#0F0F0F]">
                <img
                  src={restaurant.image}
                  alt={restaurant.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C] via-transparent to-transparent pointer-events-none" />

                {/* Rating Badge */}
                <div className="absolute top-3 right-3 bg-[#24963F] px-2.5 py-1 rounded-xl text-xs font-extrabold text-white flex items-center gap-1 shadow-md">
                  <span>{restaurant.rating}</span>
                  <Star className="w-3 h-3 text-white fill-white" />
                </div>

                {/* Offer Pill */}
                {restaurant.offer && (
                  <div className="absolute bottom-3 left-3 bg-[#E23744] text-white font-black text-xs px-2.5 py-1 rounded-lg shadow-md flex items-center gap-1">
                    <Percent className="w-3.5 h-3.5" />
                    <span>{restaurant.offer}</span>
                  </div>
                )}
              </div>

              {/* Info Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="font-display font-black text-lg text-white group-hover:text-[#E23744] transition leading-snug">
                    {restaurant.name}
                  </h3>
                  <p className="text-xs text-stone-400 mt-1 truncate">
                    {restaurant.cuisine.join(' • ')}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-800 flex items-center justify-between text-xs text-stone-300">
                  <div className="flex items-center gap-1 font-bold text-[#E23744]">
                    <Timer className="w-3.5 h-3.5" />
                    <span>{restaurant.deliveryTime}</span>
                  </div>
                  <span>•</span>
                  <span className="text-stone-400">{restaurant.area}</span>
                  <span>•</span>
                  <span className="font-bold">₹{restaurant.costForTwo} for two</span>
                </div>

                <button
                  className="w-full py-2.5 bg-stone-800 group-hover:bg-[#E23744] group-hover:text-white text-white font-extrabold text-xs rounded-xl transition flex items-center justify-center gap-1"
                >
                  <span>Order Now & Customize</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* App Download Banner */}
      <section className="bg-gradient-to-r from-[#E23744] via-[#c82b37] to-[#E23744] py-14 px-6 text-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <span className="text-xs font-black uppercase tracking-wider bg-[#0F0F0F] text-white px-3 py-1 rounded-full">
              📱 Zipto Android App
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-white leading-tight">
              Get the Fastest Food Experience on your Mobile Phone.
            </h2>
            <p className="text-stone-100 font-medium text-sm max-w-md">
              Download the APK or test on our interactive live Android frame. Enjoy 50% discount on your first order with live real-time map tracking.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => setViewMode('mobile')}
                className="px-6 py-3.5 bg-[#0F0F0F] hover:bg-black text-white font-extrabold text-xs sm:text-sm rounded-xl shadow-xl transition flex items-center gap-2"
              >
                <Smartphone className="w-4 h-4 text-[#E23744]" />
                <span>Launch Android App Simulator</span>
              </button>
              <button
                onClick={() => {
                  setViewMode('mobile');
                  setAndroidScreen('flutter-export');
                }}
                className="px-6 py-3.5 bg-white hover:bg-stone-100 text-stone-950 font-extrabold text-xs sm:text-sm rounded-xl shadow-md transition flex items-center gap-2"
              >
                <Download className="w-4 h-4 text-[#E23744]" />
                <span>Get Flutter Codebase</span>
              </button>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="bg-[#1C1C1C] p-6 rounded-3xl shadow-2xl border-2 border-stone-800 text-white flex items-center gap-5">
              <div className="w-24 h-24 bg-white p-2 rounded-2xl flex items-center justify-center">
                <QrCode className="w-20 h-20 text-stone-950" />
              </div>
              <div className="space-y-1">
                <h4 className="font-extrabold text-sm text-white">Scan to Open App</h4>
                <p className="text-xs text-stone-400">Available for Android 8.0+</p>
                <p className="text-[11px] text-[#E23744] font-bold">APK v2.4.0 (14 MB)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Website Footer */}
      <footer className="bg-[#0F0F0F] border-t border-stone-800 py-12 px-6 text-xs text-stone-500">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-lg bg-[#E23744] flex items-center justify-center font-bold text-white text-xs">Z</div>
              <span className="font-display font-black text-lg text-white">ZIPTO</span>
            </div>
            <p className="text-[11px] text-stone-400 leading-relaxed">
              Hyperlocal food delivery platform empowering neighborhood restaurants and local customers with lightning fast delivery.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-3">Popular Cuisines</h4>
            <ul className="space-y-1.5 text-stone-400">
              <li>Hyderabadi Dum Biryani</li>
              <li>Wood-fired Artisan Pizza</li>
              <li>American Smash Burgers</li>
              <li>Rajasthani Deluxe Thali</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-3">Delivery Zones</h4>
            <ul className="space-y-1.5 text-stone-400">
              <li>Indiranagar, Bengaluru</li>
              <li>Koramangala, Bengaluru</li>
              <li>HSR Layout, Bengaluru</li>
              <li>C-Scheme & Civil Lines, Jaipur</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-3">Developers & Partners</h4>
            <ul className="space-y-1.5 text-stone-400">
              <li><button onClick={() => { setViewMode('mobile'); setAndroidScreen('flutter-export'); }} className="hover:text-[#E23744]">Flutter Architecture Code</button></li>
              <li><a href="#" className="hover:text-[#E23744]">Partner With Zipto</a></li>
              <li><a href="#" className="hover:text-[#E23744]">Delivery Partner Rider App</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 mt-8 border-t border-stone-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px]">
          <p>© 2026 ZIPTO Technologies Inc. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer">Terms of Service</span>
            <span className="hover:text-white cursor-pointer">Food Safety Guidelines</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
