import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  Star, 
  ShieldCheck, 
  Store, 
  Languages, 
  Phone, 
  ChevronRight, 
  ThumbsUp, 
  CheckCircle2, 
  Flame, 
  Award,
  Sparkles,
  Info,
  Clock,
  MessageSquare
} from 'lucide-react';
import { ReviewsSection } from './ReviewsSection';

interface SideMenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SideMenuDrawer: React.FC<SideMenuDrawerProps> = ({ isOpen, onClose }) => {
  const { 
    language, 
    setLanguage, 
    setIsStoreControlOpen, 
    storeSettings, 
    reviews, 
    setActiveReviewModalProduct,
    products,
    t 
  } = useApp();

  const [activeSection, setActiveSection] = useState<'menu' | 'reviews' | 'halal_freshness'>('menu');

  if (!isOpen) return null;

  const averageRating = (reviews.reduce((acc, r) => acc + r.rating, 0) / (reviews.length || 1)).toFixed(1);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div 
        id="side-menu-drawer-container"
        className="bg-stone-900 border-l border-stone-800 text-stone-100 w-full max-w-md h-full flex flex-col shadow-2xl overflow-hidden animate-slideLeft"
      >
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 border-b border-stone-800 flex items-center justify-between bg-stone-950/90">
          <div className="flex items-center space-x-2.5">
            {activeSection !== 'menu' ? (
              <button
                onClick={() => setActiveSection('menu')}
                className="p-1.5 text-stone-400 hover:text-white bg-stone-800 rounded-lg cursor-pointer mr-1"
              >
                ←
              </button>
            ) : (
              <div className="w-8 h-8 rounded-xl bg-red-600/20 border border-red-500/30 flex items-center justify-center text-red-500">
                <Flame className="w-4 h-4" />
              </div>
            )}
            <div>
              <h3 className="font-bold text-white text-base">
                {activeSection === 'menu' && t('Explore & Reviews Menu', 'अतिरिक्त विकल्प व समीक्षाएं')}
                {activeSection === 'reviews' && t('Customer Reviews (4.9★)', 'ग्राहकों की समीक्षाएं')}
                {activeSection === 'halal_freshness' && t('100% Halal & Freshness', '100% हलाल व शुद्धता')}
              </h3>
              <p className="text-[11px] text-stone-400">TazaMeat Express Quality</p>
            </div>
          </div>

          <button
            id="close-side-menu-btn"
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-white bg-stone-800 hover:bg-stone-700 rounded-xl transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="p-4 sm:p-5 overflow-y-auto flex-1 space-y-4 text-xs sm:text-sm">
          
