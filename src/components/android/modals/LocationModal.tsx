import React, { useState } from 'react';
import { X, MapPin, Navigation, Plus, Check, Home, Briefcase, Bookmark } from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import { Address } from '../../../types';

interface LocationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LocationModal: React.FC<LocationModalProps> = ({ isOpen, onClose }) => {
  const { user, selectedAddress, setSelectedAddress, addNewAddress, showToast } = useApp();
  
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [addressType, setAddressType] = useState<'Home' | 'Work' | 'Other'>('Home');
  const [label, setLabel] = useState('');
  const [fullAddress, setFullAddress] = useState('');
  const [landmark, setLandmark] = useState('');
  const [pinCode, setPinCode] = useState('560038');

  if (!isOpen) return null;

  const handleSelectAddress = (addr: Address) => {
    setSelectedAddress(addr);
    showToast(`Delivering to ${addr.label || addr.type}`);
    onClose();
  };

  const handleUseCurrentLocation = () => {
    const gpsAddress: Address = {
      id: `gps-${Date.now()}`,
      type: 'Other',
      label: 'Current GPS Location',
      fullAddress: '100ft Road, Near Metro Pillar 42, Indiranagar, Bengaluru',
      landmark: 'Opposite Toit Brewpub',
      pinCode: '560038',
    };
    setSelectedAddress(gpsAddress);
    showToast('GPS location pinned: Indiranagar, Bengaluru');
    onClose();
  };

  const handleSaveNewAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullAddress.trim()) {
      showToast('Please enter full delivery address');
      return;
    }

    addNewAddress({
      type: addressType,
      label: label || `${addressType} Address`,
      fullAddress,
      landmark,
      pinCode,
    });
    setIsAddingNew(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end justify-center p-0 sm:p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-[420px] bg-white rounded-t-3xl sm:rounded-3xl max-h-[85vh] flex flex-col overflow-hidden shadow-2xl animate-in slide-in-from-bottom-6 duration-300">
        
        {/* Header */}
        <div className="p-4 border-b border-stone-100 flex items-center justify-between">
          <div>
            <h3 className="font-display font-black text-base text-stone-900">
              {isAddingNew ? 'Add New Address' : 'Select Delivery Location'}
            </h3>
            <p className="text-[11px] text-stone-500 font-medium">
              Find restaurants delivering hot & fresh in your area
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-stone-100 text-stone-600 flex items-center justify-center hover:bg-stone-200 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 overflow-y-auto space-y-4 text-xs">
          {!isAddingNew ? (
            <>
              {/* GPS Auto-detect Button */}
              <button
                onClick={handleUseCurrentLocation}
                className="w-full p-3 bg-[#E23744]/10 hover:bg-[#E23744]/15 text-[#E23744] border border-[#E23744]/30 rounded-2xl flex items-center gap-3 transition"
              >
                <div className="w-9 h-9 rounded-xl bg-[#E23744] text-white flex items-center justify-center shadow-xs shrink-0">
                  <Navigation className="w-4 h-4" />
                </div>
                <div className="text-left flex-1">
                  <h4 className="font-extrabold text-xs text-stone-900">Use Current GPS Location</h4>
                  <p className="text-[11px] text-stone-600">Enable location for fastest nearby restaurants</p>
                </div>
              </button>

              {/* Saved Addresses List */}
              <div className="space-y-2.5 pt-2">
                <h4 className="font-extrabold text-xs text-stone-400 uppercase tracking-wider">
                  Saved Addresses
                </h4>

                {user.savedAddresses.map((addr) => {
                  const isSelected = selectedAddress.id === addr.id;
                  return (
                    <div
                      key={addr.id}
                      onClick={() => handleSelectAddress(addr)}
                      className={`p-3 rounded-2xl border transition cursor-pointer flex items-start justify-between gap-3 ${
                        isSelected 
                          ? 'bg-[#E23744]/5 border-[#E23744] shadow-xs' 
                          : 'bg-white border-stone-200 hover:bg-stone-50'
                      }`}
                    >
                      <div className="flex items-start gap-2.5 flex-1 min-w-0">
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                          isSelected ? 'bg-[#E23744] text-white' : 'bg-stone-100 text-stone-600'
                        }`}>
                          {addr.type === 'Home' ? (
                            <Home className="w-4 h-4" />
                          ) : addr.type === 'Work' ? (
                            <Briefcase className="w-4 h-4" />
                          ) : (
                            <Bookmark className="w-4 h-4" />
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <span className="font-extrabold text-xs text-stone-900">{addr.label || addr.type}</span>
                            {addr.isDefault && (
                              <span className="text-[9px] bg-stone-200 text-stone-700 px-1.5 py-0.2 rounded font-bold">
                                Default
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-stone-600 truncate mt-0.5">
                            {addr.fullAddress}
                          </p>
                          {addr.landmark && (
                            <p className="text-[10px] text-stone-400">Landmark: {addr.landmark}</p>
                          )}
                        </div>
                      </div>

                      {isSelected && (
                        <div className="w-5 h-5 rounded-full bg-[#E23744] text-white flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Add New Address Button */}
              <button
                onClick={() => setIsAddingNew(true)}
                className="w-full py-3 bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-xs rounded-2xl flex items-center justify-center gap-1.5 transition"
              >
                <Plus className="w-4 h-4 text-[#E23744]" />
                <span>Add New Address</span>
              </button>
            </>
          ) : (
            /* Add Address Form */
            <form onSubmit={handleSaveNewAddress} className="space-y-3">
              {/* Type pills */}
              <div>
                <label className="font-bold text-xs text-stone-700 block mb-1.5">Save as</label>
                <div className="flex gap-2">
                  {(['Home', 'Work', 'Other'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setAddressType(type)}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold transition border ${
                        addressType === type
                          ? 'bg-[#E23744] text-white border-[#E23744] shadow-xs'
                          : 'bg-stone-50 text-stone-600 border-stone-200'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="font-bold text-xs text-stone-700 block mb-1">Address Label</label>
                <input
                  type="text"
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                  placeholder="e.g. My Apartment, Parent's Home"
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-xs outline-none focus:border-[#E23744]"
                />
              </div>

              <div>
                <label className="font-bold text-xs text-stone-700 block mb-1">Complete House / Street Address</label>
                <textarea
                  rows={2}
                  value={fullAddress}
                  onChange={(e) => setFullAddress(e.target.value)}
                  placeholder="House No, Floor, Building Name, Street, Area..."
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-xs outline-none focus:border-[#E23744]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-xs text-stone-700 block mb-1">Landmark (Optional)</label>
                  <input
                    type="text"
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                    placeholder="Near metro, park..."
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-xs outline-none focus:border-[#E23744]"
                  />
                </div>
                <div>
                  <label className="font-bold text-xs text-stone-700 block mb-1">PIN Code</label>
                  <input
                    type="text"
                    value={pinCode}
                    onChange={(e) => setPinCode(e.target.value)}
                    placeholder="560038"
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-xs outline-none focus:border-[#E23744]"
                  />
                </div>
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddingNew(false)}
                  className="w-1/3 py-2.5 bg-stone-100 text-stone-700 font-bold rounded-xl text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-[#E23744] hover:bg-[#c82b37] text-white font-black rounded-xl text-xs shadow-md"
                >
                  Save Address
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
