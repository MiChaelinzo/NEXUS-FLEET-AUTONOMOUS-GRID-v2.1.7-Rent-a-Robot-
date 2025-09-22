import React, { useState } from 'react';
import { X, MapPin, User, Phone, CreditCard } from 'lucide-react';
import { UserAddress } from '../services/revenueCat';

interface AddressModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (address: UserAddress, phone: string) => void;
  planName: string;
  planPrice: number;
}

export const AddressModal: React.FC<AddressModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  planName,
  planPrice
}) => {
  const [address, setAddress] = useState<UserAddress>({
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States'
  });
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await onSubmit(address, phone);
    } catch (error) {
      console.error('Address submission failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: keyof UserAddress, value: string) => {
    setAddress(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 border border-cyan-500/30 rounded-2xl p-8 max-w-lg w-full mx-4 shadow-2xl shadow-cyan-500/20 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg">
              <MapPin className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent font-mono">
                NEURAL ADDRESS PROTOCOL
              </h3>
              <p className="text-sm text-cyan-300 font-mono">Finalizing: {planName} - ${planPrice}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-cyan-400 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Street Address */}
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-cyan-400" />
            <input
              type="text"
              placeholder="Street Address"
              value={address.street}
              onChange={(e) => handleInputChange('street', e.target.value)}
              className="w-full bg-slate-800/50 border border-cyan-500/30 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all font-mono"
              required
            />
          </div>

          {/* City and State */}
          <div className="grid grid-cols-2 gap-4">
            <div className="relative">
              <input
                type="text"
                placeholder="City"
                value={address.city}
                onChange={(e) => handleInputChange('city', e.target.value)}
                className="w-full bg-slate-800/50 border border-cyan-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all font-mono"
                required
              />
            </div>
            <div className="relative">
              <input
                type="text"
                placeholder="State"
                value={address.state}
                onChange={(e) => handleInputChange('state', e.target.value)}
                className="w-full bg-slate-800/50 border border-cyan-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all font-mono"
                required
              />
            </div>
          </div>

          {/* ZIP and Country */}
          <div className="grid grid-cols-2 gap-4">
            <div className="relative">
              <input
                type="text"
                placeholder="ZIP Code"
                value={address.zipCode}
                onChange={(e) => handleInputChange('zipCode', e.target.value)}
                className="w-full bg-slate-800/50 border border-cyan-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all font-mono"
                required
              />
            </div>
            <div className="relative">
              <select
                value={address.country}
                onChange={(e) => handleInputChange('country', e.target.value)}
                className="w-full bg-slate-800/50 border border-cyan-500/30 rounded-lg px-4 py-3 text-white focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all font-mono"
                required
              >
                <option value="United States">United States</option>
                <option value="Canada">Canada</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="Germany">Germany</option>
                <option value="France">France</option>
                <option value="Japan">Japan</option>
                <option value="Australia">Australia</option>
              </select>
            </div>
          </div>

          {/* Phone Number */}
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-cyan-400" />
            <input
              type="tel"
              placeholder="Neural Contact Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-slate-800/50 border border-cyan-500/30 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all font-mono"
              required
            />
          </div>

          {/* Order Summary */}
          <div className="bg-gradient-to-r from-purple-600/20 to-cyan-600/20 border border-purple-500/30 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-purple-300 font-mono">PLAN:</span>
              <span className="text-white font-mono font-bold">{planName}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-purple-300 font-mono">TOTAL:</span>
              <span className="text-2xl font-bold text-cyan-400 font-mono">${planPrice}</span>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white py-4 rounded-lg font-mono font-bold transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {loading ? (
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            ) : (
              <>
                <CreditCard className="h-5 w-5" />
                <span>INITIALIZE PAYMENT PROTOCOL</span>
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-xs text-gray-400 font-mono">
            🔒 QUANTUM ENCRYPTED • NEURAL SECURE PROCESSING
          </p>
        </div>
      </div>
    </div>
  );
};