import React, { useState, useEffect } from 'react';
import { X, Star, Heart, Check, Sparkles } from 'lucide-react';
import { useApp } from '../../../context/AppContext';

export const RatingModal: React.FC = () => {
  const { ratingModalOrder, setRatingModalOrder, submitRating } = useApp();

  const [foodRating, setFoodRating] = useState(5);
  const [partnerRating, setPartnerRating] = useState(5);
  const [selectedTags, setSelectedTags] = useState<string[]>(['Super Hot & Fresh', 'Fast Delivery']);
  const [comment, setComment] = useState('');

  useEffect(() => {
    if (ratingModalOrder) {
      setFoodRating(5);
      setPartnerRating(5);
      setSelectedTags(['Super Hot & Fresh', 'Fast Delivery']);
      setComment('');
    }
  }, [ratingModalOrder]);

  if (!ratingModalOrder) return null;

  const quickTags = [
    'Super Hot & Fresh',
    'Fast Delivery',
    'Delicious Taste',
    'Tamper Proof Box',
    'Polite Rider',
    'Extra Chutney Included',
    'Great Portion Size',
  ];

  const handleToggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = () => {
    submitRating(ratingModalOrder.id, foodRating, partnerRating, selectedTags, comment);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end justify-center p-0 sm:p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-[420px] bg-white rounded-t-3xl sm:rounded-3xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl animate-in slide-in-from-bottom-6 duration-300">
        
        {/* Modal Header */}
        <div className="p-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-200" />
            <div>
              <h3 className="font-display font-black text-base leading-tight">
                Rate Your Zipto Order
              </h3>
              <p className="text-[11px] text-white/80 font-medium">
                {ratingModalOrder.restaurant.name}
              </p>
            </div>
          </div>
          <button
            onClick={() => setRatingModalOrder(null)}
            className="w-8 h-8 rounded-full bg-black/20 text-white flex items-center justify-center hover:bg-black/40 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Rating Body Content */}
        <div className="p-4 overflow-y-auto space-y-5 text-xs text-stone-900">
          
          {/* Food Rating Section */}
          <div className="text-center bg-stone-50 rounded-2xl p-4 border border-stone-200/80">
            <h4 className="font-extrabold text-sm text-stone-900">
              How was the Food & Taste?
            </h4>
            <p className="text-[11px] text-stone-500 mt-0.5">
              Freshness, flavor, and packaging
            </p>

            <div className="flex justify-center gap-2 mt-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setFoodRating(star)}
                  className="p-1.5 transition transform active:scale-90"
                >
                  <Star
                    className={`w-7 h-7 ${
                      star <= foodRating
                        ? 'text-amber-500 fill-amber-500'
                        : 'text-stone-300'
                    }`}
                  />
                </button>
              ))}
            </div>
            <span className="inline-block mt-1 font-bold text-xs text-amber-700">
              {foodRating === 5 ? 'Delicious! ⭐⭐⭐⭐⭐' : foodRating === 4 ? 'Very Good! ⭐⭐⭐⭐' : 'Good'}
            </span>
          </div>

          {/* Delivery Partner Rating Section */}
          <div className="text-center bg-stone-50 rounded-2xl p-4 border border-stone-200/80">
            <div className="w-10 h-10 rounded-full overflow-hidden mx-auto mb-1.5 ring-2 ring-amber-500/30">
              <img
                src={ratingModalOrder.deliveryPartner.photo}
                alt={ratingModalOrder.deliveryPartner.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <h4 className="font-extrabold text-sm text-stone-900">
              Rate {ratingModalOrder.deliveryPartner.name}
            </h4>
            <p className="text-[11px] text-stone-500 mt-0.5">
              Speed, hygiene & polite delivery
            </p>

            <div className="flex justify-center gap-2 mt-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setPartnerRating(star)}
                  className="p-1.5 transition transform active:scale-90"
                >
                  <Star
                    className={`w-7 h-7 ${
                      star <= partnerRating
                        ? 'text-amber-500 fill-amber-500'
                        : 'text-stone-300'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Compliment Tags */}
          <div>
            <h4 className="font-extrabold text-xs text-stone-900 mb-2">
              What did you love most?
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {quickTags.map((tag) => {
                const isSelected = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    onClick={() => handleToggleTag(tag)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition border ${
                      isSelected
                        ? 'bg-amber-500 text-stone-950 border-amber-500 shadow-xs'
                        : 'bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Comment input */}
          <div>
            <textarea
              rows={2}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write a quick review for the chef and delivery partner (optional)..."
              className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 text-xs outline-none focus:border-amber-500 focus:bg-white transition"
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="p-3.5 bg-white border-t border-stone-100">
          <button
            onClick={handleSubmit}
            className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-stone-950 font-black text-xs rounded-xl shadow-md transition"
          >
            Submit Feedback
          </button>
        </div>
      </div>
    </div>
  );
};