          {/* MAIN MENU LIST */}
          {activeSection === 'menu' && (
            <div className="space-y-4">
              
              {/* FEATURED: REVIEWS QUICK CARD */}
              <div 
                onClick={() => setActiveSection('reviews')}
                className="bg-gradient-to-br from-amber-950/50 via-stone-900 to-stone-950 p-4 rounded-2xl border border-amber-500/40 shadow-lg cursor-pointer hover:border-amber-400 transition-all group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-10 h-10 rounded-xl bg-amber-500 text-stone-950 flex items-center justify-center font-bold text-base shadow-md">
                      <Star className="w-5 h-5 fill-stone-950" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-1.5">
                        <span className="font-bold text-white text-sm sm:text-base">
                          {t('Customer Reviews', 'ग्राहकों की समीक्षाएं')}
                        </span>
                        <span className="bg-amber-400 text-stone-950 text-[10px] font-extrabold px-1.5 py-0.2 rounded font-mono">
                          {averageRating} ★
                        </span>
                      </div>
                      <p className="text-stone-300 text-xs mt-0.5">
                        {reviews.length}+ {t('verified buyer ratings & photos', 'सत्यापित ग्राहकों की रेटिंग')}
                      </p>
                    </div>
                  </div>

                  <div className="w-8 h-8 rounded-full bg-stone-800 flex items-center justify-center text-stone-400 group-hover:text-white group-hover:bg-amber-600 transition-colors">
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* HALAL & FRESHNESS GUARANTEE CARD */}
              <div 
                onClick={() => setActiveSection('halal_freshness')}
                className="bg-stone-950 p-4 rounded-2xl border border-stone-800 hover:border-stone-700 transition-all cursor-pointer flex items-center justify-between group"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-950 text-emerald-400 flex items-center justify-center border border-emerald-800/60">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-xs sm:text-sm">
                      {t('100% Halal & 0-4°C Cold Chain', '100% हलाल व 0-4°C चिल्ड पैक')}
                    </h4>
                    <p className="text-[11px] text-stone-400 mt-0.5">
                      {t('RO wash, no frozen meat, cut post-order', 'आरओ से धुलाई, ऑर्डर पर कटिंग')}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-stone-500 group-hover:text-white transition-colors" />
              </div>

              {/* STORE OWNER CONTROL PORTAL */}
              <div 
                onClick={() => {
                  setIsStoreControlOpen(true);
                  onClose();
                }}
                className="bg-stone-950 p-4 rounded-2xl border border-stone-800 hover:border-amber-500/50 transition-all cursor-pointer flex items-center justify-between group"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-stone-900 text-amber-400 flex items-center justify-center border border-stone-800">
                    <Store className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="font-bold text-white text-xs sm:text-sm">
                        {t('Store Owner / Butcher Portal', 'दुकानदार व कसाई पोर्टल')}
                      </h4>
                      <span className={`w-2 h-2 rounded-full ${storeSettings.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-red-500'}`} />
                    </div>
                    <p className="text-[11px] text-stone-400 mt-0.5">
                      {t('Manage stock, cut pricing & store timings', 'स्टॉक, रेट और दुकान सेटिंग्स बदलें')}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-stone-500 group-hover:text-amber-400 transition-colors" />
              </div>

              {/* APP LANGUAGE SWITCHER */}
              <div className="bg-stone-950 p-4 rounded-2xl border border-stone-800 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-stone-900 text-stone-300 flex items-center justify-center border border-stone-800">
                    <Languages className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-xs sm:text-sm">
                      {t('Language / भाषा', 'भाषा चुनें')}
                    </h4>
                    <p className="text-[11px] text-stone-400 font-mono">
                      {language === 'en' ? 'English (हिंदी उपलब्ध)' : 'हिंदी (English available)'}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
                  className="bg-stone-800 hover:bg-stone-700 text-white font-bold px-3 py-1.5 rounded-xl border border-stone-700 text-xs cursor-pointer"
                >
                  {language === 'en' ? '🇮🇳 हिंदी' : '🇬🇧 English'}
                </button>
              </div>

              {/* HELPLINE & PHONE SUPPORT */}
              <div className="bg-stone-950 p-4 rounded-2xl border border-stone-800 space-y-2">
                <span className="text-[10px] text-stone-400 uppercase font-bold tracking-wider block">
                  {t('Direct Butcher & Order Helpline', 'सीधा संपर्क व सहायता')}
                </span>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-2 text-stone-300">
                    <Phone className="w-4 h-4 text-emerald-400" />
                    <span className="font-mono font-bold text-white">{storeSettings.shopPhone}</span>
                  </div>
                  <a
                    href={`tel:${storeSettings.shopPhone}`}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1 rounded-lg font-bold text-xs cursor-pointer"
                  >
                    {t('Call Now', 'कॉल करें')}
                  </a>
                </div>
              </div>

              {/* FSSAI LICENSE & STANDARDS */}
              <div className="p-3 bg-stone-950/60 rounded-xl border border-stone-900 text-[11px] text-stone-400 space-y-1 text-center">
                <p className="text-stone-300 font-medium">TazaMeat Express Butchery Hub</p>
                <p className="font-mono text-[10px] text-amber-400">FSSAI Lic. 11223344556677 • 100% Halal Certified</p>
              </div>

            </div>
          )}

          {/* REVIEWS SECTION INSIDE DRAWER */}
          {activeSection === 'reviews' && (
            <div className="space-y-4">
              
              {/* Summary Stats */}
              <div className="bg-stone-950 p-4 rounded-2xl border border-stone-800 text-center space-y-2">
                <div className="flex items-center justify-center space-x-1.5 text-amber-400">
                  <Star className="w-6 h-6 fill-amber-400" />
                  <span className="text-3xl font-extrabold font-mono text-white">{averageRating}</span>
                  <span className="text-stone-400 text-sm">/ 5.0</span>
                </div>
                <p className="text-xs text-stone-300">
                  {t('Based on 1,420+ verified fresh meat customer orders', '1,420+ सत्यापित ऑर्डर्स के आधार पर')}
                </p>
                
                <button
                  onClick={() => {
                    setActiveReviewModalProduct(products[0] || null);
                    onClose();
                  }}
                  className="bg-red-600 hover:bg-red-500 text-white font-bold text-xs px-4 py-2 rounded-xl cursor-pointer w-full mt-2"
                >
                  {t('✍️ Write a Customer Review', '✍️ अपनी समीक्षा लिखें')}
                </button>
              </div>

              {/* Reviews List */}
              <div className="space-y-3">
                {reviews.map(rev => (
                  <div key={rev.id} className="bg-stone-950 p-3.5 rounded-2xl border border-stone-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-7 h-7 rounded-full bg-red-950 text-red-300 font-bold text-xs flex items-center justify-center border border-red-800/50">
                          {rev.userName.charAt(0)}
                        </div>
                        <div>
                          <h5 className="font-bold text-white text-xs">{rev.userName}</h5>
                          <span className="text-[10px] text-emerald-400 flex items-center space-x-0.5">
                            <CheckCircle2 className="w-2.5 h-2.5" />
                            <span>{t('Verified Meat Buyer', 'सत्यापित खरीदार')}</span>
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-0.5 text-amber-400">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-3 h-3 ${i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-stone-700'}`} 
                          />
                        ))}
                      </div>
                    </div>

                    <p className="text-stone-200 text-xs leading-snug">"{rev.comment}"</p>

                    <div className="flex flex-wrap gap-1 pt-1">
                      {rev.tags?.map(tag => (
                        <span key={tag} className="text-[9px] bg-stone-900 text-stone-400 px-1.5 py-0.2 rounded border border-stone-800">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {rev.imageUrl && (
                      <img 
                        src={rev.imageUrl} 
                        alt="User review" 
                        className="w-16 h-16 rounded-xl object-cover border border-stone-700 mt-1"
                        referrerPolicy="no-referrer"
                      />
                    )}
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* HALAL & QUALITY SECTION */}
          {activeSection === 'halal_freshness' && (
            <div className="space-y-4">
              <div className="bg-stone-950 p-4 rounded-2xl border border-emerald-900/60 space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-900/80 text-emerald-300 flex items-center justify-center font-bold">
                  🛡️
                </div>
                <h4 className="font-bold text-white text-sm">
                  {t('Our 4-Point Freshness & Halal Guarantee', 'हमारी 4-सूत्रीय ताज़गी व हलाल गारंटी')}
                </h4>

                <div className="space-y-2 text-xs text-stone-300">
                  <div className="p-2.5 bg-stone-900 rounded-xl border border-stone-800 flex items-start space-x-2">
                    <span className="text-emerald-400 font-bold">1.</span>
                    <div>
                      <strong className="text-white block">{t('100% Halal Butchered', '100% हलाल कटिंग')}</strong>
                      <span className="text-stone-400 text-[11px]">{t('Strict Islamic slaughter method followed by certified experts.', 'प्रमाणित कसाई द्वारा शत-प्रतिशत हलाल प्रक्रिया।')}</span>
                    </div>
                  </div>

                  <div className="p-2.5 bg-stone-900 rounded-xl border border-stone-800 flex items-start space-x-2">
                    <span className="text-emerald-400 font-bold">2.</span>
                    <div>
                      <strong className="text-white block">{t('Cut Only Post-Order', 'केवल ऑर्डर के बाद ताज़ा कटिंग')}</strong>
                      <span className="text-stone-400 text-[11px]">{t('Zero pre-cut meat kept sitting on counters.', 'काउंटर पर पहले से काटकर रखा मीट कभी नहीं दिया जाता।')}</span>
                    </div>
                  </div>

                  <div className="p-2.5 bg-stone-900 rounded-xl border border-stone-800 flex items-start space-x-2">
                    <span className="text-emerald-400 font-bold">3.</span>
                    <div>
                      <strong className="text-white block">{t('4-Stage RO Water Wash', '4-स्टेज आरओ पानी से धुलाई')}</strong>
                      <span className="text-stone-400 text-[11px]">{t('Thoroughly rinsed in pure RO water to remove excess blood & impurities.', 'अतिरिक्त खून व अशुद्धियों को हटाने के लिए शुद्ध आरओ पानी से धुलाई।')}</span>
                    </div>
                  </div>

                  <div className="p-2.5 bg-stone-900 rounded-xl border border-stone-800 flex items-start space-x-2">
                    <span className="text-emerald-400 font-bold">4.</span>
                    <div>
                      <strong className="text-white block">{t('0°C - 4°C Chilled Vacuum Delivery', '0°C - 4°C चिल्ड वैक्यूम डिलीवरी')}</strong>
                      <span className="text-stone-400 text-[11px]">{t('Delivered in insulated food-grade ice packs in 30-40 minutes.', '30-40 मिनट में इंसुलेटेड कोल्ड बॉक्स में डोरस्टेप डिलीवरी।')}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-stone-950 rounded-xl border border-stone-800 text-center text-xs text-stone-400 font-mono">
                FSSAI License: 11223344556677
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
