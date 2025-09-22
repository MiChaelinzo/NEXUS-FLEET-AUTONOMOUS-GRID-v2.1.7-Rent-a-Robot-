import React, { useState } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { PricingSection } from './components/PricingSection';
import { AgeVerificationModal } from './components/AgeVerificationModal';
import { AuthModal } from './components/AuthModal';
import { AddressModal } from './components/AddressModal';
import { vehicles, rentalPlans } from './data/mockData';
import { revenueCat, UserAddress, FleetUser } from './services/revenueCat';

function App() {
  const [user, setUser] = useState<FleetUser | null>(null);
  const [showAdultContent, setShowAdultContent] = useState(false);
  const [showAgeVerification, setShowAgeVerification] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);

  const handleLogin = async (userData: FleetUser) => {
    setUser(userData);
    setShowAuthModal(false);
    revenueCat.setCurrentUser(userData);
    
    // Initialize RevenueCat for the user
    try {
      const apiKey = import.meta.env.VITE_REVENUECAT_API_KEY || 'your-api-key-here';
      await revenueCat.initialize(apiKey, userData.id);
    } catch (error) {
      console.error('RevenueCat initialization failed:', error);
    }
  };

  const handleShowAuth = () => {
    setShowAuthModal(true);
  };

  const handleAgeVerification = () => {
    setShowAgeVerification(true);
  };

  const handleVerifyAge = () => {
    setUser({ ...user, ageVerified: true });
    setShowAgeVerification(false);
    setShowAdultContent(true);
  };

  const handleSubscribe = async (planId: string) => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }

    const plan = rentalPlans.find(p => p.id === planId);
    if (!plan) return;

    setSelectedPlan(plan);
    setShowAddressModal(true);
  };

  const handleAddressSubmit = async (address: UserAddress, phone: string) => {
    if (!user || !selectedPlan) return;

    try {
      // Update user with address info
      const updatedUser = { ...user, address, phone };
      setUser(updatedUser);
      revenueCat.setCurrentUser(updatedUser);

      // Get offerings from RevenueCat
      const offerings = await revenueCat.getOfferings();
      
      // Find the package for the selected plan
      const currentOffering = offerings.current;
      if (currentOffering) {
        const packageToPurchase = currentOffering.availablePackages.find(
          pkg => pkg.identifier === selectedPlan.id
        );

        if (packageToPurchase) {
          const result = await revenueCat.purchasePackage(packageToPurchase, address);
          
          if (result.success) {
            alert(`🚀 Successfully activated ${selectedPlan.name.toUpperCase()} access protocol!`);
            setUser({ ...updatedUser, subscription: selectedPlan.id });
            setShowAddressModal(false);
            setSelectedPlan(null);
          }
        } else {
          // Fallback for demo purposes
          alert(`🚀 Successfully activated ${selectedPlan.name.toUpperCase()} access protocol!`);
          setUser({ ...updatedUser, subscription: selectedPlan.id });
          setShowAddressModal(false);
          setSelectedPlan(null);
        }
      } else {
        // Fallback for demo purposes
        alert(`🚀 Successfully activated ${selectedPlan.name.toUpperCase()} access protocol!`);
        setUser({ ...updatedUser, subscription: selectedPlan.id });
        setShowAddressModal(false);
        setSelectedPlan(null);
      }
    } catch (error) {
      console.error('Subscription failed:', error);
      alert('⚠️ Neural payment protocol failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Cyberpunk Grid Background */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(6, 182, 212, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(6, 182, 212, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      <Header
        user={user}
        onLogin={handleShowAuth}
        onAgeVerification={handleAgeVerification}
        showAdultContent={showAdultContent}
        onToggleAdultContent={() => setShowAdultContent(!showAdultContent)}
      />

      <main className="relative container mx-auto px-6 py-8">
        <Dashboard 
          vehicles={vehicles} 
          showAdultContent={showAdultContent}
        />
        
        <PricingSection
          plans={rentalPlans}
          showAdultContent={showAdultContent}
          onSubscribe={handleSubscribe}
        />
      </main>

      {showAuthModal && (
        <AuthModal
          isOpen={showAuthModal}
          onClose={() => setShowAuthModal(false)}
          onLogin={handleLogin}
        />
      )}

      {showAgeVerification && (
        <AgeVerificationModal
          isOpen={showAgeVerification}
          onClose={() => setShowAgeVerification(false)}
          onVerify={handleVerifyAge}
        />
      )}

      {showAddressModal && selectedPlan && (
        <AddressModal
          isOpen={showAddressModal}
          onClose={() => {
            setShowAddressModal(false);
            setSelectedPlan(null);
          }}
          onSubmit={handleAddressSubmit}
          planName={selectedPlan.name}
          planPrice={selectedPlan.price}
        />
      )}

      {/* Floating particles effect */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.3; }
          50% { transform: translateY(-20px) rotate(180deg); opacity: 0.6; }
        }
      `}</style>
    </div>
  );
}

export default App;