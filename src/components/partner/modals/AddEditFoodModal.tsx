import React, { useState } from 'react';
import { X, Plus, Trash2, Check, Sparkles, Image as ImageIcon } from 'lucide-react';
import { MenuItem, FoodType, CustomizationGroup } from '../../../types';

interface AddEditFoodModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (foodData: any) => void;
  initialItem?: MenuItem | null;
  restaurantCategories: string[];
}

export const AddEditFoodModal: React.FC<AddEditFoodModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialItem,
  restaurantCategories,
}) => {
  const [name, setName] = useState(initialItem?.name || '');
  const [description, setDescription] = useState(initialItem?.description || '');
  const [price, setPrice] = useState(initialItem?.price ? String(initialItem.price) : '199');
  const [originalPrice, setOriginalPrice] = useState(initialItem?.originalPrice ? String(initialItem.originalPrice) : '249');
  const [category, setCategory] = useState(initialItem?.category || restaurantCategories[0] || 'Main Course');
  const [newCustomCategory, setNewCustomCategory] = useState('');
  const [type, setType] = useState<FoodType>(initialItem?.type || 'veg');
  const [spiciness, setSpiciness] = useState<'mild' | 'medium' | 'hot'>(initialItem?.spiciness || 'medium');
  const [isBestseller, setIsBestseller] = useState(initialItem?.isBestseller || false);
  const [isChefSpecial, setIsChefSpecial] = useState(initialItem?.isChefSpecial || false);
  const [image, setImage] = useState(
    initialItem?.image ||
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80'
  );

  React.useEffect(() => {
    if (isOpen) {
      setName(initialItem?.name || '');
      setDescription(initialItem?.description || '');
      setPrice(initialItem?.price ? String(initialItem.price) : '199');
      setOriginalPrice(initialItem?.originalPrice ? String(initialItem.originalPrice) : '249');
      setCategory(initialItem?.category || restaurantCategories[0] || 'Main Course');
      setNewCustomCategory('');
      setType(initialItem?.type || 'veg');
      setSpiciness(initialItem?.spiciness || 'medium');
      setIsBestseller(initialItem?.isBestseller || false);
      setIsChefSpecial(initialItem?.isChefSpecial || false);
      setImage(
        initialItem?.image ||
        'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80'
      );
    }
  }, [isOpen, initialItem, restaurantCategories]);

  if (!isOpen) return null;

  const sampleFoodImages = [
    { label: 'Biryani / Rice', url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&auto=format&fit=crop&q=80' },
    { label: 'Pizza / Italian', url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop&q=80' },
    { label: 'Burger / Fastfood', url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80' },
    { label: 'Curry / Gravy', url: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&auto=format&fit=crop&q=80' },
    { label: 'Noodles / Asian', url: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=600&auto=format&fit=crop&q=80' },
    { label: 'Rolls / Shawarma', url: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=600&auto=format&fit=crop&q=80' },
    { label: 'Dessert / Sweet', url: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600&auto=format&fit=crop&q=80' },
    { label: 'Snack / Appetizer', url: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop&q=80' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !price) return;

    const finalCategory = newCustomCategory.trim() ? newCustomCategory.trim() : category;

    const payload = {
      ...(initialItem || {}),
      name: name.trim(),
      description: description.trim(),
      price: Number(price),
      originalPrice: originalPrice ? Number(originalPrice) : undefined,
      category: finalCategory,
      type,
      spiciness,
      isBestseller,
      isChefSpecial,
      image,
    };

    onSave(payload);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#1C1C1C] border border-stone-800 w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-stone-800 flex items-center justify-between bg-[#1C1C1C]">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#E23744]" />
              {initialItem ? 'Edit Food Item' : 'Add New Food Item to Menu'}
            </h2>
            <p className="text-xs text-stone-400">Update pricing, dietary tags, cooking instructions, and photos</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-white rounded-xl hover:bg-stone-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 flex-1 text-sm bg-[#0F0F0F]">
          {/* Dish Name & Food Type */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 space-y-1.5">
              <label className="block text-xs font-semibold text-stone-300">Dish Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Special Butter Chicken Dum Biryani"
                className="w-full bg-[#1C1C1C] border border-stone-800 rounded-xl px-3.5 py-2.5 text-white placeholder-stone-600 focus:outline-none focus:border-[#E23744]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-stone-300">Food Type *</label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setType('veg')}
                  className={`flex-1 py-2 px-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                    type === 'veg'
                      ? 'bg-[#24963F]/20 border-[#24963F] text-[#24963F]'
                      : 'bg-[#1C1C1C] border-stone-800 text-stone-400 hover:border-stone-700'
                  }`}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-[#24963F]"></span> Veg
                </button>
                <button
                  type="button"
                  onClick={() => setType('non-veg')}
                  className={`flex-1 py-2 px-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                    type === 'non-veg'
                      ? 'bg-[#E23744]/20 border-[#E23744] text-[#E23744]'
                      : 'bg-[#1C1C1C] border-stone-800 text-stone-400 hover:border-stone-700'
                  }`}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E23744]"></span> Non-Veg
                </button>
                <button
                  type="button"
                  onClick={() => setType('egg')}
                  className={`flex-1 py-2 px-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                    type === 'egg'
                      ? 'bg-amber-950/80 border-amber-500 text-amber-400'
                      : 'bg-[#1C1C1C] border-stone-800 text-stone-400 hover:border-stone-700'
                  }`}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Egg
                </button>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-stone-300">Description / Ingredients</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the flavors, portion, spices, and cooking style..."
              className="w-full bg-[#1C1C1C] border border-stone-800 rounded-xl px-3.5 py-2.5 text-white placeholder-stone-600 focus:outline-none focus:border-[#E23744]"
            />
          </div>

          {/* Pricing & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-stone-300">Selling Price (₹) *</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-500 font-bold">₹</span>
                <input
                  type="number"
                  required
                  min="1"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="289"
                  className="w-full bg-[#1C1C1C] border border-stone-800 rounded-xl pl-8 pr-3.5 py-2.5 text-white placeholder-stone-600 focus:outline-none focus:border-[#E23744] font-bold"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-stone-300">Strike Price / MRP (₹)</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-500 font-bold">₹</span>
                <input
                  type="number"
                  min="0"
                  value={originalPrice}
                  onChange={(e) => setOriginalPrice(e.target.value)}
                  placeholder="350"
                  className="w-full bg-[#1C1C1C] border border-stone-800 rounded-xl pl-8 pr-3.5 py-2.5 text-stone-300 placeholder-stone-600 focus:outline-none focus:border-[#E23744]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-stone-300">Menu Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-stone-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-[#E23744]"
              >
                {restaurantCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Quick Custom Category / Tags */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-stone-400">Or New Category</label>
              <input
                type="text"
                value={newCustomCategory}
                onChange={(e) => setNewCustomCategory(e.target.value)}
                placeholder="e.g. Weekend Specials"
                className="w-full bg-[#1C1C1C] border border-stone-800 rounded-xl px-3.5 py-2 text-white placeholder-stone-600 focus:outline-none focus:border-[#E23744] text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-stone-400">Spice Level</label>
              <select
                value={spiciness}
                onChange={(e) => setSpiciness(e.target.value as any)}
                className="w-full bg-[#1C1C1C] border border-stone-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#E23744] text-xs"
              >
                <option value="mild">🌱 Mild (Kid friendly)</option>
                <option value="medium">🌶️ Medium Spiced</option>
                <option value="hot">🔥 Hot & Fiery</option>
              </select>
            </div>

            <div className="space-y-1.5 flex flex-col justify-end">
              <div className="flex gap-4 pt-2">
                <label className="flex items-center gap-2 cursor-pointer text-xs text-stone-300">
                  <input
                    type="checkbox"
                    checked={isBestseller}
                    onChange={(e) => setIsBestseller(e.target.checked)}
                    className="w-4 h-4 rounded text-[#E23744] bg-[#1C1C1C] border-stone-800 focus:ring-[#E23744]"
                  />
                  <span>Bestseller ⭐</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-xs text-stone-300">
                  <input
                    type="checkbox"
                    checked={isChefSpecial}
                    onChange={(e) => setIsChefSpecial(e.target.checked)}
                    className="w-4 h-4 rounded text-[#E23744] bg-[#1C1C1C] border-stone-800 focus:ring-[#E23744]"
                  />
                  <span>Chef's Special 👨‍🍳</span>
                </label>
              </div>
            </div>
          </div>

          {/* Photo Selection */}
          <div className="space-y-2 pt-2">
            <label className="block text-xs font-semibold text-stone-300">Food Image URL</label>
            <div className="flex gap-3 items-center">
              <input
                type="text"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="flex-1 bg-[#1C1C1C] border border-stone-800 rounded-xl px-3.5 py-2.5 text-white text-xs placeholder-stone-600 focus:outline-none focus:border-[#E23744]"
              />
              <img
                src={image}
                alt="Preview"
                className="w-11 h-11 rounded-xl object-cover border border-stone-800 shrink-0"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80';
                }}
              />
            </div>

            {/* Presets */}
            <div className="pt-1">
              <span className="text-[11px] text-stone-500 block mb-1.5">Quick Presets:</span>
              <div className="flex flex-wrap gap-1.5">
                {sampleFoodImages.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setImage(preset.url)}
                    className={`text-[11px] px-2.5 py-1 rounded-lg border transition ${
                      image === preset.url
                        ? 'bg-[#E23744]/20 border-[#E23744] text-[#E23744] font-bold'
                        : 'bg-[#1C1C1C] border-stone-800 text-stone-400 hover:border-stone-700'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </form>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-stone-800 bg-[#1C1C1C] flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-stone-700 text-stone-300 font-semibold text-xs hover:bg-stone-800 transition"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="px-6 py-2.5 rounded-xl bg-[#E23744] hover:bg-[#c82b37] text-white font-bold text-xs shadow-lg shadow-[#E23744]/20 transition flex items-center gap-2"
          >
            <Check className="w-4 h-4" />
            {initialItem ? 'Save Changes' : 'Add Item to Menu'}
          </button>
        </div>
      </div>
    </div>
  );
};
