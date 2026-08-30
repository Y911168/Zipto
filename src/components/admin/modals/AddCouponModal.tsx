import React, { useState } from 'react';
import { X, Tag, Check, Percent, Sparkles } from 'lucide-react';
import { Coupon } from '../../../types';

interface AddCouponModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (coupon: Coupon) => void;
}

export const AddCouponModal: React.FC<AddCouponModalProps> = ({
  isOpen,
  onClose,
  onSave,
}) => {
  const [code, setCode] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [discountType, setDiscountType] = useState<'percent' | 'flat'>('percent');
  const [discountPercentage, setDiscountPercentage] = useState('50');
  const [flatDiscount, setFlatDiscount] = useState('100');
  const [maxDiscount, setMaxDiscount] = useState('100');
  const [minOrderValue, setMinOrderValue] = useState('199');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim() || !title.trim()) return;

    const newCoupon: Coupon = {
      code: code.trim().toUpperCase(),
      title: title.trim(),
      description: description.trim() || `Get ${discountType === 'percent' ? `${discountPercentage}% OFF` : `₹${flatDiscount} FLAT OFF`} on your delicious meal!`,
      discountPercentage: discountType === 'percent' ? Number(discountPercentage) : undefined,
      flatDiscount: discountType === 'flat' ? Number(flatDiscount) : undefined,
      maxDiscount: discountType === 'percent' && maxDiscount ? Number(maxDiscount) : undefined,
      minOrderValue: Number(minOrderValue) || 149,
      isActive: true,
      redemptionCount: 0,
    };

    onSave(newCoupon);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#1C1C1C] border border-stone-800 w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-stone-800 flex items-center justify-between bg-[#1C1C1C]">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Tag className="w-5 h-5 text-[#E23744]" />
              Create Promo / Discount Coupon
            </h2>
            <p className="text-xs text-stone-400">Add marketing codes to boost orders and platform conversions</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-white rounded-xl hover:bg-stone-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-sm">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-stone-300">Coupon Code *</label>
              <input
                type="text"
                required
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="e.g. FESTIVE50"
                className="w-full bg-[#0F0F0F] border border-stone-800 rounded-xl px-3.5 py-2.5 text-white font-mono font-bold uppercase placeholder-stone-600 focus:outline-none focus:border-[#E23744]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-stone-300">Discount Type</label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setDiscountType('percent')}
                  className={`flex-1 py-2 rounded-xl border text-xs font-bold transition ${
                    discountType === 'percent'
                      ? 'bg-[#E23744]/20 border-[#E23744] text-[#E23744]'
                      : 'bg-[#0F0F0F] border-stone-800 text-stone-400'
                  }`}
                >
                  Percentage (%)
                </button>
                <button
                  type="button"
                  onClick={() => setDiscountType('flat')}
                  className={`flex-1 py-2 rounded-xl border text-xs font-bold transition ${
                    discountType === 'flat'
                      ? 'bg-[#E23744]/20 border-[#E23744] text-[#E23744]'
                      : 'bg-[#0F0F0F] border-stone-800 text-stone-400'
                  }`}
                >
                  Flat Amount (₹)
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-stone-300">Promo Headline / Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. 50% OFF Up to ₹100 on Biryanis"
              className="w-full bg-[#0F0F0F] border border-stone-800 rounded-xl px-3.5 py-2.5 text-white placeholder-stone-600 focus:outline-none focus:border-[#E23744]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {discountType === 'percent' ? (
              <>
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-stone-300">Discount (%)</label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={discountPercentage}
                    onChange={(e) => setDiscountPercentage(e.target.value)}
                    className="w-full bg-[#0F0F0F] border border-stone-800 rounded-xl px-3.5 py-2.5 text-white font-bold focus:outline-none focus:border-[#E23744]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-stone-300">Max Cap (₹)</label>
                  <input
                    type="number"
                    min="10"
                    value={maxDiscount}
                    onChange={(e) => setMaxDiscount(e.target.value)}
                    className="w-full bg-[#0F0F0F] border border-stone-800 rounded-xl px-3.5 py-2.5 text-white font-bold focus:outline-none focus:border-[#E23744]"
                  />
                </div>
              </>
            ) : (
              <div className="space-y-1.5 sm:col-span-2">
                <label className="block text-xs font-semibold text-stone-300">Flat Discount (₹)</label>
                <input
                  type="number"
                  min="10"
                  value={flatDiscount}
                  onChange={(e) => setFlatDiscount(e.target.value)}
                  className="w-full bg-[#0F0F0F] border border-stone-800 rounded-xl px-3.5 py-2.5 text-white font-bold focus:outline-none focus:border-[#E23744]"
                />
              </div>
            )}

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-stone-300">Min Order (₹)</label>
              <input
                type="number"
                min="0"
                value={minOrderValue}
                onChange={(e) => setMinOrderValue(e.target.value)}
                className="w-full bg-[#0F0F0F] border border-stone-800 rounded-xl px-3.5 py-2.5 text-white font-bold focus:outline-none focus:border-[#E23744]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-stone-300">Custom Terms / Description</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Valid across all participating restaurants on Zipto..."
              className="w-full bg-[#0F0F0F] border border-stone-800 rounded-xl px-3.5 py-2 text-white placeholder-stone-600 focus:outline-none focus:border-[#E23744] text-xs"
            />
          </div>

          {/* Footer */}
          <div className="pt-3 border-t border-stone-800 flex justify-end gap-3">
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
              <span>Publish Coupon</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
