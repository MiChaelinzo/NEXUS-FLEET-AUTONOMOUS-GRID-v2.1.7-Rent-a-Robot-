import React from 'react';
import { RentalPlan } from '../types';
import { Check, Crown, Shield, Zap, Cpu, Eye, Star } from 'lucide-react';

interface PricingSectionProps {
  plans: RentalPlan[];
  showAdultContent: boolean;
  onSubscribe: (planId: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  plans,
  showAdultContent,
  onSubscribe
}) => {
  const filteredPlans = plans.filter(plan => 
    showAdultContent || plan.id !== 'adult'
  );

  const handleSubscribeClick = (planId: string) => {
    console.log('Subscribe clicked for plan:', planId);
    onSubscribe(planId);
  };

  const getPlanIcon = (planId: string) => {
    switch (planId) {
      case 'basic': return <Zap className="h-5 w-5" />;
      case 'pro': return <Cpu className="h-5 w-5" />;
      case 'enterprise': return <Crown className="h-5 w-5" />;
      case 'adult': return <Eye className="h-5 w-5" />;
      default: return <Star className="h-5 w-5" />;
    }
  };

  const getPlanGradient = (planId: string, popular?: boolean) => {
    if (popular) return 'from-purple-600/20 to-cyan-600/20 border-purple-500/50';
    switch (planId) {
      case 'basic': return 'from-slate-800/50 to-slate-900/50 border-gray-600/30';
      case 'pro': return 'from-purple-600/20 to-cyan-600/20 border-purple-500/30';
      case 'enterprise': return 'from-yellow-600/20 to-orange-600/20 border-yellow-500/30';
      case 'adult': return 'from-pink-600/20 to-red-600/20 border-pink-500/30';
      default: return 'from-slate-800/50 to-slate-900/50 border-gray-600/30';
    }
  };

  return (
    <div className="bg-gradient-to-b from-slate-900/50 to-purple-900/20 py-16 backdrop-blur-sm">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4 font-mono">
            REVENUECAT POWERED PLANS
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto font-mono">
            Powered by RevenueCat for Shipaton 2025. Select your subscription tier to unlock autonomous fleet capabilities.
          </p>
          <div className="mt-4 flex items-center justify-center space-x-2">
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
            <span className="text-cyan-400 font-mono text-sm">REVENUECAT INTEGRATION</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredPlans.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-gradient-to-br ${getPlanGradient(plan.id, plan.popular)} rounded-2xl p-6 border backdrop-blur-sm transition-all duration-300 hover:shadow-xl group ${
                plan.popular ? 'transform scale-105 shadow-lg shadow-purple-500/20' : 'hover:border-cyan-500/50'
              } ${plan.id === 'adult' ? 'hover:shadow-pink-500/20' : ''}`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-purple-600 to-cyan-600 text-white px-4 py-2 rounded-full text-sm font-mono flex items-center space-x-2 border border-purple-500/50 shadow-lg shadow-purple-500/20">
                    <Crown className="h-4 w-4" />
                    <span>MOST POPULAR</span>
                  </div>
                </div>
              )}

              {/* Adult Badge */}
              {plan.id === 'adult' && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-pink-600 to-red-600 text-white px-4 py-2 rounded-full text-sm font-mono flex items-center space-x-2 border border-pink-500/50 shadow-lg shadow-pink-500/20">
                    <Shield className="h-4 w-4" />
                    <span>ADULT TIER</span>
                  </div>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-6">
                <div className="flex items-center justify-center mb-3">
                  <div className={`p-3 rounded-lg ${
                    plan.popular ? 'bg-gradient-to-r from-purple-500 to-cyan-500' :
                    plan.id === 'adult' ? 'bg-gradient-to-r from-pink-500 to-red-500' :
                    'bg-gradient-to-r from-gray-600 to-gray-700'
                  }`}>
                    {getPlanIcon(plan.id)}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2 font-mono uppercase">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-white font-mono">{plan.price}</span>
                  <span className="text-gray-400 font-mono">/{plan.duration.toLowerCase()}</span>
                </div>
                <div className="text-xs text-gray-400 font-mono uppercase tracking-wider">
                  {plan.id === 'adult' ? 'Premium Adult Access' : 'Standard Grid Access'}
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <div className={`p-1 rounded-full ${
                      plan.popular ? 'bg-purple-500/20' :
                      plan.id === 'adult' ? 'bg-pink-500/20' :
                      'bg-green-500/20'
                    }`}>
                      <Check className={`h-3 w-3 ${
                        plan.popular ? 'text-purple-400' :
                        plan.id === 'adult' ? 'text-pink-400' :
                        'text-green-400'
                      }`} />
                    </div>
                    <span className="text-gray-300 font-mono text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                onClick={() => handleSubscribeClick(plan.id)}
                className={`w-full py-4 rounded-lg font-mono transition-all transform hover:scale-105 flex items-center justify-center space-x-2 border ${
                  plan.popular
                    ? 'bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white border-purple-500/50 shadow-lg shadow-purple-500/20'
                    : plan.id === 'adult'
                    ? 'bg-gradient-to-r from-pink-600 to-red-600 hover:from-pink-700 hover:to-red-700 text-white border-pink-500/50 shadow-lg shadow-pink-500/20'
                    : 'bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-600 hover:to-slate-700 text-white border-gray-600/50'
                }`}
              >
                <Zap className="h-4 w-4" />
                <span>INITIALIZE ACCESS</span>
              </button>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <div className="bg-gradient-to-r from-slate-800/50 to-purple-800/20 border border-cyan-500/30 rounded-xl p-6 backdrop-blur-sm">
            <p className="text-cyan-300 font-mono mb-2">⚡ NEURAL GRID GUARANTEE</p>
            <p className="text-gray-300 font-mono text-sm">
              All plans include quantum-encrypted transactions, 24/7 AI support, and instant fleet deployment capabilities.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};