import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  Star, 
  Plus, 
  ShieldCheck, 
  Snowflake, 
  Users, 
  Weight, 
  Flame, 
  ChefHat, 
  CalendarClock,
  Sparkles,
  Award
} from 'lucide-react';

export const ProductDetailModal: React.FC = () => {
  const { 
    activeDetailProduct, 
    setActiveDetailProduct, 
    addToCart, 
    setActiveCutModalProduct, 
    setActiveReviewModalProduct,
    reviews,
    language, 
    t 
  } = useApp();

  const product = activeDetailProduct;
  if (!product) return null;

  const productReviews = reviews.filter(r => r.productId === product.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div 
        id="product-detail-modal"
        className="bg-stone-900 border border-stone-700 text-stone-100 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
      >
        {/* Header with Image banner */}
        <div className="relative h-60 sm:h-72 bg-stone-950 flex-shrink-0">
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/30 to-black/60 pointer-events-none" />

          {/* Close button */}
          <button 
            onClick={() => setActiveDetailProduct(null)}
            className="absolute top-4 right-4 p-2 bg-stone-900/80 hover:bg-stone-800 text-stone-200 hover:text-white rounded-full transition-colors backdrop-blur-sm border border-stone-700"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Badges on hero image */}
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            <span className="bg-emerald-800/90 text-emerald-100 text-xs font-bold px-2.5 py-1 rounded-full border border-emerald-500/40 backdrop-blur-sm">
              ✓ 100% Halal
            </span>
            <span className="bg-cyan-900/90 text-cyan-200 text-xs font-mono font-bold px-2.5 py-1 rounded-full border border-cyan-600/40 flex items-center space-x-1 backdrop-blur-sm">
              <Snowflake className="w-3.5 h-3.5" />
              <span>{product.temperature}</span>
            </span>
          </div>

          {/* Bottom Title on Image */}
          <div className="absolute bottom-3 left-4 right-4">
            <div className="flex items-center space-x-2 text-xs text-amber-400 font-bold mb-1">
              <Star className="w-4 h-4 fill-amber-400" />
              <span>{product.rating} / 5.0</span>
              <span className="text-stone-300">({product.reviewCount} {t('verified reviews', 'सत्यापित समीक्षाएं')})</span>
            </div>
            <h2 className="text-lg sm:text-2xl font-bold text-white font-serif">
              {language === 'hi' ? product.nameHi : product.name}
            </h2>
          </div>
        </div>

        {/* Scrollable Details */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 text-xs sm:text-sm">
          
          {/* Tagline and description */}
          <div>
            <p className="text-amber-200 font-semibold mb-1">
              {language === 'hi' ? product.taglineHi : product.tagline}
            </p>
            <p className="text-stone-300 leading-relaxed">
              {language === 'hi' ? product.descriptionHi : product.description}
            </p>
          </div>

          {/* Key Specs Matrix */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 bg-stone-950 p-3.5 rounded-2xl border border-stone-800 text-center">
            <div className="p-2">
              <span className="text-stone-400 text-[11px] block">{t('Net Weight', 'शुद्ध वजन')}</span>
              <span className="font-extrabold text-white text-sm sm:text-base font-mono">{product.netWeightGrams}g</span>
            </div>
            <div className="p-2 border-l border-stone-800">
              <span className="text-stone-400 text-[11px] block">{t('Serves', 'लोगों हेतु')}</span>
              <span className="font-bold text-white text-xs sm:text-sm">{language === 'hi' ? product.servesHi : product.serves}</span>
            </div>
            <div className="p-2 border-l border-stone-800">
              <span className="text-stone-400 text-[11px] block">{t('Piece Count', 'पीस की संख्या')}</span>
              <span className="font-bold text-white text-xs sm:text-sm">{language === 'hi' ? product.piecesHi : product.pieces}</span>
            </div>
            <div className="p-2 border-l border-stone-800">
              <span className="text-stone-400 text-[11px] block">{t('Shelf Life', 'शेल्फ लाइफ')}</span>
              <span className="font-bold text-emerald-400 text-xs sm:text-sm">{product.storageDays} {t('Days (Chilled)', 'दिन (चिल्ड)')}</span>
            </div>
          </div>

          {/* Nutrition Facts */}
          <div className="bg-stone-800/60 p-3.5 rounded-2xl border border-stone-700">
            <h4 className="font-bold text-white mb-2 flex items-center space-x-1.5 text-xs sm:text-sm">
              <Flame className="w-4 h-4 text-red-500" />
              <span>{t('Nutritional Information (Per 100g)', 'पोषण संबंधी जानकारी (प्रति 100g)')}</span>
            </h4>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 text-center text-xs">
              <div className="bg-stone-900 p-2 rounded-xl border border-stone-800">
                <span className="text-stone-400 text-[10px] block">{t('Protein', 'प्रोटीन')}</span>
                <span className="font-bold text-emerald-400">{product.nutrition.protein}</span>
              </div>
              <div className="bg-stone-900 p-2 rounded-xl border border-stone-800">
                <span className="text-stone-400 text-[10px] block">{t('Calories', 'कैलोरी')}</span>
                <span className="font-bold text-amber-300">{product.nutrition.calories}</span>
              </div>
              <div className="bg-stone-900 p-2 rounded-xl border border-stone-800">
                <span className="text-stone-400 text-[10px] block">{t('Fat', 'वसा')}</span>
                <span className="font-bold text-stone-200">{product.nutrition.fat}</span>
              </div>
              {product.nutrition.iron && (
                <div className="bg-stone-900 p-2 rounded-xl border border-stone-800">
                  <span className="text-stone-400 text-[10px] block">{t('Iron', 'आयरन')}</span>
                  <span className="font-bold text-red-400">{product.nutrition.iron}</span>
                </div>
              )}
            </div>
          </div>

          {/* Best for Cooking */}
          <div>
            <h4 className="font-bold text-white mb-2 flex items-center space-x-1.5 text-xs sm:text-sm">
              <ChefHat className="w-4 h-4 text-amber-400" />
              <span>{t('Recommended Dishes for This Cut', 'इस कट के लिए बेहतरीन व्यंजन')}</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {(language === 'hi' ? product.cookingBestForHi : product.cookingBestFor).map((dish, i) => (
                <span key={i} className="bg-stone-800 text-stone-200 px-2.5 py-1 rounded-lg border border-stone-700 text-xs font-medium">
                  🍲 {dish}
                </span>
              ))}
            </div>
          </div>

          {/* Freshness & Hygiene Guarantee */}
          <div className="p-3.5 bg-gradient-to-r from-red-950/40 to-stone-900 rounded-2xl border border-red-900/50 space-y-2">
            <h4 className="font-bold text-amber-300 flex items-center space-x-1.5 text-xs sm:text-sm">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>{t('TazaMeat 6-Step Freshness Promise', 'ताज़ामीट 6-चरणीय ताजगी की गारंटी')}</span>
            </h4>
            <ul className="text-stone-300 text-xs space-y-1 pl-4 list-disc marker:text-red-500">
              <li>{t('Cut only AFTER you confirm your order (Zero stale stored meat).', 'ऑर्डर कन्फर्म होने के बाद ही कटिंग।')}</li>
              <li>{t('4-Stage RO water wash removes all impurities and excess moisture.', '4-स्टेज आरओ पानी से धुलाई ताकि पूर्ण शुद्धता रहे।')}</li>
              <li>{t('Maintained strictly at 0°C to 4°C with insulated ice packs.', '0°C से 4°C के बीच कोल्ड चेन मेंटेन।')}</li>
            </ul>
          </div>

          {/* Customer Reviews Snippet */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-bold text-white flex items-center space-x-1.5 text-xs sm:text-sm">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                <span>{t('Customer Reviews', 'ग्राहकों की समीक्षाएं')} ({productReviews.length})</span>
              </h4>
              <button
                onClick={() => {
                  setActiveDetailProduct(null);
                  setActiveReviewModalProduct(product);
                }}
                className="text-xs text-amber-400 hover:text-amber-300 font-semibold underline cursor-pointer"
              >
                {t('+ Write a Review', '+ अपनी समीक्षा लिखें')}
              </button>
            </div>

            <div className="space-y-2">
              {productReviews.length === 0 ? (
                <p className="text-xs text-stone-400">{t('Be the first to review this cut!', 'इस कट की समीक्षा करने वाले पहले व्यक्ति बनें!')}</p>
              ) : (
                productReviews.slice(0, 2).map(r => (
                  <div key={r.id} className="bg-stone-950 p-3 rounded-xl border border-stone-800 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white text-xs">{r.userName}</span>
                      <div className="flex text-amber-400 text-xs">
                        {'★'.repeat(r.rating)}
                      </div>
                    </div>
                    <p className="text-stone-300 text-xs">{r.comment}</p>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

        {/* Footer sticky bar */}
        <div className="p-4 border-t border-stone-800 bg-stone-950 flex items-center justify-between gap-3">
          <div>
            <div className="flex items-baseline space-x-1.5">
              <span className="text-xl font-extrabold text-white font-mono">₹{product.price}</span>
              <span className="text-xs text-stone-500 line-through font-mono">₹{product.originalPrice}</span>
            </div>
            <span className="text-[10px] text-emerald-400 font-semibold">
              {t('Express 30 Mins Delivery Available', '30 मिनट में डिलीवरी उपलब्ध')}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            {product.cutOptions.length > 0 && (
              <button
                onClick={() => {
                  setActiveDetailProduct(null);
                  setActiveCutModalProduct(product);
                }}
                className="bg-stone-800 hover:bg-stone-700 text-stone-200 px-3 py-2.5 rounded-xl border border-stone-700 font-bold text-xs cursor-pointer"
              >
                {t('Customize Cut', 'कट चुनें')}
              </button>
            )}

            <button
              id="detail-add-cart-btn"
              onClick={() => {
                addToCart(product, 1);
                setActiveDetailProduct(null);
              }}
              className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-red-950/60 transition-transform active:scale-95 text-xs flex items-center space-x-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{t('Add to Cart', 'कार्ट में जोड़ें')}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
