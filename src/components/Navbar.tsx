import React, { useState, useRef, useEffect } from 'react';
import { 
  ShoppingBag, 
  MapPin, 
  Search, 
  Bell, 
  Navigation, 
  Languages, 
  Flame, 
  ChefHat, 
  Star, 
  ShieldCheck, 
  ChevronDown,
  X,
  Clock,
  Phone,
  Store,
  Sparkles,
  Check,
  Sliders,
  Plus,
  MoreVertical,
  User
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Product } from '../types';

interface NavbarProps {
  onOpenSideMenu?: () => void;
  onOpenProfile?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSideMenu, onOpenProfile }) => {
  const { 
    language, 
    setLanguage, 
    activeTab, 
    setActiveTab, 
    selectedCategory,
    setSelectedCategory,
    cartCount, 
    setIsCartOpen, 
    searchQuery, 
    setSearchQuery,
    products,
    addToCart,
    setActiveCutModalProduct,
    setActiveDetailProduct,
    selectedAddress,
    addresses,
    setSelectedAddress,
    notifications,
    isNotificationsOpen,
    setIsNotificationsOpen,
    markNotificationsAsRead,
    activeOrder,
    isStoreControlOpen,
    setIsStoreControlOpen,
    storeSettings,
    t
  } = useApp();

  const [isAddressDropdownOpen, setIsAddressDropdownOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const unreadNotifs = notifications.filter(n => !n.read).length;

  // Handle outside click for search suggestions dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Live matching products for dropdown
  const matchingSearchResults = React.useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase().trim();
    return products.filter(product => {
      const matchName = product.name.toLowerCase().includes(q) || product.nameHi.toLowerCase().includes(q);
      const matchTag = product.tagline.toLowerCase().includes(q) || product.taglineHi.toLowerCase().includes(q);
      const matchCategory = product.category.toLowerCase().includes(q);
      const matchSynonym = product.synonyms?.some(s => s.toLowerCase().includes(q));
      const matchCut = product.cutOptions?.some(c => c.name.toLowerCase().includes(q) || c.nameHi.toLowerCase().includes(q));
      const matchCooking = product.cookingBestFor?.some(c => c.toLowerCase().includes(q)) || product.cookingBestForHi?.some(c => c.toLowerCase().includes(q));

      // Hinglish synonym bridges
      let matchHinglish = false;
      if (q.includes('murg') || q.includes('chick') || q.includes('kukkad')) matchHinglish = product.category === 'chicken';
      if (q.includes('bakr') || q.includes('mutt') || q.includes('goat') || q.includes('gosht')) matchHinglish = product.category === 'mutton';
      if (q.includes('chaap') || q.includes('chop') || q.includes('pasli')) matchHinglish = product.cutType === 'chops';
      if (q.includes('leg') || q.includes('tang') || q.includes('drum')) matchHinglish = product.cutType === 'drumsticks';
      if (q.includes('nalli') || q.includes('nihari') || q.includes('marrow')) matchHinglish = product.cutType === 'nihari_nalli';
      if (q.includes('keema') || q.includes('mince') || q.includes('qeema')) matchHinglish = product.cutType === 'keema';
      if (q.includes('kaleji') || q.includes('liver') || q.includes('pota')) matchHinglish = product.cutType === 'liver_special';
      if (q.includes('paya') || q.includes('khur') || q.includes('soup')) matchHinglish = product.cutType === 'paya_soup';
      if (q.includes('seena') || q.includes('breast') || q.includes('boneless')) matchHinglish = product.boneType === 'boneless';

      return matchName || matchTag || matchCategory || matchSynonym || matchCut || matchCooking || matchHinglish;
    }).slice(0, 6);
  }, [searchQuery, products]);

  const quickSearchTags = [
    { label: '🍗 Chicken Leg Piece', labelHi: '🍗 लेग पीस', query: 'drumsticks' },
    { label: '🥩 Mutton Chaap', labelHi: '🥩 मटन चाप', query: 'chaap' },
    { label: '🥘 Biryani Cut (Nalli)', labelHi: '🥘 बिरयानी कट', query: 'biryani' },
    { label: '⚡ Boneless Breast', labelHi: '⚡ बोनलेस ब्रेस्ट', query: 'breast' },
    { label: '🍲 Nalli Nihari', labelHi: '🍲 नल्ली निहारी', query: 'nihari' },
    { label: '🔪 Fresh Keema', labelHi: '🔪 ताज़ा कीमा', query: 'keema' },
    { label: '🫀 Fresh Kaleji', labelHi: '🫀 ताज़ा कलेजी', query: 'kaleji' },
    { label: '🍲 Mutton Paya', labelHi: '🍲 मटन पाया', query: 'paya' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-stone-900 text-stone-100 shadow-md border-b border-stone-800">
      
      {/* Announcement notice if enabled by store owner */}
      {storeSettings.showAnnouncement && storeSettings.announcementTicker && (
        <div className="bg-gradient-to-r from-amber-600 via-red-600 to-amber-600 text-stone-950 font-bold text-[11px] sm:text-xs py-1 px-4 text-center overflow-hidden flex items-center justify-center space-x-2">
          <Sparkles className="w-3.5 h-3.5 flex-shrink-0 animate-spin" />
          <span className="truncate">{language === 'hi' ? storeSettings.announcementTickerHi || storeSettings.announcementTicker : storeSettings.announcementTicker}</span>
        </div>
      )}

      {/* Top micro bar for trust, store control, and language */}
      <div className="bg-red-950/90 text-red-200 text-xs px-4 py-1.5 border-b border-red-900/40">
        <div className="flex items-center space-x-3 max-w-7xl mx-auto w-full justify-between">
          <div className="flex items-center space-x-2">
            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-700 text-emerald-100 uppercase tracking-wider">
              100% Halal
            </span>
            <span className="hidden sm:inline text-stone-300">
              {t('Pure Fresh Mutton & Chicken • RO Washed & Cut Post-Order (0-4°C Chilled)', 'शुद्ध ताज़ा मटन व चिकन • आरओ पानी से धुलाई व ऑर्डर पर कटिंग (0-4°C चिल्ड)')}
            </span>
          </div>

          <div className="flex items-center space-x-3 sm:space-x-4">
            
            {/* Store Owner Control Trigger */}
            <button
              id="store-control-header-btn"
              onClick={() => setIsStoreControlOpen(true)}
              className="flex items-center space-x-1.5 text-amber-300 hover:text-amber-200 bg-stone-900/90 hover:bg-stone-800 px-2.5 py-0.5 rounded-lg border border-amber-500/40 cursor-pointer text-xs font-bold transition-all shadow-sm"
              title={t('Open Store Management & Stock Controls', 'दुकानदार कंट्रोल पैनल खोलें')}
            >
              <Store className="w-3.5 h-3.5 text-amber-400" />
              <span>{t('Store Control', 'दुकान कंट्रोल')}</span>
              <span className={`w-2 h-2 rounded-full ${storeSettings.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-red-500'}`} />
            </button>

            <div className="hidden md:flex items-center space-x-1 text-amber-300 font-medium">
              <Clock className="w-3.5 h-3.5" />
              <span>{t(`Express ~${storeSettings.expressDeliveryMinutes}m Delivery`, `~${storeSettings.expressDeliveryMinutes} मिनट डिलीवरी`)}</span>
            </div>
            
            <button
              id="lang-toggle-btn"
              onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
              className="flex items-center space-x-1 text-stone-200 hover:text-white bg-stone-800/80 px-2 py-0.5 rounded cursor-pointer border border-stone-700 hover:border-stone-500 transition-colors"
              title="Change Language"
            >
              <Languages className="w-3 h-3 text-amber-400" />
              <span className="font-semibold text-xs">{language === 'en' ? 'हिंदी' : 'English'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-3 md:gap-6">
          
          {/* Logo & Brand */}
          <div 
            id="brand-logo"
            onClick={() => { 
              setActiveTab('home'); 
              setSelectedCategory('all');
              setSearchQuery('');
            }} 
            className="flex items-center space-x-2.5 cursor-pointer select-none group flex-shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 via-red-700 to-amber-700 flex items-center justify-center shadow-lg shadow-red-950/60 border border-red-500/40 group-hover:scale-105 transition-transform">
              <Flame className="w-6 h-6 text-amber-200 fill-amber-300" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-extrabold text-xl tracking-tight text-white font-serif">
                  Taza<span className="text-red-500">Meat</span>
                </span>
                <span className="bg-red-600/30 text-red-400 text-[10px] font-bold px-1.5 py-0.5 rounded border border-red-500/30">
                  EXPRESS
                </span>
              </div>
              <p className="text-[11px] text-stone-400 font-medium tracking-wide">
                {t('Fresh Chicken & Mutton Only', 'केवल शुद्ध ताज़ा चिकन व मटन')}
              </p>
            </div>
          </div>

          {/* Location Picker */}
          <div className="relative hidden md:block flex-shrink-0">
            <button
              id="location-picker-btn"
              onClick={() => setIsAddressDropdownOpen(!isAddressDropdownOpen)}
              className="flex items-center space-x-2 bg-stone-800/80 hover:bg-stone-800 text-stone-200 px-3 py-1.5 rounded-lg border border-stone-700 text-xs transition-colors cursor-pointer"
            >
              <MapPin className="w-4 h-4 text-red-500 flex-shrink-0" />
              <div className="text-left">
                <div className="flex items-center space-x-1 font-semibold text-white">
                  <span>{selectedAddress?.tag === 'home' ? t('Home', 'घर') : selectedAddress?.tag === 'work' ? t('Office', 'दफ्तर') : t('Delivery Area', 'डिलीवरी स्थान')}</span>
                  <span className="text-[10px] text-emerald-400 font-mono">({selectedAddress?.pincode})</span>
                  <ChevronDown className="w-3 h-3 text-stone-400" />
                </div>
                <p className="text-[11px] text-stone-400 truncate max-w-[130px]">
                  {selectedAddress?.area}, {selectedAddress?.city}
                </p>
              </div>
            </button>

            {isAddressDropdownOpen && (
              <div className="absolute top-full left-0 mt-1 w-64 bg-stone-800 border border-stone-700 rounded-xl shadow-2xl p-2 z-50">
                <p className="text-xs font-semibold text-stone-400 px-2 py-1">
                  {t('Select Delivery Location', 'डिलीवरी पता चुनें')}
                </p>
                {addresses.map(addr => (
                  <div
                    key={addr.id}
                    onClick={() => {
                      setSelectedAddress(addr);
                      setIsAddressDropdownOpen(false);
                    }}
                    className={`p-2 rounded-lg cursor-pointer text-xs transition-colors ${
                      selectedAddress.id === addr.id ? 'bg-red-950/60 border border-red-700/60 text-white' : 'hover:bg-stone-700 text-stone-300'
                    }`}
                  >
                    <div className="flex items-center justify-between font-semibold">
                      <span>{addr.name} ({addr.tag.toUpperCase()})</span>
                      <span className="text-[10px] text-stone-400 font-mono">{addr.pincode}</span>
                    </div>
                    <p className="text-[11px] text-stone-400 truncate mt-0.5">{addr.street}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* SUPERCHARGED SEARCH BAR WITH INSTANT LIVE RESULTS */}
          <div ref={searchContainerRef} className="flex-1 max-w-lg relative">
            <div className="relative">
              <input
                id="main-search-input"
                type="text"
                value={searchQuery}
                onFocus={() => setIsSearchFocused(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsSearchFocused(true);
                  if (activeTab !== 'home') setActiveTab('home');
                }}
                placeholder={t('Search Chicken Breast, Mutton Biryani Cut, Chaap, Nalli...', 'चिकन ब्रेस्ट, मटन बिरयानी कट, चाप, नल्ली खोजें...')}
                className="w-full bg-stone-800/90 text-stone-100 placeholder-stone-400 text-xs sm:text-sm pl-9 pr-8 py-2 rounded-xl border border-stone-700 focus:border-red-500 focus:ring-1 focus:ring-red-500 focus:outline-none transition-all shadow-inner"
              />
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-2.5 text-stone-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* LIVE SEARCH DROPDOWN OVERLAY */}
            {isSearchFocused && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-stone-900 border border-stone-700 rounded-2xl shadow-2xl p-3 z-50 space-y-3 animate-fadeIn">
                
                {/* When User is Typing: Show Instant Results */}
                {searchQuery.trim().length > 0 ? (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px] text-stone-400 border-b border-stone-800 pb-1.5">
                      <span>{t('Matching Fresh Cuts', 'उपलब्ध ताज़ा कट्स')} ({matchingSearchResults.length})</span>
                      <span className="text-[10px] text-red-400 font-bold">{t('Fresh Delivery in 30m', '30 मिनट में डिलीवरी')}</span>
                    </div>

                    {matchingSearchResults.length === 0 ? (
                      <div className="p-4 text-center text-xs text-stone-400">
                        {t('No Chicken or Mutton cut matches "', 'कोई कट नहीं मिला "')}{searchQuery}{t('". Try searching "Mutton", "Biryani", "Leg", "Chaap", or "Boneless".', '"। कृपया "मटन", "बिरयानी", "लेग", "चाप", या "बोनलेस" से खोजें।')}
                      </div>
                    ) : (
                      <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
                        {matchingSearchResults.map(product => {
                          const inStock = product.inStock !== false;
                          return (
                            <div
                              key={product.id}
                              className="p-2 rounded-xl bg-stone-800/80 hover:bg-stone-800 border border-stone-700/60 flex items-center justify-between gap-2 transition-colors cursor-pointer"
                              onClick={() => {
                                setActiveDetailProduct(product);
                                setIsSearchFocused(false);
                              }}
                            >
                              <div className="flex items-center space-x-2.5">
                                <img
                                  src={product.imageUrl}
                                  alt={product.name}
                                  className="w-11 h-11 rounded-lg object-cover flex-shrink-0 border border-stone-700"
                                  referrerPolicy="no-referrer"
                                />
                                <div>
                                  <div className="flex items-center space-x-1.5">
                                    <span className={`text-[9px] font-bold uppercase px-1.5 py-0.2 rounded ${
                                      product.category === 'chicken' ? 'bg-amber-950 text-amber-300' : 'bg-red-950 text-red-300'
                                    }`}>
                                      {product.category === 'chicken' ? 'Chicken' : 'Mutton'}
                                    </span>
                                    <span className="text-[10px] text-stone-400 font-mono">{product.netWeightGrams}g</span>
                                    {!inStock && (
                                      <span className="text-[9px] bg-red-600 text-white px-1 rounded font-bold">Sold Out</span>
                                    )}
                                  </div>
                                  <h4 className="text-xs font-bold text-white leading-tight">
                                    {language === 'hi' ? product.nameHi : product.name}
                                  </h4>
                                  <span className="text-xs font-mono font-extrabold text-amber-400">₹{product.price}</span>
                                </div>
                              </div>

                              <div className="flex items-center space-x-1.5 flex-shrink-0">
                                {inStock ? (
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      if (product.cutOptions.length > 0) {
                                        setActiveCutModalProduct(product);
                                      } else {
                                        addToCart(product);
                                      }
                                      setIsSearchFocused(false);
                                    }}
                                    className="bg-red-600 hover:bg-red-500 text-white font-bold text-[11px] px-2.5 py-1 rounded-lg cursor-pointer flex items-center space-x-1"
                                  >
                                    <Plus className="w-3 h-3" />
                                    <span>{product.cutOptions.length > 0 ? t('Cut', 'कट') : t('Add', 'जोड़ें')}</span>
                                  </button>
                                ) : (
                                  <span className="text-[10px] text-red-400 font-bold px-2 py-1 bg-stone-900 rounded-lg">
                                    {t('Out of Stock', 'समाप्त')}
                                  </span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ) : (
                  // When Input is Empty: Show Quick Suggestion Chips
                  <div className="space-y-2">
                    <div className="text-[11px] text-stone-400 font-bold flex items-center space-x-1">
                      <Sparkles className="w-3 h-3 text-amber-400" />
                      <span>{t('Popular Chicken & Mutton Cuts:', 'लोकप्रिय चिकन व मटन कट्स:')}</span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {quickSearchTags.map(tag => (
                        <button
                          key={tag.query}
                          onClick={() => {
                            setSearchQuery(tag.query);
                            setIsSearchFocused(false);
                            setActiveTab('home');
                          }}
                          className="bg-stone-800 hover:bg-red-950 text-stone-300 hover:text-white border border-stone-700 hover:border-red-600/50 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer"
                        >
                          {language === 'hi' ? tag.labelHi : tag.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            )}
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* Live Active Order Status Pill */}
            {activeOrder && (
              <button
                id="live-tracking-nav-btn"
                onClick={() => setActiveTab('tracking')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  activeTab === 'tracking' 
                    ? 'bg-red-600 text-white border-red-500 shadow-md shadow-red-900/50' 
                    : 'bg-emerald-950/60 text-emerald-300 border-emerald-700/60 hover:bg-emerald-900/50 animate-pulse'
                }`}
              >
                <Navigation className="w-3.5 h-3.5 text-emerald-400" />
                <span className="hidden sm:inline">{t('Track Order', 'ऑर्डर ट्रैक करें')}</span>
                <span className="font-mono text-[10px] bg-emerald-900 text-emerald-200 px-1 py-0.2 rounded">
                  {activeOrder.status === 'delivered' ? '✓' : '~' + (activeOrder.deliveryPartner?.estimatedMinutesRemaining || 15) + 'm'}
                </span>
              </button>
            )}

            {/* Notifications Button */}
            <div className="relative">
              <button
                id="notif-toggle-btn"
                onClick={() => {
                  setIsNotificationsOpen(!isNotificationsOpen);
                  if (!isNotificationsOpen) markNotificationsAsRead();
                }}
                className="p-2 text-stone-300 hover:text-white bg-stone-800 hover:bg-stone-700 rounded-xl relative transition-colors cursor-pointer border border-stone-700"
                title="Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadNotifs > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-bounce">
                    {unreadNotifs}
                  </span>
                )}
              </button>

              {/* Notification Popover */}
              {isNotificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-stone-800 border border-stone-700 rounded-2xl shadow-2xl p-3 z-50 text-stone-200">
                  <div className="flex items-center justify-between pb-2 border-b border-stone-700 mb-2">
                    <span className="font-bold text-sm text-white flex items-center space-x-1.5">
                      <Bell className="w-4 h-4 text-amber-400" />
                      <span>{t('Live Order Updates & Alerts', 'लाइव ऑर्डर अपडेट और अलर्ट')}</span>
                    </span>
                    <button 
                      onClick={() => setIsNotificationsOpen(false)}
                      className="text-stone-400 hover:text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="max-h-72 overflow-y-auto space-y-2 pr-1">
                    {notifications.length === 0 ? (
                      <p className="text-xs text-stone-400 text-center py-4">{t('No new notifications', 'कोई नई सूचना नहीं')}</p>
                    ) : (
                      notifications.map(n => (
                        <div 
                          key={n.id} 
                          onClick={() => {
                            if (n.orderId) {
                              setActiveTab('tracking');
                              setIsNotificationsOpen(false);
                            }
                          }}
                          className={`p-2.5 rounded-xl border text-xs transition-colors cursor-pointer ${
                            !n.read ? 'bg-stone-750 border-amber-500/40' : 'bg-stone-800/80 border-stone-700/80'
                          } hover:bg-stone-700/60`}
                        >
                          <div className="flex items-center justify-between">
                            <h4 className="font-semibold text-white">{language === 'hi' ? n.titleHi : n.title}</h4>
                            <span className="text-[10px] text-stone-400">{n.timestamp}</span>
                          </div>
                          <p className="text-stone-300 text-[11px] mt-1 leading-snug">
                            {language === 'hi' ? n.messageHi : n.message}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Cart Button */}
            <button
              id="cart-toggle-btn"
              onClick={() => setIsCartOpen(true)}
              className="flex items-center space-x-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white px-3.5 py-2 rounded-xl font-bold text-xs sm:text-sm shadow-lg shadow-red-950/60 cursor-pointer transition-transform hover:scale-105 active:scale-95 border border-red-500/40"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">{t('Cart', 'थैला')}</span>
              {cartCount > 0 && (
                <span className="bg-amber-400 text-stone-950 text-xs px-1.5 py-0.2 rounded-full font-extrabold">
                  {cartCount}
                </span>
              )}
            </button>

            {/* 3-DOT VERTICAL (Lamba Lamba 3-Dot) MORE MENU BUTTON */}
            <button
              id="side-menu-3dot-btn"
              onClick={onOpenSideMenu}
              className="p-2 text-stone-300 hover:text-white bg-stone-800 hover:bg-stone-700 rounded-xl relative transition-all cursor-pointer border border-stone-700 hover:border-amber-500/50 flex items-center justify-center group"
              title={t('More Options, Customer Reviews & Halal Info', 'अतिरिक्त विकल्प व समीक्षाएं')}
            >
              <MoreVertical className="w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform" />
            </button>
          </div>
        </div>

        {/* Navigation Categories Strip (Clean & Focused on Pure Chicken & Mutton) */}
        <nav className="flex items-center space-x-1 sm:space-x-3 overflow-x-auto py-2.5 mt-1 border-t border-stone-800 scrollbar-none text-xs font-semibold">
          <button
            id="nav-all-meat"
            onClick={() => {
              setActiveTab('home');
              setSelectedCategory('all');
            }}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'home' && selectedCategory === 'all'
                ? 'bg-red-600 text-white shadow-sm shadow-red-900/40' 
                : 'text-stone-300 hover:text-white hover:bg-stone-800'
            }`}
          >
            🥩 {t('All Fresh Cuts (Chicken & Mutton)', 'सभी कट्स (चिकन व मटन)')}
          </button>

          <button
            id="nav-mutton"
            onClick={() => { 
              setActiveTab('home'); 
              setSelectedCategory('mutton');
            }}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'home' && selectedCategory === 'mutton'
                ? 'bg-red-600 text-white shadow-sm shadow-red-900/40' 
                : 'text-stone-300 hover:text-white hover:bg-stone-800'
            }`}
          >
            🍖 {t('Fresh Goat Mutton (बकरा मटन)', 'ताज़ा बकरा मटन')}
          </button>

          <button
            id="nav-chicken"
            onClick={() => { 
              setActiveTab('home'); 
              setSelectedCategory('chicken');
            }}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'home' && selectedCategory === 'chicken'
                ? 'bg-red-600 text-white shadow-sm shadow-red-900/40' 
                : 'text-stone-300 hover:text-white hover:bg-stone-800'
            }`}
          >
            🍗 {t('Fresh Farm Chicken (ताज़ा चिकन)', 'ताज़ा चिकन कट्स')}
          </button>
        </nav>
      </div>
    </header>
  );
};
