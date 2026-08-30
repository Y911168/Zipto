import React, { useState } from 'react';
import { X, Store, Check, Sparkles, MapPin, DollarSign } from 'lucide-react';
import { Restaurant } from '../../../types';

interface OnboardRestaurantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (restData: any) => void;
}

export const OnboardRestaurantModal: React.FC<OnboardRestaurantModalProps> = ({
  isOpen,
  onClose,
  onSave,
}) => {
  const [name, setName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [area, setArea] = useState('Koramangala 5th Block');
  const [address, setAddress] = useState('80 Feet Road, 4th Cross, Koramangala');
  const [cuisineStr, setCuisineStr] = useState('North Indian, Biryani, Mughlai');
  const [costForTwo, setCostForTwo] = useState('400');
  const [commissionRate, setCommissionRate] = useState('15');
  const [deliveryTimeMinutes, setDeliveryTimeMinutes] = useState('25');
  const [pureVeg, setPureVeg] = useState(false);
  const [image, setImage] = useState(
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80'
  );

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const cuisines = cuisineStr.split(',').map((c) => c.trim()).filter(Boolean);

    const newRestaurant = {
      name: name.trim(),
      ownerName: ownerName.trim() || 'Partner Owner',
      phone: phone.trim(),
      area: area.trim(),
      address: address.trim(),
      cuisine: cuisines.length > 0 ? cuisines : ['Multi-Cuisine'],
      costForTwo: Number(costForTwo) || 350,
      commissionRate: Number(commissionRate) || 15,
      deliveryTimeMinutes: Number(deliveryTimeMinutes) || 25,
      deliveryTime: `${deliveryTimeMinutes}-${Number(deliveryTimeMinutes) + 5} mins`,
      distance: '2.1 km',
      rating: 4.8,
      ratingCount: 1,
      offer: '20% OFF up to ₹50',
      pureVeg,
      featured: true,
      image,
      tags: ['New on Zipto', 'Top Partner'],
      menu: [
        {
          id: `item-${Date.now()}-1`,
          restaurantId: '',
          name: `${name.trim()} Signature Special Thali`,
          description: 'Chef crafted combo featuring main curry, fragrant basmati rice, hot butter naan, crisp salad, and fresh sweet.',
          price: 249,
          originalPrice: 299,
          image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&auto=format&fit=crop&q=80',
          type: pureVeg ? 'veg' : 'non-veg',
          category: 'Bestsellers',
          isBestseller: true,
          rating: 4.9,
          ratingCount: 12,
          isAvailable: true,
        }
      ],
    };

    onSave(newRestaurant);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#1C1C1C] border border-stone-800 w-full max-w-xl rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-stone-800 flex items-center justify-between bg-[#1C1C1C]">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Store className="w-5 h-5 text-[#E23744]" />
              Onboard New Restaurant Partner
            </h2>
            <p className="text-xs text-stone-400">Register merchant kitchen, set commission, and generate digital storefront</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-white rounded-xl hover:bg-stone-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 text-sm flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5 sm:col-span-2">
              <label className="block text-xs font-semibold text-stone-300">Restaurant / Kitchen Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Amber Gourmet Kitchen"
                className="w-full bg-[#0F0F0F] border border-stone-800 rounded-xl px-3.5 py-2.5 text-white placeholder-stone-600 focus:outline-none focus:border-[#E23744] font-medium"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-stone-300">Owner / Manager Name</label>
              <input
                type="text"
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                placeholder="e.g. Vikramaditya Rao"
                className="w-full bg-[#0F0F0F] border border-stone-800 rounded-xl px-3.5 py-2 text-white placeholder-stone-600 focus:outline-none focus:border-[#E23744]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-stone-300">Contact Number</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. +91 98765 43210"
                className="w-full bg-[#0F0F0F] border border-stone-800 rounded-xl px-3.5 py-2 text-white placeholder-stone-600 focus:outline-none focus:border-[#E23744]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-stone-300">Area / Neighborhood</label>
              <input
                type="text"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="e.g. Indiranagar 100ft Rd"
                className="w-full bg-[#0F0F0F] border border-stone-800 rounded-xl px-3.5 py-2 text-white placeholder-stone-600 focus:outline-none focus:border-[#E23744]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-stone-300">Cuisines (comma separated)</label>
              <input
                type="text"
                value={cuisineStr}
                onChange={(e) => setCuisineStr(e.target.value)}
                placeholder="e.g. South Indian, Dosa, Filter Coffee"
                className="w-full bg-[#0F0F0F] border border-stone-800 rounded-xl px-3.5 py-2 text-white placeholder-stone-600 focus:outline-none focus:border-[#E23744]"
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <label className="block text-xs font-semibold text-stone-300">Full Outlet Address</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full bg-[#0F0F0F] border border-stone-800 rounded-xl px-3.5 py-2 text-white placeholder-stone-600 focus:outline-none focus:border-[#E23744]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-stone-300">Platform Commission (%)</label>
              <input
                type="number"
                min="0"
                max="50"
                value={commissionRate}
                onChange={(e) => setCommissionRate(e.target.value)}
                className="w-full bg-[#0F0F0F] border border-stone-800 rounded-xl px-3.5 py-2 text-white font-bold focus:outline-none focus:border-[#E23744]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-stone-300">Avg Cost For Two (₹)</label>
              <input
                type="number"
                value={costForTwo}
                onChange={(e) => setCostForTwo(e.target.value)}
                className="w-full bg-[#0F0F0F] border border-stone-800 rounded-xl px-3.5 py-2 text-white font-bold focus:outline-none focus:border-[#E23744]"
              />
            </div>
          </div>

          <div className="pt-2">
            <label className="flex items-center gap-2 cursor-pointer text-xs text-stone-300">
              <input
                type="checkbox"
                checked={pureVeg}
                onChange={(e) => setPureVeg(e.target.checked)}
                className="w-4 h-4 rounded text-[#24963F] bg-[#0F0F0F] border-stone-800 focus:ring-[#24963F]"
              />
              <span className="font-semibold text-[#24963F]">Pure Vegetarian Outlet (🌱 100% Veg Certificate)</span>
            </label>
          </div>

          {/* Footer */}
          <div className="pt-4 border-t border-stone-800 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-stone-700 text-stone-300 font-semibold text-xs hover:bg-stone-800 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 rounded-xl bg-[#E23744] hover:bg-[#c82b37] text-white font-bold text-xs shadow-lg shadow-[#E23744]/20 transition flex items-center gap-1.5"
            >
              <Check className="w-4 h-4" />
              <span>Onboard Restaurant</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
