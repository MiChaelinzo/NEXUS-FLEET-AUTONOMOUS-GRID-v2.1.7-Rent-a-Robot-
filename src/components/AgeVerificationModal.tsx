import React, { useState } from 'react';
import { Shield, X, AlertTriangle, Eye, Zap } from 'lucide-react';

interface AgeVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onVerify: () => void;
}

export const AgeVerificationModal: React.FC<AgeVerificationModalProps> = ({
  isOpen,
  onClose,
  onVerify
}) => {
  const [agreed, setAgreed] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 border border-pink-500/30 rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl shadow-pink-500/20">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-r from-pink-500 to-red-500 rounded-lg">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-red-400 bg-clip-text text-transparent font-mono">
              ADULT ACCESS PROTOCOL
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-pink-400 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="mb-6">
          <div className="flex items-center space-x-3 mb-4 p-4 bg-gradient-to-r from-pink-500/10 to-red-500/10 border border-pink-500/30 rounded-lg">
            <AlertTriangle className="h-6 w-6 text-pink-400" />
            <div>
              <p className="text-pink-300 font-mono font-medium">RESTRICTED ACCESS ZONE</p>
              <p className="text-sm text-pink-200 font-mono">Adult Content Verification Required</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <p className="text-gray-300 font-mono">
              By proceeding, you confirm that you are <span className="text-pink-400 font-bold">18 years of age or older</span> and agree to access adult-oriented autonomous units and premium services.
            </p>
            
            <div className="bg-gradient-to-r from-slate-800/50 to-purple-800/20 p-4 rounded-lg border border-purple-500/30">
              <div className="flex items-start space-x-3">
                <Eye className="h-5 w-5 text-purple-400 mt-0.5" />
                <div>
                  <p className="text-sm text-purple-300 font-mono mb-2">PREMIUM ADULT SERVICES INCLUDE:</p>
                  <ul className="text-xs text-gray-300 font-mono space-y-1">
                    <li>• Advanced Entertainment Androids</li>
                    <li>• Private Session Protocols</li>
                    <li>• Discretion & Privacy Guaranteed</li>
                    <li>• Neural-Enhanced Experiences</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <label className="flex items-start space-x-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-1 rounded border-pink-500/50 bg-slate-800/50 text-pink-500 focus:ring-pink-500/20 focus:ring-2"
            />
            <span className="text-sm text-gray-300 font-mono group-hover:text-pink-300 transition-colors">
              I am 18 years or older and agree to access adult content. I understand this grants access to premium autonomous units designed for adult entertainment.
            </span>
          </label>
        </div>

        <div className="flex space-x-3">
          <button
            onClick={onClose}
            className="flex-1 bg-slate-700/50 hover:bg-slate-600/50 text-gray-300 py-3 rounded-lg font-mono transition-all border border-gray-600/50"
          >
            ABORT
          </button>
          <button
            onClick={onVerify}
            disabled={!agreed}
            className={`flex-1 py-3 rounded-lg font-mono transition-all flex items-center justify-center space-x-2 ${
              agreed
                ? 'bg-gradient-to-r from-pink-600 to-red-600 hover:from-pink-700 hover:to-red-700 text-white border border-pink-500/50 shadow-lg shadow-pink-500/20'
                : 'bg-gray-700/50 text-gray-500 cursor-not-allowed border border-gray-600/50'
            }`}
          >
            <Zap className="h-4 w-4" />
            <span>VERIFY & ACCESS</span>
          </button>
        </div>
      </div>
    </div>
  );
};