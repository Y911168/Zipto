import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Star, 
  Timer, 
  MapPin, 
  Search, 
  Share2, 
  Heart, 
  Percent, 
  Plus, 
  Minus, 
  Flame, 
  ShoppingBag,
  Sparkles,
  Info
} from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import { MenuItem } from '../../../types';

export const RestaurantDetailScreen: React.FC = () => {
  const { 
    selectedRestaurant, 
    setAndroidScreen, 
    cart, 
    addToCart, 
    updateQuantity, 
    setCustomizingItem,
    showToast
  } = useApp();

  const [menuSearch, setMenuSearch] = useState('');
  const [vegFilterOnly, setVegFilterOnly] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  if (!selectedRestaurant) {
    return (
      <div className="p-8 text-center">
        <p className="text-sm text-stone-500">No restaurant selected</p>
        <button 
          onClick={() => setAndroidScreen('home')}
          className="mt-4 px-4 py-2 bg-amber-500 text-white rounded-xl font-bold text-xs"
        >
          Back to Home
        </button>
      </div>
    );
  }

  // Filter items in restaurant menu
  const menuItems = selectedRestaurant.menu.filter((item) => {
    if (vegFilterOnly && item.type !== 'veg') return false;
    if (menuSearch.trim()) {
      const q = menuSearch.toLowerCase();
      const matchName = item.name.toLowerCase().includes(q);
      const matchDesc = item.description.toLowerCase().includes(q);
      const matchCat = item.category.toLowerCase().includes(q);
      if (!matchName && !matchDesc && !matchCat) return false;
    }
    return true;
  });

  // Group items by category
  const categories = Array.from(new Set(menuItems.map((item) => item.category)));

  // Cart summary for this restaurant
  const itemsFromThisRest = cart.filter((item) => item.restaurantId === selectedRestaurant.id);
  const totalCartQty = itemsFromThisRest.reduce((sum, item) => sum + item.quantity, 0);
  const totalCartPrice = itemsFromThisRest.reduce((sum, item) => sum + item.itemTotal * item.quantity, 0);

  const handleAddItem = (item: MenuItem) => {
    if (item.customizationGroups && item.customizationGroups.length > 0) {
      setCustomizingItem(item);
    } else {
      addToCart(item);
    }
  };

  const getItemQuantityInCart = (itemId: string) => {
    const found = cart.filter((ci) => ci.menuItem.id === itemId);
    return found.reduce((sum, ci) => sum + ci.quantity, 0);
  };

  return (
    <div className="min-h-full pb-24 text-stone-900 bg-stone-50">
      {/* Top Hero Image & Navigation Controls */}
      <div className="relative h-48 w-full bg-stone-900 overflow-hidden">
        <img
          src={selectedRestaurant.image}
          alt={selectedRestaurant.name}
          className="w-full h-full object-cover opacity-85"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-black/40 to-black/60" />

        {/* Top Control Bar */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
          <button
            id="back-to-home-btn"
            onClick={() => setAndroidScreen('home')}
            className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-md text-stone-800 flex items-center justify-center shadow-md hover:bg-white transition"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setIsFavorite(!isFavorite);
                showToast(isFavorite ? 'Removed from favorites' : 'Saved to favorites');
              }}
              className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-md text-stone-800 flex items-center justify-center shadow-md hover:bg-white transition"
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'text-red-500 fill-red-500' : 'text-stone-700'}`} />
            </button>
            <button
              onClick={() => showToast('Restaurant link copied!')}
              className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-md text-stone-800 flex items-center justify-center shadow-md hover:bg-white transition"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Restaurant Title on Cover */}
        <div className="absolute bottom-3 left-4 right-4 text-white">
          <span className="text-[10px] font-extrabold uppercase tracking-wider bg-amber-500 px-2 py-0.5 rounded text-stone-950">
            {selectedRestaurant.area}
          </span>
          <h1 className="font-display font-black text-xl leading-tight mt-1">
            {selectedRestaurant.name}
          </h1>
          <p className="text-xs text-white/80 font-medium truncate mt-0.5">
            {selectedRestaurant.cuisine.join(' • ')}
          </p>
        </div>
      </div>

      {/* Restaurant Overview Card */}
      <div className="mx-4 -mt-3 relative z-10 bg-white rounded-2xl p-4 shadow-sm border border-stone-200/80">
        <div className="flex items-center justify-between pb-3 border-b border-stone-100">
          <div className="flex items-center gap-1.5">
            <div className="bg-[#24963F] text-white font-extrabold text-xs px-2 py-0.5 rounded-lg flex items-center gap-1 shadow-xs">
              <span>{selectedRestaurant.rating}</span>
              <Star className="w-3 h-3 fill-white" />
            </div>
            <span className="text-[11px] text-stone-500 font-semibold">
              ({selectedRestaurant.ratingCount}+ reviews)
            </span>
          </div>

          <div className="flex items-center gap-1 font-bold text-xs text-stone-800">
            <Timer className="w-3.5 h-3.5 text-[#E23744]" />
            <span>{selectedRestaurant.deliveryTime}</span>
          </div>

          <div className="text-xs font-bold text-stone-900">
            ₹{selectedRestaurant.costForTwo} for two
          </div>
        </div>

        {/* Offer Tag */}
        {selectedRestaurant.offer && (
          <div className="mt-2.5 flex items-center gap-1.5 text-xs text-[#E23744] font-bold bg-red-50/70 p-2 rounded-xl border border-red-200/70">
            <Percent className="w-4 h-4 text-[#E23744] shrink-0" />
            <span>{selectedRestaurant.offer}</span>
          </div>
        )}
      </div>

      {/* Search in Menu & Veg Filter */}
      <div className="px-4 mt-4 flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-3 pointer-events-none" />
          <input
            type="text"
            value={menuSearch}
            onChange={(e) => setMenuSearch(e.target.value)}
            placeholder="Search in menu..."
            className="w-full bg-white text-xs pl-8 pr-3 py-2 rounded-xl border border-stone-200 outline-none focus:border-[#E23744] focus:ring-1 focus:ring-[#E23744]"
          />
        </div>

        <button
          onClick={() => setVegFilterOnly(!vegFilterOnly)}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition border shrink-0 ${
            vegFilterOnly
              ? 'bg-emerald-50 text-emerald-800 border-emerald-500 shadow-xs'
              : 'bg-white text-stone-600 border-stone-200'
          }`}
        >
          <div className="w-3 h-3 border border-emerald-600 flex items-center justify-center p-0.5 rounded-xs">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
          </div>
          <span>Veg Only</span>
        </button>
      </div>

      {/* Menu Categories & Items List */}
      <div className="mt-5 px-4 space-y-6">
        {categories.length === 0 ? (
          <div className="p-8 text-center bg-white rounded-2xl border border-stone-200">
            <p className="text-xs text-stone-500">No dishes match your search criteria</p>
          </div>
        ) : (
          categories.map((category) => {
            const items = menuItems.filter((i) => i.category === category);
            return (
              <div key={category} className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-extrabold text-base text-stone-900 tracking-tight flex items-center gap-1.5">
                    <span>{category}</span>
                    <span className="text-xs text-stone-400 font-normal">({items.length})</span>
                  </h3>
                </div>

                <div className="space-y-3">
                  {items.map((item) => {
                    const inCartQty = getItemQuantityInCart(item.id);
                    const hasCustomization = item.customizationGroups && item.customizationGroups.length > 0;

                    return (
                      <div
                        key={item.id}
                        id={`menu-item-${item.id}`}
                        className="bg-white rounded-2xl p-3.5 border border-stone-200/80 shadow-xs flex items-start gap-3 transition hover:border-amber-300"
                      >
                        {/* Food Info Column */}
                        <div className="flex-1 min-w-0">
                          {/* Veg/Non-Veg & Spiciness */}
                          <div className="flex items-center gap-2 mb-1">
                            <div className={`w-3.5 h-3.5 border flex items-center justify-center p-0.5 rounded-xs ${
                              item.type === 'veg' 
                                ? 'border-emerald-600' 
                                : item.type === 'egg' 
                                ? 'border-amber-600' 
                                : 'border-rose-600'
                            }`}>
                              <div className={`w-1.5 h-1.5 rounded-full ${
                                item.type === 'veg' 
                                  ? 'bg-emerald-600' 
                                  : item.type === 'egg' 
                                  ? 'bg-amber-600' 
                                  : 'bg-rose-600'
                              }`} />
                            </div>

                            {item.isBestseller && (
                              <span className="text-[9px] font-extrabold text-[#E23744] bg-red-50 px-1.5 py-0.5 rounded-md border border-red-200">
                                ★ BESTSELLER
                              </span>
                            )}

                            {item.spiciness === 'hot' && (
                              <span className="flex items-center gap-0.5 text-[9px] font-bold text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded-md">
                                <Flame className="w-2.5 h-2.5" /> Spicy
                              </span>
                            )}
                          </div>

                          <h4 className="font-bold text-sm text-stone-900 leading-snug">
                            {item.name}
                          </h4>

                          {/* Price & Rating */}
                          <div className="flex items-center gap-2 mt-1">
                            <span className="font-extrabold text-sm text-stone-900">
                              ₹{item.price}
                            </span>
                            {item.originalPrice && (
                              <span className="text-xs text-stone-400 line-through">
                                ₹{item.originalPrice}
                              </span>
                            )}
                            <div className="flex items-center gap-0.5 text-[10px] font-bold text-[#24963F] bg-emerald-50 px-1.5 py-0.5 rounded-md">
                              <Star className="w-2.5 h-2.5 fill-[#24963F]" />
                              <span>{item.rating}</span>
                              <span className="text-stone-400 font-normal">({item.ratingCount})</span>
                            </div>
                          </div>

                          <p className="text-[11px] text-stone-500 mt-1 line-clamp-2 leading-relaxed">
                            {item.description}
                          </p>
                        </div>

                        {/* Food Image & Add Button Column */}
                        <div className="relative shrink-0 flex flex-col items-center">
                          <div className="w-24 h-24 rounded-xl overflow-hidden bg-stone-100 shadow-inner">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </div>

                          {/* Add / Stepper Button */}
                          <div className="-mt-3.5 z-10">
                            {inCartQty > 0 ? (
                              <div className="flex items-center bg-[#E23744] text-white rounded-lg shadow-md font-bold text-xs overflow-hidden border border-[#CB202D]">
                                <button
                                  onClick={() => {
                                    // find first matching cart item
                                    const match = cart.find((ci) => ci.menuItem.id === item.id);
                                    if (match) updateQuantity(match.id, -1);
                                  }}
                                  className="px-2.5 py-1 hover:bg-[#CB202D] transition"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="px-2 text-xs font-black">{inCartQty}</span>
                                <button
                                  onClick={() => handleAddItem(item)}
                                  className="px-2.5 py-1 hover:bg-[#CB202D] transition"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                            ) : (
                              <button
                                id={`add-item-${item.id}`}
                                onClick={() => handleAddItem(item)}
                                className="bg-white hover:bg-red-50/50 text-[#E23744] border-2 border-[#E23744]/80 px-4 py-1 rounded-lg shadow-sm font-black text-xs flex items-center gap-1 transition active:scale-95"
                              >
                                <span>ADD</span>
                                <Plus className="w-3 h-3 text-[#E23744]" />
                              </button>
                            )}
                          </div>

                          {hasCustomization && (
                            <span className="text-[9px] text-stone-400 font-medium mt-1">
                              Customisable
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Floating Bottom Cart Bar */}
      {totalCartQty > 0 && (
        <div className="fixed bottom-14 left-0 right-0 max-w-[420px] mx-auto px-4 z-20 animate-in slide-in-from-bottom-3 duration-200">
          <div 
            onClick={() => setAndroidScreen('cart')}
            className="bg-[#E23744] text-white p-3.5 rounded-2xl shadow-xl shadow-[#E23744]/35 flex items-center justify-between cursor-pointer hover:brightness-105 transition"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-white/20 px-2 py-0.5 rounded-md text-xs font-black">
                  {totalCartQty} {totalCartQty === 1 ? 'ITEM' : 'ITEMS'}
                </span>
                <span className="font-extrabold text-base">₹{totalCartPrice}</span>
              </div>
              <p className="text-[10px] text-white/90 mt-0.5 font-medium">
                From {selectedRestaurant.name}
              </p>
            </div>

            <div className="flex items-center gap-1.5 font-extrabold text-xs bg-[#0F0F0F] px-3.5 py-2 rounded-xl text-white shadow-sm">
              <span>View Cart</span>
              <ShoppingBag className="w-3.5 h-3.5 text-[#E23744]" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
