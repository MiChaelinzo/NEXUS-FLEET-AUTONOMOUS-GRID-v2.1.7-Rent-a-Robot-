import React from 'react';
import { Bot, Shield, User, Zap, Eye } from 'lucide-react';

interface HeaderProps {
  user: any;
  onLogin: () => void;
  onAgeVerification: () => void;
  showAdultContent: boolean;
  onToggleAdultContent: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  user,
  onLogin,
  onAgeVerification,
  showAdultContent,
  onToggleAdultContent
}) => {
  return (
    <header className="bg-slate-900/95 backdrop-blur-sm border-b border-cyan-500/20 sticky top-0 z-40">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Bot className="h-10 w-10 text-cyan-400" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                FLEETBOT PRO
              </h1>
              <p className="text-xs text-cyan-300/70">SHIPATON 2025 • v3.0.1</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#dashboard" className="text-gray-300 hover:text-cyan-400 transition-colors">
              DASHBOARD
            </a>
            <a href="#fleet" className="text-gray-300 hover:text-cyan-400 transition-colors">
              FLEET
            </a>
            <a href="#analytics" className="text-gray-300 hover:text-cyan-400 transition-colors">
              NEURAL NET
            </a>
            <a href="#pricing" className="text-gray-300 hover:text-cyan-400 transition-colors">
              CREDITS
            </a>
          </nav>

          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <div className="flex items-center space-x-3 bg-slate-800/50 border border-cyan-500/30 rounded-lg px-4 py-2">
                  <User className="h-5 w-5 text-cyan-400" />
                  <div>
                    <p className="text-sm text-cyan-300">{user.firstName} {user.lastName}</p>
                    <p className="text-xs text-gray-400">{user.email}</p>
                  </div>
                </div>
                
                {user.ageVerified && (
                  <button
                    onClick={onToggleAdultContent}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm transition-all ${
                      showAdultContent
                        ? 'bg-gradient-to-r from-pink-600 to-red-600 border border-pink-500/50'
                        : 'bg-slate-800/50 border border-gray-600/50 hover:border-pink-500/50'
                    }`}
                  >
                    <Eye className="h-4 w-4" />
                    <span>ADULT {showAdultContent ? 'ON' : 'OFF'}</span>
                  </button>
                )}
                
                {!user.ageVerified && (
                  <button
                    onClick={onAgeVerification}
                    className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 px-4 py-2 rounded-lg text-sm transition-all border border-orange-500/50"
                  >
                    <div className="flex items-center space-x-2">
                      <Shield className="h-4 w-4" />
                      <span>VERIFY AGE [18+]</span>
                    </div>
                  </button>
                )}
              </>
            ) : (
              <button
                onClick={onLogin}
                className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 px-6 py-3 rounded-lg transition-all border border-cyan-500/50"
              >
                <div className="flex items-center space-x-2">
                  <Zap className="h-5 w-5" />
                  <span>NEURAL LINK</span>
                </div>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};