import React from 'react';
import { Snowflake, Award, Zap, ShieldCheck, ChevronRight, CheckCircle2, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Banner: React.FC = () => {
  const { setSelectedCategory, selectedCategory, t } = useApp();

  return (
    <div className="space-y-4">
      {/* Clean Minimalist Hero Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-stone-900 via-stone-900 to-red-950/40 border border-stone-800 p-5 sm:p-7 shadow-xl">
        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center space-x-2 bg-emerald-950/80 text-emerald-300 border border-emerald-700/50 px-3 py-1 rounded-full text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{t('100% Halal • Cut Post-Order • 0-4°C Chilled', '100% हलाल • ऑर्डर पर ताज़ा कटिंग • 0-4°C चिल्ड')}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight font-serif text-white leading-tight">
            {t('Pure Fresh Chicken & Mutton', 'शुद्ध ताज़ा चिकन व बकरा मटन')}
          </h1>

          <p className="text-stone-300 text-xs sm:text-sm leading-relaxed max-w-xl">
            {t(
              'Select your meat, pick your preferred butcher cut, and receive fresh RO-washed meat delivered in 30 minutes.',
              'अपनी पसंद का चिकन या मटन चुनें, पसंदीदा कटिंग सेलेक्ट करें और 30 मिनट में ताज़ा आरओ-वॉश मीट पाएं।'
            )}
          </p>
        </div>

        {/* 3-Step Simple Guide Bar */}
        <div className="mt-6 pt-5 border-t border-stone-800/80 grid grid-cols-1 sm:grid-cols-3 gap-3">
          
          {/* Step 1 */}
          <div 
            onClick={() => setSelectedCategory('mutton')}
            className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center space-x-3 ${
              selectedCategory === 'mutton'
                ? 'bg-red-950/60 border-red-500 shadow-md shadow-red-950/50'
                : 'bg-stone-950/60 border-stone-800 hover:border-stone-700'
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-red-600/20 text-red-400 border border-red-500/30 flex items-center justify-center text-xl font-bold flex-shrink-0">
              🍖
            </div>
            <div>
              <span className="text-[10px] uppercase font-mono font-bold text-red-400 block tracking-wider">
                {t('STEP 1: SELECT MEAT', 'स्टेप 1: मीट चुनें')}
              </span>
              <h4 className="text-xs sm:text-sm font-bold text-white">
                {t('Goat Mutton or Chicken', 'बकरा मटन या चिकन')}
              </h4>
            </div>
          </div>

          {/* Step 2 */}
          <div className="p-3 rounded-2xl bg-stone-950/60 border border-stone-800 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-600/20 text-amber-400 border border-amber-500/30 flex items-center justify-center text-xl font-bold flex-shrink-0">
              🔪
            </div>
            <div>
              <span className="text-[10px] uppercase font-mono font-bold text-amber-400 block tracking-wider">
                {t('STEP 2: CHOOSE CUT', 'स्टेप 2: कट चुनें')}
              </span>
              <h4 className="text-xs sm:text-sm font-bold text-white">
                {t('Biryani, Curry, Chaap, Breast', 'बिरयानी, करी, चाप, ब्रेस्ट')}
              </h4>
            </div>
          </div>

          {/* Step 3 */}
          <div className="p-3 rounded-2xl bg-stone-950/60 border border-stone-800 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center text-xl font-bold flex-shrink-0">
              🛵
            </div>
            <div>
              <span className="text-[10px] uppercase font-mono font-bold text-emerald-400 block tracking-wider">
                {t('STEP 3: 30-MIN DELIVERY', 'स्टेप 3: 30 मिनट डिलीवरी')}
              </span>
              <h4 className="text-xs sm:text-sm font-bold text-white">
                {t('Chilled at 0°C to 4°C to Door', '0-4°C चिल्ड सुरक्षित आपके घर')}
              </h4>
            </div>
          </div>

        </div>
      </div>

      {/* 4 Trust Highlights Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
        <div className="bg-stone-900/60 p-2.5 rounded-xl border border-stone-800/80 flex items-center space-x-2">
          <Award className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span className="text-stone-300 font-medium text-[11px]">{t('100% Certified Halal', '100% हलाल प्रमाणित')}</span>
        </div>

        <div className="bg-stone-900/60 p-2.5 rounded-xl border border-stone-800/80 flex items-center space-x-2">
          <ShieldCheck className="w-4 h-4 text-red-400 flex-shrink-0" />
          <span className="text-stone-300 font-medium text-[11px]">{t('RO Water Cleaned', 'आरओ पानी से धुलाई')}</span>
        </div>

        <div className="bg-stone-900/60 p-2.5 rounded-xl border border-stone-800/80 flex items-center space-x-2">
          <Snowflake className="w-4 h-4 text-cyan-400 flex-shrink-0" />
          <span className="text-stone-300 font-medium text-[11px]">{t('0°C-4°C Never Frozen', '0-4°C चिल्ड फ्रेश')}</span>
        </div>

        <div className="bg-stone-900/60 p-2.5 rounded-xl border border-stone-800/80 flex items-center space-x-2">
          <Zap className="w-4 h-4 text-amber-400 flex-shrink-0" />
          <span className="text-stone-300 font-medium text-[11px]">{t('Cut Only Post-Order', 'ऑर्डर के बाद ताज़ा कटिंग')}</span>
        </div>
      </div>
    </div>
  );
};
