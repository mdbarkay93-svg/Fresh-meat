import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Check, Scissors, Sparkles, ShieldCheck } from 'lucide-react';

export const CutCustomizationModal: React.FC = () => {
  const { 
    activeCutModalProduct, 
    setActiveCutModalProduct, 
    addToCart, 
    language, 
    t 
  } = useApp();

  const product = activeCutModalProduct;

  const [selectedCut, setSelectedCut] = useState<string>('');
  const [selectedSkin, setSelectedSkin] = useState<'skinless' | 'with_skin'>('skinless');
  const [selectedFatTrim, setSelectedFatTrim] = useState<'standard' | 'extra_lean' | 'medium'>('standard');
  const [customNote, setCustomNote] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);

  // Sync state whenever the active product opens/changes
  React.useEffect(() => {
    if (product) {
      setSelectedCut(product.cutOptions[0]?.name || 'Standard Cut');
      setSelectedSkin('skinless');
      setSelectedFatTrim('standard');
      setCustomNote('');
      setQuantity(1);
    }
  }, [product]);

  if (!product) return null;

  const handleConfirm = () => {
    addToCart(product, quantity, {
      cut: selectedCut,
      skin: selectedSkin,
      fat: selectedFatTrim,
      note: customNote.trim() || undefined,
    });
    setActiveCutModalProduct(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div 
        id="cut-customization-modal"
        className="bg-stone-900 border border-stone-700 text-stone-100 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
      >
        {/* Modal Header */}
        <div className="p-4 border-b border-stone-800 flex items-center justify-between bg-stone-950">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-red-950/80 border border-red-800/60 flex items-center justify-center text-red-400">
              <Scissors className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-white">
                {t('Butcher Cut & Cleaning Preferences', 'कसाई कट व सफाई प्राथमिकताएं')}
              </h3>
              <p className="text-xs text-stone-400">
                {language === 'hi' ? product.nameHi : product.name}
              </p>
            </div>
          </div>
          <button 
            onClick={() => setActiveCutModalProduct(null)}
            className="p-1.5 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-4 text-xs">
          
          {/* Section 1: Piece / Cut Size */}
          {product.cutOptions.length > 0 && (
            <div>
              <label className="font-bold text-stone-200 block mb-2">
                1. {t('Select Piece Size / Cut Type', 'पीस का आकार / कट का प्रकार चुनें')}
              </label>
              <div className="grid grid-cols-1 gap-2">
                {product.cutOptions.map(option => (
                  <div
                    key={option.id}
                    onClick={() => setSelectedCut(option.name)}
                    className={`p-3 rounded-xl border cursor-pointer transition-all flex items-start justify-between ${
                      selectedCut === option.name 
                        ? 'bg-red-950/50 border-red-500 text-white shadow-inner' 
                        : 'bg-stone-800/60 border-stone-700 hover:border-stone-500 text-stone-300'
                    }`}
                  >
                    <div>
                      <div className="font-bold text-xs flex items-center space-x-1.5">
                        <span>{language === 'hi' ? option.nameHi : option.name}</span>
                        {selectedCut === option.name && <Check className="w-3.5 h-3.5 text-red-400" />}
                      </div>
                      <p className="text-[11px] text-stone-400 mt-0.5">{option.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Section 2: Skin Option */}
          {product.category === 'chicken' && (
            <div>
              <label className="font-bold text-stone-200 block mb-2">
                2. {t('Skin Preference', 'त्वचा (Skin) की प्राथमिकता')}
              </label>
              <div className="grid grid-cols-2 gap-2">
                <div
                  onClick={() => setSelectedSkin('skinless')}
                  className={`p-3 rounded-xl border cursor-pointer text-center transition-all ${
                    selectedSkin === 'skinless'
                      ? 'bg-red-950/50 border-red-500 text-white'
                      : 'bg-stone-800/60 border-stone-700 hover:border-stone-500 text-stone-300'
                  }`}
                >
                  <div className="font-bold">{t('Skinless (Recommended)', 'बिना त्वचा (बेस्ट)')}</div>
                  <p className="text-[10px] text-stone-400 mt-0.5">{t('Lean & clean', 'कम वसा, साफ')}</p>
                </div>

                <div
                  onClick={() => setSelectedSkin('with_skin')}
                  className={`p-3 rounded-xl border cursor-pointer text-center transition-all ${
                    selectedSkin === 'with_skin'
                      ? 'bg-red-950/50 border-red-500 text-white'
                      : 'bg-stone-800/60 border-stone-700 hover:border-stone-500 text-stone-300'
                  }`}
                >
                  <div className="font-bold">{t('With Skin', 'त्वचा सहित')}</div>
                  <p className="text-[10px] text-stone-400 mt-0.5">{t('For crispy roasting', 'क्रिस्पी रोस्ट हेतु')}</p>
                </div>
              </div>
            </div>
          )}

          {/* Section 3: Fat Trimming */}
          {product.category === 'mutton' && (
            <div>
              <label className="font-bold text-stone-200 block mb-2">
                2. {t('Fat Content & Trimming', 'फैट ट्रिमिंग प्राथमिकता')}
              </label>
              <div className="grid grid-cols-3 gap-2">
                <div
                  onClick={() => setSelectedFatTrim('standard')}
                  className={`p-2.5 rounded-xl border cursor-pointer text-center transition-all ${
                    selectedFatTrim === 'standard'
                      ? 'bg-red-950/50 border-red-500 text-white'
                      : 'bg-stone-800/60 border-stone-700 text-stone-300'
                  }`}
                >
                  <div className="font-bold text-xs">{t('Standard (15%)', 'स्टैंडर्ड (15%)')}</div>
                  <p className="text-[10px] text-stone-400 mt-0.5">{t('Juiciest gravy', 'रसीली ग्रेवी')}</p>
                </div>

                <div
                  onClick={() => setSelectedFatTrim('extra_lean')}
                  className={`p-2.5 rounded-xl border cursor-pointer text-center transition-all ${
                    selectedFatTrim === 'extra_lean'
                      ? 'bg-red-950/50 border-red-500 text-white'
                      : 'bg-stone-800/60 border-stone-700 text-stone-300'
                  }`}
                >
                  <div className="font-bold text-xs">{t('Extra Lean (<5%)', 'अतिरिक्त लीन')}</div>
                  <p className="text-[10px] text-stone-400 mt-0.5">{t('Low fat meat', 'कम वसा')}</p>
                </div>

                <div
                  onClick={() => setSelectedFatTrim('medium')}
                  className={`p-2.5 rounded-xl border cursor-pointer text-center transition-all ${
                    selectedFatTrim === 'medium'
                      ? 'bg-red-950/50 border-red-500 text-white'
                      : 'bg-stone-800/60 border-stone-700 text-stone-300'
                  }`}
                >
                  <div className="font-bold text-xs">{t('Rich Fat (25%)', 'रिच फैट (25%)')}</div>
                  <p className="text-[10px] text-stone-400 mt-0.5">{t('For Nihari / Paya', 'निहारी हेतु')}</p>
                </div>
              </div>
            </div>
          )}

          {/* Section 4: Special Butchering Instructions */}
          <div>
            <label className="font-bold text-stone-200 block mb-1.5">
              {t('Special Butchering Note (Optional)', 'कसाई के लिए विशेष निर्देश (वैकल्पिक)')}
            </label>
            <input
              type="text"
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              placeholder={t('e.g. Please clean marrow bones extra well, separate liver pieces', 'उदा. नल्ली हड्डी को अच्छी तरह साफ करें...')}
              className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 placeholder-stone-500 text-xs focus:outline-none focus:border-red-500"
            />
          </div>

          {/* Quantity selector */}
          <div className="flex items-center justify-between bg-stone-950 p-3 rounded-xl border border-stone-800">
            <div>
              <span className="font-bold text-white text-xs block">{t('Quantity (Packs)', 'मात्रा (पैक)')}</span>
              <span className="text-[11px] text-stone-400">
                {quantity} × {product.netWeightGrams}g = {quantity * product.netWeightGrams}g
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-7 h-7 rounded-lg bg-stone-800 hover:bg-stone-700 text-white font-bold flex items-center justify-center cursor-pointer border border-stone-700"
              >
                -
              </button>
              <span className="font-bold text-white font-mono w-6 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-7 h-7 rounded-lg bg-stone-800 hover:bg-stone-700 text-white font-bold flex items-center justify-center cursor-pointer border border-stone-700"
              >
                +
              </button>
            </div>
          </div>

          {/* Quality Guarantee Shield */}
          <div className="bg-emerald-950/40 border border-emerald-800/40 rounded-xl p-2.5 flex items-center space-x-2 text-emerald-300 text-[11px]">
            <ShieldCheck className="w-4 h-4 flex-shrink-0 text-emerald-400" />
            <span>{t('Cleaned with RO water, butchered under sanitary sterile room conditions.', 'आरओ पानी से धुलाई और पूर्ण स्वच्छ वातावरण में कटिंग।')}</span>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-stone-800 bg-stone-950 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-stone-400 block">{t('Total Price', 'कुल मूल्य')}</span>
            <span className="text-base font-extrabold text-white font-mono">
              ₹{product.price * quantity}
            </span>
          </div>

          <button
            id="confirm-cut-btn"
            onClick={handleConfirm}
            className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-red-950/60 transition-transform active:scale-95 cursor-pointer text-xs flex items-center space-x-1.5"
          >
            <span>{t('Add Customized Meat to Cart', 'कस्टमाइज्ड मीट कार्ट में जोड़ें')}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
