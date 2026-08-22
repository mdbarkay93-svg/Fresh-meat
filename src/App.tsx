import React, { useState, useMemo } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Banner } from './components/Banner';
import { ProductCard } from './components/ProductCard';
import { CutCustomizationModal } from './components/CutCustomizationModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderTrackingView } from './components/OrderTrackingView';
import { ReviewModal } from './components/ReviewsSection';
import { FreshnessAssurance } from './components/FreshnessAssurance';
import { AdminControlPanel } from './components/AdminControlPanel';
import { SideMenuDrawer } from './components/SideMenuDrawer';
import { ProfileModal } from './components/ProfileModal';
import { BottomNavigation } from './components/BottomNavigation';
import { MeatCategory, CutType } from './types';
import { 
  Search, 
  Filter, 
  Clock, 
  ShieldCheck, 
  Star, 
  ShoppingBag,
  ArrowRight,
  Store,
  CheckCircle2,
  Sparkles,
  UtensilsCrossed,
  User
} from 'lucide-react';

const MainAppContent: React.FC = () => {
  const { 
    activeTab, 
    setActiveTab, 
    searchQuery, 
    setSearchQuery, 
    selectedCategory, 
    setSelectedCategory, 
    products,
    activeOrder,
    cartCount,
    setIsCartOpen,
    setIsStoreControlOpen,
    storeSettings,
    language, 
    t 
  } = useApp();

  const [selectedCutFilter, setSelectedCutFilter] = useState<'all' | 'curry' | 'biryani' | 'boneless' | 'chaap_nalli' | 'special_organ'>('all');
  const [boneFilter, setBoneFilter] = useState<'all' | 'bone_in' | 'boneless'>('all');
  const [sortOption, setSortOption] = useState<'popular' | 'price_low' | 'price_high'>('popular');

  // Side 3-dot drawer & bottom profile modal state
  const [isSideMenuOpen, setIsSideMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const meatCategories: { key: 'all' | MeatCategory; label: string; labelHi: string; icon: string; countLabel: string }[] = [
    { key: 'all', label: 'All Cuts (Chicken & Mutton)', labelHi: 'सभी कट्स (चिकन व मटन)', icon: '🥩', countLabel: '15+ Cuts' },
    { key: 'chicken', label: 'Fresh Farm Chicken', labelHi: 'ताज़ा फार्म चिकन', icon: '🍗', countLabel: 'Tender & Clean' },
    { key: 'mutton', label: 'Fresh Goat Mutton', labelHi: 'ताज़ा बकरा मटन', icon: '🍖', countLabel: 'Young Goat' },
  ];

  const cutFilters = [
    { key: 'all', label: 'All Cuts', labelHi: 'सभी कट्स' },
    { key: 'curry', label: '🍲 Curry Cuts', labelHi: '🍲 करी कट' },
    { key: 'biryani', label: '🥘 Biryani Cuts (with Nalli)', labelHi: '🥘 बिरयानी कट' },
    { key: 'boneless', label: '⚡ 100% Boneless / Fillet', labelHi: '⚡ बोनलेस' },
    { key: 'chaap_nalli', label: '🍖 Chaap & Nalli Nihari', labelHi: '🍖 चाप व नल्ली' },
    { key: 'special_organ', label: '🔪 Keema, Kaleji & Paya', labelHi: '🔪 कीमा, कलेजी, पाया' },
  ];

  // Supercharged search & filter logic
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // Category filter
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }

      // Cut type filter
      if (selectedCutFilter !== 'all') {
        if (selectedCutFilter === 'curry' && product.cutType !== 'curry_cut') return false;
        if (selectedCutFilter === 'biryani' && product.cutType !== 'biryani_cut') return false;
        if (selectedCutFilter === 'boneless' && product.boneType !== 'boneless' && product.cutType !== 'boneless') return false;
        if (selectedCutFilter === 'chaap_nalli' && product.cutType !== 'chops' && product.cutType !== 'nihari_nalli') return false;
        if (selectedCutFilter === 'special_organ' && product.cutType !== 'keema' && product.cutType !== 'liver_special' && product.cutType !== 'paya_soup') return false;
      }

      // Bone filter
      if (boneFilter !== 'all') {
        if (boneFilter === 'boneless' && product.boneType !== 'boneless') return false;
        if (boneFilter === 'bone_in' && product.boneType !== 'bone_in' && product.boneType !== 'mixed') return false;
      }

      // Advanced Search matching
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = product.name.toLowerCase().includes(q) || product.nameHi.toLowerCase().includes(q);
        const matchesTagline = product.tagline.toLowerCase().includes(q) || product.taglineHi.toLowerCase().includes(q);
        const matchesDesc = product.description.toLowerCase().includes(q) || product.descriptionHi.toLowerCase().includes(q);
        const matchesCategory = product.category.toLowerCase().includes(q);
        const matchesSynonyms = product.synonyms?.some(syn => syn.toLowerCase().includes(q));
        const matchesCut = product.cutOptions?.some(c => c.name.toLowerCase().includes(q) || c.nameHi.toLowerCase().includes(q));
        const matchesCooking = product.cookingBestFor?.some(c => c.toLowerCase().includes(q)) || product.cookingBestForHi?.some(c => c.toLowerCase().includes(q));

        // Hinglish & common slang mapping
        let matchHinglish = false;
        if (q.includes('murg') || q.includes('chick') || q.includes('kukkad')) matchHinglish = product.category === 'chicken';
        if (q.includes('bakr') || q.includes('mutt') || q.includes('goat') || q.includes('gosht') || q.includes('khasi')) matchHinglish = product.category === 'mutton';
        if (q.includes('chaap') || q.includes('chop') || q.includes('pasli') || q.includes('rib')) matchHinglish = product.cutType === 'chops';
        if (q.includes('leg') || q.includes('tang') || q.includes('drum')) matchHinglish = product.cutType === 'drumsticks';
        if (q.includes('nalli') || q.includes('nihari') || q.includes('marrow') || q.includes('shank')) matchHinglish = product.cutType === 'nihari_nalli';
        if (q.includes('keema') || q.includes('mince') || q.includes('qeema')) matchHinglish = product.cutType === 'keema';
        if (q.includes('kaleji') || q.includes('liver') || q.includes('pota')) matchHinglish = product.cutType === 'liver_special';
        if (q.includes('paya') || q.includes('khur') || q.includes('soup') || q.includes('trotters')) matchHinglish = product.cutType === 'paya_soup';
        if (q.includes('breast') || q.includes('seena') || q.includes('boneless') || q.includes('fillet')) matchHinglish = product.boneType === 'boneless';

        if (!matchesName && !matchesTagline && !matchesDesc && !matchesCategory && !matchesSynonyms && !matchesCut && !matchesCooking && !matchHinglish) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortOption === 'price_low') return a.price - b.price;
      if (sortOption === 'price_high') return b.price - a.price;
      return b.rating - a.rating; // default popular
    });
  }, [products, selectedCategory, selectedCutFilter, boneFilter, searchQuery, sortOption]);

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col font-sans selection:bg-red-600 selection:text-white pb-20 sm:pb-12">
      {/* Top Navigation */}
      <Navbar 
        onOpenSideMenu={() => setIsSideMenuOpen(true)} 
        onOpenProfile={() => setIsProfileOpen(true)}
      />

      {/* Main Body Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* Centered Active Order Banner (Only when order is in progress and on home tab) */}
        {activeOrder && activeOrder.status !== 'delivered' && activeTab !== 'tracking' && (
          <div 
            onClick={() => setActiveTab('tracking')}
            className="max-w-3xl mx-auto bg-stone-900 border-2 border-red-500/60 p-3.5 sm:p-4 rounded-2xl shadow-xl flex items-center justify-between cursor-pointer hover:border-red-400 transition-all group"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-amber-600 text-white flex items-center justify-center font-bold text-base shadow-md group-hover:scale-105 transition-transform">
                🛵
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-white text-xs sm:text-sm">
                    {t('Live Meat Delivery in Progress', 'लाइव मीट डिलीवरी जारी है')}
                  </span>
                  <span className="text-[10px] bg-red-600 text-white px-2 py-0.5 rounded-full font-mono font-bold uppercase animate-pulse">
                    {activeOrder.status.replace(/_/g, ' ')}
                  </span>
                </div>
                <p className="text-[11px] text-stone-300">
                  {t(
                    `Insulated Cold Pack (~${activeOrder.deliveryPartner?.temperatureReading || '2.4°C'}) • ETA: ~${activeOrder.deliveryPartner?.estimatedMinutesRemaining || 12} mins`,
                    `कोल्ड पैक (~${activeOrder.deliveryPartner?.temperatureReading || '2.4°C'}) • पहुंचने का समय: ~${activeOrder.deliveryPartner?.estimatedMinutesRemaining || 12} मिनट`
                  )}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-1 text-xs text-amber-400 font-bold bg-stone-950/80 px-3 py-1.5 rounded-xl border border-amber-500/30">
              <span>{t('Track Live', 'लाइव ट्रैक')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        )}

        {/* TAB 1: HOME (BROWSE CHICKEN & MUTTON CATALOG) */}
        {activeTab === 'home' && (
          <div className="space-y-6">
            
            {/* Clean Hero with 3-Step Guide */}
            <Banner />

            {/* STEP 1: CHOOSE MEAT CATEGORY (Clean, Prominent Cards) */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] uppercase font-mono font-extrabold text-red-400 tracking-wider">
                    {t('STEP 1 OF 2: CHOOSE MEAT TYPE', 'स्टेप 1: मीट का प्रकार चुनें')}
                  </span>
                  <h2 className="text-lg sm:text-xl font-bold text-white font-serif">
                    {t('Select Chicken or Mutton', 'चिकन या बकरा मटन चुनें')}
                  </h2>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setIsProfileOpen(true)}
                    className="hidden sm:flex items-center space-x-1.5 bg-stone-900 hover:bg-stone-800 text-stone-300 border border-stone-800 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                  >
                    <User className="w-3.5 h-3.5 text-red-400" />
                    <span>{t('My Profile', 'प्रोफाइल')}</span>
                  </button>
                  <button
                    onClick={() => setIsStoreControlOpen(true)}
                    className="hidden sm:flex items-center space-x-1.5 bg-stone-900 hover:bg-stone-800 text-stone-300 border border-stone-800 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                  >
                    <Store className="w-3.5 h-3.5 text-amber-400" />
                    <span>{t('Store Control', 'दुकानदार कंट्रोल')}</span>
                  </button>
                </div>
              </div>

              {/* 3 Meat Choice Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {meatCategories.map(cat => {
                  const isSelected = selectedCategory === cat.key;
                  return (
                    <button
                      key={cat.key}
                      id={`category-btn-${cat.key}`}
                      onClick={() => {
                        setSelectedCategory(cat.key);
                        setSelectedCutFilter('all');
                      }}
                      className={`p-3.5 rounded-2xl text-left transition-all border cursor-pointer flex items-center justify-between ${
                        isSelected
                          ? 'bg-red-950/60 border-red-500 shadow-md shadow-red-950/60 ring-1 ring-red-500'
                          : 'bg-stone-900/80 hover:bg-stone-900 border-stone-800 hover:border-stone-700 text-stone-300'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{cat.icon}</span>
                        <div>
                          <h3 className="font-bold text-sm text-white">
                            {language === 'hi' ? cat.labelHi : cat.label}
                          </h3>
                          <span className="text-[11px] text-stone-400 block font-mono">
                            {cat.countLabel}
                          </span>
                        </div>
                      </div>
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                        isSelected ? 'bg-red-600 border-red-500 text-white' : 'border-stone-700'
                      }`}>
                        {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* STEP 2: CHOOSE CUT & BUTCHERY STYLE */}
            <div className="space-y-3 pt-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] uppercase font-mono font-extrabold text-amber-400 tracking-wider">
                    {t('STEP 2: CHOOSE YOUR CUT & QUANTITY', 'स्टेप 2: कट और मात्रा चुनें')}
                  </span>
                  <h3 className="text-base font-bold text-white">
                    {selectedCategory === 'chicken' 
                      ? t('Fresh Chicken Cuts', 'ताज़ा चिकन कट्स') 
                      : selectedCategory === 'mutton' 
                      ? t('Fresh Goat Mutton Cuts', 'ताज़ा बकरा मटन कट्स') 
                      : t('All Fresh Meat Cuts', 'सभी ताज़ा मीट कट्स')}
                    <span className="text-xs text-stone-400 font-normal ml-2">({filteredProducts.length} items)</span>
                  </h3>
                </div>

                <div className="flex items-center space-x-2 text-xs">
                  <select
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value as any)}
                    className="bg-stone-900 border border-stone-700 text-stone-200 rounded-xl px-2.5 py-1 text-xs focus:outline-none focus:border-red-500 cursor-pointer"
                  >
                    <option value="popular">{t('Top Rated / Popular', 'लोकप्रिय')}</option>
                    <option value="price_low">{t('Price: Low to High', 'कीमत: कम से ज्यादा')}</option>
                    <option value="price_high">{t('Price: High to Low', 'कीमत: ज्यादा से कम')}</option>
                  </select>
                </div>
              </div>

              {/* Clean Quick Cut Filter Chips */}
              <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none text-xs">
                {cutFilters.map(filter => {
                  const isSelected = selectedCutFilter === filter.key;
                  return (
                    <button
                      key={filter.key}
                      onClick={() => setSelectedCutFilter(filter.key as any)}
                      className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition-all border cursor-pointer font-medium text-xs ${
                        isSelected
                          ? 'bg-stone-100 text-stone-950 border-white font-bold shadow-sm'
                          : 'bg-stone-900/80 hover:bg-stone-800 text-stone-300 border-stone-800'
                      }`}
                    >
                      {language === 'hi' ? filter.labelHi : filter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length === 0 ? (
              <div className="bg-stone-900 border border-stone-800 rounded-3xl p-8 text-center space-y-3">
                <Search className="w-8 h-8 text-stone-500 mx-auto" />
                <h4 className="font-bold text-white text-sm">{t('No Meat Cuts Found', 'कोई कट नहीं मिला')}</h4>
                <p className="text-xs text-stone-400">
                  {t('Try clearing filters or search term.', 'कृपया फ़िल्टर हटाएं या दूसरा शब्द खोजें।')}
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                    setSelectedCutFilter('all');
                    setBoneFilter('all');
                  }}
                  className="bg-red-600 hover:bg-red-500 text-white font-bold text-xs px-4 py-2 rounded-xl cursor-pointer"
                >
                  {t('Show All Cuts', 'सभी कट्स देखें')}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}

            {/* Freshness & Quality Assurance Section */}
            <FreshnessAssurance />

          </div>
        )}

        {/* TAB 2: LIVE ORDER TRACKING (CENTERED SCREEN) */}
        {activeTab === 'tracking' && (
          <OrderTrackingView />
        )}

      </main>

      {/* Footer */}
      <footer className="bg-stone-950 border-t border-stone-900 mt-12 py-8 text-xs text-stone-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">🥩</span>
              <span className="text-base font-extrabold text-white font-serif">TazaMeat Express</span>
            </div>
            <p className="text-stone-400 text-xs leading-relaxed">
              100% Halal certified, RO washed, pure fresh chicken and goat mutton cut only post-order.
            </p>
            <p className="text-amber-400 font-mono text-[11px]">FSSAI Lic: 11223344556677</p>
          </div>

          <div>
            <h4 className="font-bold text-white mb-2 text-xs uppercase tracking-wider">Fresh Meat Categories</h4>
            <ul className="space-y-1.5 text-stone-400">
              <li><button onClick={() => { setActiveTab('home'); setSelectedCategory('mutton'); }} className="hover:text-red-400">Fresh Goat Mutton (बकरा मटन)</button></li>
              <li><button onClick={() => { setActiveTab('home'); setSelectedCategory('chicken'); }} className="hover:text-red-400">Tender Farm Chicken (फार्म चिकन)</button></li>
              <li><button onClick={() => { setActiveTab('home'); setSelectedCategory('all'); }} className="hover:text-red-400">Dum Biryani & Curry Cuts</button></li>
              <li><button onClick={() => { setIsStoreControlOpen(true); }} className="text-amber-400 font-bold hover:underline flex items-center space-x-1"><span>🏪 Store Owner Control Panel</span></button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-2 text-xs uppercase tracking-wider">Customer Help & Menu</h4>
            <ul className="space-y-1.5 text-stone-400">
              <li><button onClick={() => setIsSideMenuOpen(true)} className="hover:text-amber-400">⭐ Customer Reviews & Ratings (4.9★)</button></li>
              <li><button onClick={() => setIsProfileOpen(true)} className="hover:text-amber-400">👤 Manage Profile & Saved Addresses</button></li>
              <li><button onClick={() => setIsSideMenuOpen(true)} className="hover:text-amber-400">🛡️ 100% Halal & Cold Chain Guarantee</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-2 text-xs uppercase tracking-wider">Express Delivery Hub</h4>
            <p className="text-stone-400 text-xs">Delivering in 30-40 mins in insulated cold bags (0°C to 4°C).</p>
            <div className="mt-2.5 bg-stone-900 p-2.5 rounded-xl border border-stone-800 text-stone-300">
              <span className="text-emerald-400 font-bold block text-[11px]">⚡ Payment Modes:</span>
              <span className="text-[10px] text-stone-400">UPI (GPay / PhonePe / Paytm), Cards & Cash on Delivery.</span>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 mt-6 border-t border-stone-900 flex flex-col sm:flex-row items-center justify-between text-stone-500 gap-2">
          <span>© {new Date().getFullYear()} TazaMeat Express. Pure Fresh Chicken & Mutton.</span>
          <button onClick={() => setIsStoreControlOpen(true)} className="hover:text-amber-400 transition-colors">
            Butcher & Store Portal ⚙️
          </button>
        </div>
      </footer>

      {/* FIXED BOTTOM NAVIGATION BAR WITH PROFILE CHECK */}
      <BottomNavigation onOpenProfile={() => setIsProfileOpen(true)} />

      {/* ALL OVERLAY MODALS & DRAWERS */}
      <SideMenuDrawer isOpen={isSideMenuOpen} onClose={() => setIsSideMenuOpen(false)} />
      <ProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />
      <CutCustomizationModal />
      <ProductDetailModal />
      <CartDrawer />
      <CheckoutModal />
      <ReviewModal />
      <AdminControlPanel />

    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}


