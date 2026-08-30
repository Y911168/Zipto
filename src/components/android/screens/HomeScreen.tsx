import React from 'react';
import { 
  Sparkles, 
  Star, 
  Timer, 
  MapPin, 
  Percent, 
  SlidersHorizontal, 
  Flame, 
  Clock, 
  ShieldCheck, 
  ChevronRight,
  Leaf
} from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import { MOCK_CATEGORIES, MOCK_RESTAURANTS } from '../../../data/mockData';
import { Restaurant } from '../../../types';

export const HomeScreen: React.FC = () => {
  const { 
    searchQuery, 
    selectedCategory, 
    setSelectedCategory, 
    isPureVegOnly, 
    setIsPureVegOnly, 
    sortBy, 
    setSortBy,
    setSelectedRestaurant,
    setAndroidScreen,
    addToCart,
    showToast
  } = useApp();

  // Filter restaurants based on category, search, and pure veg
  const filteredRestaurants = MOCK_RESTAURANTS.filter((rest) => {
    // Pure veg filter
    if (isPureVegOnly && !rest.pureVeg) {
      return false;
    }

    // Category filter
    if (selectedCategory !== 'All') {
      const matchCat = rest.cuisine.some((c) => c.toLowerCase().includes(selectedCategory.toLowerCase())) ||
        rest.menu.some((item) => item.category.toLowerCase().includes(selectedCategory.toLowerCase()) || 
        item.name.toLowerCase().includes(selectedCategory.toLowerCase()));
      if (!matchCat) return false;
    }

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = rest.name.toLowerCase().includes(q);
      const matchCuisine = rest.cuisine.some((c) => c.toLowerCase().includes(q));
      const matchMenu = rest.menu.some((m) => m.name.toLowerCase().includes(q) || m.description.toLowerCase().includes(q));
      if (!matchName && !matchCuisine && !matchMenu) return false;
    }

    return true;
  }).sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'deliveryTime') return a.deliveryTimeMinutes - b.deliveryTimeMinutes;
    if (sortBy === 'costForTwo') return a.costForTwo - b.costForTwo;
    return 0;
  });

  const handleOpenRestaurant = (restaurant: Restaurant) => {
    setSelectedRestaurant(restaurant);
    setAndroidScreen('restaurant-detail');
  };

  return (
    <div className="pb-16 text-stone-900">
      {/* Promo Offer Banner Carousel */}
      <div className="px-4 pt-3">
        <div className="flex gap-3 overflow-x-auto no-scrollbar snap-x py-1">
          
          {/* Banner 1 - Zomato Red Pro Offer */}
          <div className="min-w-[290px] snap-center bg-gradient-to-r from-[#E23744] via-[#EB4D55] to-[#CB202D] rounded-2xl p-4 text-white shadow-md shadow-[#E23744]/25 relative overflow-hidden flex flex-col justify-between">
            <div className="absolute -right-6 -bottom-6 w-28 h-28 bg-white/10 rounded-full blur-xs pointer-events-none" />
            <div>
              <div className="inline-flex items-center gap-1 bg-white/20 backdrop-blur-xs px-2.5 py-0.5 rounded-full text-[10px] font-extrabold tracking-wider uppercase mb-1.5">
                <Sparkles className="w-3 h-3 text-amber-200" /> ZOMATO SPECIALS
              </div>
              <h3 className="font-display font-black text-xl leading-tight">
                50% OFF up to ₹100
              </h3>
              <p className="text-white/90 text-xs mt-0.5 font-medium">
                Use code <span className="font-extrabold bg-white text-[#E23744] px-1.5 py-0.5 rounded text-[11px] shadow-xs">ZIPTO50</span>
              </p>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-[11px] text-white/90 font-medium">Free delivery above ₹199</span>
              <button 
                onClick={() => showToast('Coupon ZIPTO50 copied & applied!')}
                className="text-[11px] font-bold bg-[#0F0F0F] hover:bg-black text-white px-3 py-1.5 rounded-xl shadow-xs transition"
              >
                Claim Now
              </button>
            </div>
          </div>

          {/* Banner 2 - Zipto Express Superfast */}
          <div className="min-w-[290px] snap-center bg-gradient-to-r from-stone-900 via-[#1C1C1C] to-stone-900 rounded-2xl p-4 text-white shadow-md shadow-black/30 relative overflow-hidden flex flex-col justify-between border border-stone-800">
            <div className="absolute -right-6 -bottom-6 w-28 h-28 bg-[#E23744]/15 rounded-full blur-sm pointer-events-none" />
            <div>
              <div className="inline-flex items-center gap-1 bg-[#E23744]/20 border border-[#E23744]/30 px-2 py-0.5 rounded-full text-[10px] font-bold text-red-300 tracking-wider uppercase mb-1.5">
                <Timer className="w-3 h-3 text-[#E23744]" /> ZIPTO EXPRESS
              </div>
              <h3 className="font-display font-black text-xl leading-tight text-white">
                ⚡ 15-25 Mins Delivery
              </h3>
              <p className="text-stone-300 text-xs mt-0.5 font-medium">
                Piping hot from neighborhood kitchens
              </p>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-[11px] text-stone-400 font-medium">Live GPS Rider tracking</span>
              <span className="text-[10px] bg-[#24963F] text-white px-2 py-0.5 rounded-md font-bold shadow-xs">100% Guaranteed</span>
            </div>
          </div>

        </div>
      </div>

      {/* Food Categories Horizontal Scroll */}
      <div className="mt-4 px-4">
        <div className="flex items-center justify-between mb-2.5">
          <h2 className="font-display font-extrabold text-base text-stone-900 tracking-tight">
            Eat what makes you happy
          </h2>
          <span 
            onClick={() => setSelectedCategory('All')}
            className="text-[11px] text-[#E23744] font-bold hover:underline cursor-pointer"
          >
            See All
          </span>
        </div>

        <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-1">
          {/* "All" Category Pill */}
          <button
            id="cat-all-btn"
            onClick={() => setSelectedCategory('All')}
            className="flex flex-col items-center gap-1.5 shrink-0 transition group"
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition shadow-xs ${
              selectedCategory === 'All'
                ? 'bg-[#E23744] text-white ring-2 ring-[#E23744] ring-offset-2 ring-offset-stone-50'
                : 'bg-white text-stone-700 hover:bg-red-50/50 border border-stone-200/80'
            }`}>
              <span className="font-display font-black text-xs">ALL</span>
            </div>
            <span className={`text-[11px] ${selectedCategory === 'All' ? 'font-bold text-[#E23744]' : 'font-medium text-stone-600'}`}>
              All Foods
            </span>
          </button>

          {MOCK_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.name;
            return (
              <button
                key={cat.id}
                id={`cat-btn-${cat.id}`}
                onClick={() => setSelectedCategory(isSelected ? 'All' : cat.name)}
                className="flex flex-col items-center gap-1.5 shrink-0 transition group"
              >
                <div className={`w-14 h-14 rounded-2xl overflow-hidden relative transition shadow-xs ${
                  isSelected 
                    ? 'ring-2 ring-[#E23744] ring-offset-2 ring-offset-stone-50' 
                    : 'border border-stone-200/70'
                }`}>
                  <img 
                    src={cat.image} 
                    alt={cat.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/10" />
                </div>
                <span className={`text-[11px] max-w-[64px] truncate ${isSelected ? 'font-bold text-[#E23744]' : 'font-medium text-stone-600'}`}>
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Filter Badges Bar */}
      <div className="mt-4 px-4">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {/* Pure Veg Toggle */}
          <button
            id="filter-pure-veg-btn"
            onClick={() => setIsPureVegOnly(!isPureVegOnly)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold shrink-0 transition border ${
              isPureVegOnly
                ? 'bg-emerald-50 text-emerald-700 border-emerald-500 shadow-xs'
                : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
            }`}
          >
            <div className="w-3.5 h-3.5 border border-emerald-600 flex items-center justify-center p-0.5 rounded-xs">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
            </div>
            <span>Pure Veg</span>
          </button>

          {/* Rating 4.0+ Filter */}
          <button
            id="filter-rating-btn"
            onClick={() => setSortBy(sortBy === 'rating' ? 'deliveryTime' : 'rating')}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold shrink-0 transition border ${
              sortBy === 'rating'
                ? 'bg-red-50 text-[#E23744] border-[#E23744] shadow-xs'
                : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
            }`}
          >
            <Star className="w-3 h-3 text-[#24963F] fill-[#24963F]" />
            <span>Ratings 4.0+</span>
          </button>

          {/* Fast Delivery Filter */}
          <button
            id="filter-speed-btn"
            onClick={() => setSortBy(sortBy === 'deliveryTime' ? 'rating' : 'deliveryTime')}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold shrink-0 transition border ${
              sortBy === 'deliveryTime'
                ? 'bg-red-50 text-[#E23744] border-[#E23744] shadow-xs'
                : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
            }`}
          >
            <Timer className="w-3 h-3 text-[#E23744]" />
            <span>Fast Delivery (&lt;25m)</span>
          </button>

          {/* Pocket Friendly */}
          <button
            id="filter-price-btn"
            onClick={() => setSortBy(sortBy === 'costForTwo' ? 'rating' : 'costForTwo')}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold shrink-0 transition border ${
              sortBy === 'costForTwo'
                ? 'bg-red-50 text-[#E23744] border-[#E23744] shadow-xs'
                : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
            }`}
          >
            <span>Pocket Friendly</span>
          </button>
        </div>
      </div>

      {/* Featured Restaurant Listings */}
      <div className="mt-5 px-4">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="font-display font-extrabold text-lg text-stone-900 tracking-tight">
              Top Restaurants Near You
            </h2>
            <p className="text-[11px] text-stone-500 font-medium">
              {filteredRestaurants.length} verified dining & delivery spots
            </p>
          </div>
        </div>

        {filteredRestaurants.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center border border-stone-200 shadow-xs my-4">
            <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center mx-auto text-stone-400 mb-2">
              🍽️
            </div>
            <h4 className="font-bold text-sm text-stone-800">No restaurants found</h4>
            <p className="text-xs text-stone-500 mt-1">Try resetting filters or searching for another dish</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setIsPureVegOnly(false);
              }}
              className="mt-3 px-4 py-2 bg-[#E23744] text-white rounded-xl text-xs font-bold shadow-xs hover:bg-[#CB202D] transition"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredRestaurants.map((restaurant) => (
              <div
                key={restaurant.id}
                id={`restaurant-card-${restaurant.id}`}
                onClick={() => handleOpenRestaurant(restaurant)}
                className="group bg-white rounded-2xl overflow-hidden border border-stone-200/90 shadow-sm hover:shadow-md hover:border-[#E23744]/40 transition duration-200 cursor-pointer"
              >
                {/* Restaurant Image with Zomato Badges */}
                <div className="relative h-44 w-full overflow-hidden bg-stone-100">
                  <img
                    src={restaurant.image}
                    alt={restaurant.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />

                  {/* Top Badges */}
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    {restaurant.pureVeg && (
                      <span className="bg-[#24963F] text-white text-[10px] font-extrabold px-2 py-0.5 rounded-md flex items-center gap-1 shadow-sm">
                        <Leaf className="w-2.5 h-2.5" /> PURE VEG
                      </span>
                    )}
                    {restaurant.featured && (
                      <span className="bg-[#0F0F0F]/90 backdrop-blur-xs text-[#E23744] border border-[#E23744]/30 text-[10px] font-extrabold px-2 py-0.5 rounded-md shadow-sm">
                        PRO RECOM
                      </span>
                    )}
                  </div>

                  {/* Zomato Classic Green Star Rating Badge */}
                  <div className="absolute top-2.5 right-2.5 bg-[#24963F] text-white font-extrabold text-xs px-2 py-0.5 rounded-lg flex items-center gap-1 shadow-md">
                    <span>{restaurant.rating}</span>
                    <Star className="w-3 h-3 text-white fill-white" />
                  </div>

                  {/* Bottom Offer Strip Overlay */}
                  {restaurant.offer && (
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-white">
                      <div className="flex items-center gap-1 text-xs font-black text-amber-300 tracking-tight">
                        <Percent className="w-3.5 h-3.5 text-amber-300" />
                        <span>{restaurant.offer}</span>
                      </div>
                      <span className="text-[10px] font-bold bg-white/20 backdrop-blur-xs px-2 py-0.5 rounded-md">
                        {restaurant.distance}
                      </span>
                    </div>
                  )}
                </div>

                {/* Restaurant Content Body */}
                <div className="p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display font-extrabold text-base text-stone-900 group-hover:text-[#E23744] transition leading-snug">
                        {restaurant.name}
                      </h3>
                      <p className="text-xs text-stone-500 mt-0.5 truncate font-medium max-w-[280px]">
                        {restaurant.cuisine.join(' • ')}
                      </p>
                    </div>
                  </div>

                  <div className="mt-2.5 pt-2.5 border-t border-stone-100 flex items-center justify-between text-xs text-stone-600">
                    <div className="flex items-center gap-1 font-semibold text-stone-800">
                      <Timer className="w-3.5 h-3.5 text-[#E23744]" />
                      <span>{restaurant.deliveryTime}</span>
                    </div>
                    <span className="text-stone-300">•</span>
                    <span className="text-stone-600 font-medium truncate max-w-[120px]">{restaurant.area}</span>
                    <span className="text-stone-300">•</span>
                    <span className="font-bold text-stone-900">₹{restaurant.costForTwo} for two</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Local Delivery Guarantee Note */}
      <div className="mt-6 mx-4 p-3.5 bg-red-50/70 rounded-2xl border border-red-200/80 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#E23744] flex items-center justify-center text-white shrink-0 shadow-sm">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-bold text-xs text-[#0F0F0F]">100% Zipto Food Hygiene & Freshness Promise</h4>
          <p className="text-[11px] text-stone-600 mt-0.5">Contactless delivery, tamper-proof packaging & real-time temperature monitoring.</p>
        </div>
      </div>
    </div>
  );
};
