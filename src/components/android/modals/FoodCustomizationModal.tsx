import React, { useState, useEffect } from 'react';
import { X, Plus, Minus, Check, Flame } from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import { CartCustomization } from '../../../types';

export const FoodCustomizationModal: React.FC = () => {
  const { customizingItem, setCustomizingItem, addToCart } = useApp();

  const [quantity, setQuantity] = useState(1);
  const [selectedOptions, setSelectedOptions] = useState<CartCustomization[]>([]);
  const [specialInstructions, setSpecialInstructions] = useState('');

  useEffect(() => {
    if (customizingItem) {
      setQuantity(1);
      setSpecialInstructions('');
      const defaults: CartCustomization[] = [];
      if (customizingItem.customizationGroups) {
        customizingItem.customizationGroups.forEach((group) => {
          if (group.required && group.options.length > 0) {
            defaults.push({
              groupId: group.id,
              groupTitle: group.title,
              optionId: group.options[0].id,
              optionName: group.options[0].name,
              price: group.options[0].price,
            });
          }
        });
      }
      setSelectedOptions(defaults);
    }
  }, [customizingItem]);

  if (!customizingItem) return null;

  const handleSelectRadio = (groupId: string, groupTitle: string, optionId: string, optionName: string, price: number) => {
    setSelectedOptions((prev) => {
      const filtered = prev.filter((o) => o.groupId !== groupId);
      return [
        ...filtered,
        {
          groupId,
          groupTitle,
          optionId,
          optionName,
          price,
        },
      ];
    });
  };

  const handleToggleCheckbox = (groupId: string, groupTitle: string, optionId: string, optionName: string, price: number, maxSelect: number) => {
    setSelectedOptions((prev) => {
      const isAlreadySelected = prev.some((o) => o.groupId === groupId && o.optionId === optionId);
      if (isAlreadySelected) {
        return prev.filter((o) => !(o.groupId === groupId && o.optionId === optionId));
      } else {
        const groupCount = prev.filter((o) => o.groupId === groupId).length;
        if (groupCount >= maxSelect) {
          return prev; // limit reached
        }
        return [
          ...prev,
          {
            groupId,
            groupTitle,
            optionId,
            optionName,
            price,
          },
        ];
      }
    });
  };

  const addOnCost = selectedOptions.reduce((sum, opt) => sum + opt.price, 0);
  const unitPrice = customizingItem.price + addOnCost;
  const totalPrice = unitPrice * quantity;

  const handleConfirm = () => {
    addToCart(customizingItem, selectedOptions, specialInstructions);
    setCustomizingItem(null);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end justify-center p-0 sm:p-4 animate-in fade-in duration-200">
      <div 
        className="w-full max-w-[420px] bg-white rounded-t-3xl sm:rounded-3xl max-h-[85vh] flex flex-col overflow-hidden shadow-2xl animate-in slide-in-from-bottom-6 duration-300"
      >
        {/* Header with image */}
        <div className="relative h-36 w-full bg-stone-100 shrink-0">
          <img
            src={customizingItem.image}
            alt={customizingItem.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          
          <button
            onClick={() => setCustomizingItem(null)}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black transition"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="absolute bottom-3 left-4 right-4 text-white">
            <div className="flex items-center gap-1.5 mb-0.5">
              <span className={`w-2.5 h-2.5 rounded-full ${customizingItem.type === 'veg' ? 'bg-[#24963F]' : 'bg-[#E23744]'}`} />
              <span className="text-[10px] font-bold uppercase tracking-wider text-white/90">
                {customizingItem.category}
              </span>
            </div>
            <h3 className="font-display font-bold text-lg leading-tight truncate">
              {customizingItem.name}
            </h3>
          </div>
        </div>

        {/* Scrollable Customization Groups */}
        <div className="flex-1 overflow-y-auto p-4 space-y-5 text-stone-900 text-xs">
          <p className="text-stone-600 text-xs leading-relaxed">
            {customizingItem.description}
          </p>

          {customizingItem.customizationGroups?.map((group) => {
            const isSingleChoice = group.required && group.maxSelect === 1;

            return (
              <div key={group.id} className="bg-stone-50 rounded-2xl p-3.5 border border-stone-200/80">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h4 className="font-extrabold text-sm text-stone-900">{group.title}</h4>
                    <span className="text-[10px] text-stone-500">
                      {group.required ? 'Choose 1 (Required)' : `Select up to ${group.maxSelect}`}
                    </span>
                  </div>
                  {group.required && (
                    <span className="text-[9px] font-bold uppercase bg-[#E23744]/10 text-[#E23744] px-1.5 py-0.5 rounded-sm">
                      Required
                    </span>
                  )}
                </div>

                <div className="space-y-2 mt-2">
                  {group.options.map((opt) => {
                    const isSelected = selectedOptions.some(
                      (o) => o.groupId === group.id && o.optionId === opt.id
                    );

                    return (
                      <div
                        key={opt.id}
                        onClick={() => {
                          if (isSingleChoice) {
                            handleSelectRadio(group.id, group.title, opt.id, opt.name, opt.price);
                          } else {
                            handleToggleCheckbox(group.id, group.title, opt.id, opt.name, opt.price, group.maxSelect);
                          }
                        }}
                        className={`flex items-center justify-between p-2.5 rounded-xl border transition cursor-pointer ${
                          isSelected 
                            ? 'bg-[#E23744]/10 border-[#E23744] text-stone-900' 
                            : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-100'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition ${
                            isSelected ? 'bg-[#E23744] border-[#E23744] text-white' : 'border-stone-400 bg-white'
                          }`}>
                            {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                          </div>
                          <span className="font-semibold text-xs">{opt.name}</span>
                        </div>
                        <span className="font-bold text-xs text-stone-800">
                          {opt.price === 0 ? 'Free' : `+ ₹${opt.price}`}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {/* Cooking Instructions Field */}
          <div className="bg-stone-50 rounded-2xl p-3.5 border border-stone-200/80">
            <h4 className="font-extrabold text-sm text-stone-900 mb-1">
              Special Cooking Instructions
            </h4>
            <input
              type="text"
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              placeholder="e.g. Less spicy, keep chutney extra, separate cutlery..."
              className="w-full bg-white text-xs px-3 py-2 rounded-xl border border-stone-200 outline-none focus:border-[#E23744] focus:ring-1 focus:ring-[#E23744]"
            />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-3.5 bg-white border-t border-stone-200 flex items-center gap-3 shrink-0">
          {/* Quantity Stepper */}
          <div className="flex items-center bg-stone-100 rounded-xl border border-stone-200 font-bold text-xs p-1">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="w-8 h-8 rounded-lg bg-white text-stone-800 flex items-center justify-center shadow-xs hover:bg-stone-50"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="px-3 font-extrabold text-sm">{quantity}</span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="w-8 h-8 rounded-lg bg-white text-stone-800 flex items-center justify-center shadow-xs hover:bg-stone-50"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Add to Cart CTA */}
          <button
            id="modal-add-to-cart-btn"
            onClick={handleConfirm}
            className="flex-1 bg-[#E23744] hover:bg-[#c82b37] active:scale-98 text-white font-extrabold py-3 px-4 rounded-xl shadow-md transition flex items-center justify-between text-xs sm:text-sm"
          >
            <span>Add Item to Cart</span>
            <span className="bg-stone-950 text-white px-2.5 py-1 rounded-lg font-black text-xs">
              ₹{totalPrice}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
