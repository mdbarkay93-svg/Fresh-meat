import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Store, 
  ShoppingBag, 
  Navigation, 
  User, 
  Clock, 
  CheckCircle2,
  Flame,
  Receipt
} from 'lucide-react';

interface BottomNavigationProps {
  onOpenProfile: () => void;
}

export const BottomNavigation: React.FC<BottomNavigationProps> = ({ onOpenProfile }) => {
  const { 
    activeTab, 
    setActiveTab, 
    cartCount, 
    cartSubtotal,
    setIsCartOpen, 
    activeOrder, 
    orders,
    t 
  } = useApp();

  const hasLiveOrder = activeOrder && activeOrder.status !== 'delivered';

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-stone-900/95 backdrop-blur-md border-t border-stone-800 text-stone-300 shadow-2xl py-1.5 px-3">
      <div className="max-w-md mx-auto flex items-center justify-around">
        
        {/* 1. HOME / CATALOG */}
        <button
          id="bottom-nav-home-btn"
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all cursor-pointer ${
            activeTab === 'home' 
              ? 'text-red-500 font-bold scale-105' 
              : 'text-stone-400 hover:text-stone-200'
          }`}
        >
          <div className="relative">
            <Flame className={`w-5 h-5 ${activeTab === 'home' ? 'text-red-500 fill-red-500/20' : ''}`} />
          </div>
          <span className="text-[10px] mt-1 tracking-tight">{t('Meat Cuts', 'मीट कट्स')}</span>
        </button>

        {/* 2. CART */}
        <button
          id="bottom-nav-cart-btn"
          onClick={() => setIsCartOpen(true)}
          className="flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all text-stone-400 hover:text-stone-200 cursor-pointer relative"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5 text-stone-300" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-red-600 text-white text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center shadow-md animate-scaleIn">
                {cartCount}
              </span>
            )}
          </div>
          <span className="text-[10px] mt-1 font-mono">
            {cartCount > 0 ? `₹${cartSubtotal}` : t('Cart', 'थैला')}
          </span>
        </button>

        {/* 3. LIVE ORDER / TRACKING (Highlighted when order active) */}
        <button
          id="bottom-nav-orders-btn"
          onClick={() => setActiveTab('tracking')}
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all cursor-pointer relative ${
            activeTab === 'tracking' 
              ? 'text-red-500 font-bold scale-105' 
              : hasLiveOrder 
              ? 'text-amber-400 font-bold' 
              : 'text-stone-400 hover:text-stone-200'
          }`}
        >
          <div className="relative">
            <Navigation className={`w-5 h-5 ${hasLiveOrder ? 'text-emerald-400 animate-pulse' : ''}`} />
            {hasLiveOrder && (
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
            )}
          </div>
          <span className="text-[10px] mt-1">
            {hasLiveOrder ? t('Live Order 🛵', 'लाइव ऑर्डर 🛵') : t('My Order', 'ऑर्डर')}
          </span>
        </button>

        {/* 4. USER PROFILE CHECKER (Bottom profile check) */}
        <button
          id="bottom-nav-profile-btn"
          onClick={onOpenProfile}
          className="flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all text-stone-400 hover:text-amber-400 cursor-pointer group"
        >
          <div className="w-6 h-6 rounded-full bg-stone-800 border border-stone-700 group-hover:border-amber-500 flex items-center justify-center text-stone-300 group-hover:text-amber-400 transition-colors">
            <User className="w-3.5 h-3.5" />
          </div>
          <span className="text-[10px] mt-1 group-hover:text-white">{t('Profile', 'प्रोफाइल')}</span>
        </button>

      </div>
    </div>
  );
};
