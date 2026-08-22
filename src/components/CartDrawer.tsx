import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  Trash2, 
  ShoppingBag, 
  Tag, 
  ArrowRight, 
  ShieldCheck, 
  Snowflake, 
  Clock, 
  Check, 
  Percent,
  Plus,
  Minus,
  Sparkles,
  HeartHandshake
} from 'lucide-react';
import { AVAILABLE_COUPONS } from '../data/initialData';

export const CartDrawer: React.FC = () => {
  const { 
    isCartOpen, 
    setIsCartOpen, 
    cart, 
    updateCartQuantity, 
    removeFromCart, 
    cartSubtotal, 
    cartCount,
    setIsCheckoutOpen,
    language, 
    t 
  } = useApp();

  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(null);
  const [couponError, setCouponError] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('express_30_mins');
  const [riderTip, setRiderTip] = useState<number>(30);

  if (!isCartOpen) return null;

  const handleApplyCoupon = () => {
    setCouponError('');
    const coupon = AVAILABLE_COUPONS.find(c => c.code.toUpperCase() === couponCode.trim().toUpperCase());
    if (!coupon) {
      setCouponError(t('Invalid coupon code', 'अमान्य कूपन कोड'));
      return;
    }
    if (cartSubtotal < coupon.minOrder) {
      setCouponError(t(`Minimum order ₹${coupon.minOrder} required for this code`, `इस कोड के लिए न्यूनतम ₹${coupon.minOrder} का ऑर्डर आवश्यक है`));
      return;
    }

    let discount = 0;
    if (coupon.discount) {
      discount = coupon.discount;
    } else if (coupon.discountPercent) {
      discount = Math.min(coupon.maxDiscount || 150, Math.round((cartSubtotal * coupon.discountPercent) / 100));
    } else if (coupon.freeDelivery) {
      discount = 40; // Delivery fee waived
    }

    setAppliedCoupon({ code: coupon.code, discount });
    setCouponCode('');
  };

  const discountAmount = appliedCoupon ? appliedCoupon.discount : 0;
  const deliveryFee = cartSubtotal > 499 || appliedCoupon?.code === 'FREEDEL' ? 0 : 40;
  const packagingFee = 29; // 0-4°C vacuum insulated box + gel pack
  const grandTotal = Math.max(0, cartSubtotal - discountAmount + deliveryFee + packagingFee + riderTip);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/70 backdrop-blur-sm animate-fadeIn flex justify-end">
      <div 
        id="cart-drawer-container"
        className="w-full max-w-md bg-stone-900 border-l border-stone-800 text-stone-100 h-full flex flex-col shadow-2xl animate-slideLeft"
      >
        {/* Drawer Header */}
        <div className="p-4 border-b border-stone-800 flex items-center justify-between bg-stone-950">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-red-950 border border-red-800 flex items-center justify-center text-red-400">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">
                {t('Your Fresh Basket', 'आपकी ताज़ा टोकरी')}
              </h3>
              <p className="text-xs text-stone-400">
                {cartCount} {t('Items in cart', 'आइटम टोकरी में')}
              </p>
            </div>
          </div>
          <button 
            id="close-cart-btn"
            onClick={() => setIsCartOpen(false)}
            className="p-1.5 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Delivery Goal Progress */}
        <div className="bg-red-950/40 border-b border-red-900/30 px-4 py-2 text-xs">
          {cartSubtotal >= 499 ? (
            <div className="flex items-center space-x-1.5 text-emerald-400 font-semibold">
              <Check className="w-4 h-4" />
              <span>{t('You unlocked FREE Express Delivery!', 'आपको मुफ़्त एक्सप्रेस डिलीवरी प्राप्त हुई!')}</span>
            </div>
          ) : (
            <div className="text-stone-300">
              {t(`Add ₹${499 - cartSubtotal} more for FREE Express Delivery`, `मुफ़्त डिलीवरी के लिए ₹${499 - cartSubtotal} और जोड़ें`)}
              <div className="w-full bg-stone-800 h-1.5 rounded-full mt-1.5 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-red-600 to-amber-500 h-full rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(100, (cartSubtotal / 499) * 100)}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <div className="w-16 h-16 rounded-full bg-stone-800 flex items-center justify-center mx-auto text-stone-500">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h4 className="font-bold text-white text-base">{t('Your cart is empty', 'आपकी टोकरी खाली है')}</h4>
              <p className="text-xs text-stone-400 max-w-xs mx-auto">
                {t('Add fresh young goat mutton, tender chicken breast, or juicy drumsticks to start.', 'ताज़ा बकरा मटन या चिकन कट्स जोड़ें।')}
              </p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="mt-3 bg-red-600 hover:bg-red-500 text-white font-bold text-xs px-4 py-2 rounded-xl transition-colors cursor-pointer"
              >
                {t('Browse Fresh Meat', 'ताज़ा मीट देखें')}
              </button>
            </div>
          ) : (
            cart.map(item => (
              <div 
                key={item.id}
                className="bg-stone-950 p-3 rounded-2xl border border-stone-800 space-y-2 relative group"
              >
                <div className="flex items-start gap-3">
                  <img 
                    src={item.product.imageUrl} 
                    alt={item.product.name} 
                    className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-white text-xs sm:text-sm truncate">
                      {language === 'hi' ? item.product.nameHi : item.product.name}
                    </h4>
                    
                    {/* Selected cut & specs badges */}
                    <div className="flex flex-wrap gap-1 mt-1 text-[10px]">
                      {item.selectedCut && (
                        <span className="bg-stone-800 text-stone-300 px-1.5 py-0.5 rounded border border-stone-700">
                          🔪 {item.selectedCut}
                        </span>
                      )}
                      {item.selectedSkin && (
                        <span className="bg-stone-800 text-stone-300 px-1.5 py-0.5 rounded border border-stone-700">
                          {item.selectedSkin === 'skinless' ? 'Skinless' : 'With Skin'}
                        </span>
                      )}
                      {item.selectedFatTrim && item.product.category === 'mutton' && (
                        <span className="bg-stone-800 text-stone-300 px-1.5 py-0.5 rounded border border-stone-700">
                          {item.selectedFatTrim}
                        </span>
                      )}
                    </div>

                    {item.customNote && (
                      <p className="text-[10px] text-amber-400 italic mt-0.5">
                        Note: {item.customNote}
                      </p>
                    )}

                    <div className="flex items-center justify-between mt-2">
                      <span className="font-bold text-white font-mono text-xs sm:text-sm">
                        ₹{item.product.price * item.quantity}
                        <span className="text-[10px] text-stone-400 font-normal ml-1">
                          (₹{item.product.price} / pack)
                        </span>
                      </span>

                      {/* Quantity buttons */}
                      <div className="flex items-center space-x-1.5 bg-stone-900 px-2 py-1 rounded-lg border border-stone-700">
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                          className="text-stone-300 hover:text-white p-0.5 cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-bold text-white text-xs font-mono w-4 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          className="text-stone-300 hover:text-white p-0.5 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            ))
          )}

          {/* Delivery Slot Selector */}
          {cart.length > 0 && (
            <div className="bg-stone-950 p-3.5 rounded-2xl border border-stone-800 space-y-2">
              <span className="font-bold text-white text-xs flex items-center space-x-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span>{t('Choose Delivery Slot', 'डिलीवरी स्लॉट चुनें')}</span>
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div
                  onClick={() => setSelectedSlot('express_30_mins')}
                  className={`p-2 rounded-xl border cursor-pointer transition-all ${
                    selectedSlot === 'express_30_mins'
                      ? 'bg-red-950/50 border-red-500 text-white'
                      : 'bg-stone-900 border-stone-800 text-stone-400'
                  }`}
                >
                  <div className="font-bold flex items-center space-x-1">
                    <span className="text-amber-400">⚡</span>
                    <span>{t('Express (30m)', 'एक्सप्रेस (30m)')}</span>
                  </div>
                  <p className="text-[10px] text-stone-400">{t('Live rider dispatch', 'तुरंत रवानगी')}</p>
                </div>

                <div
                  onClick={() => setSelectedSlot('morning_slot')}
                  className={`p-2 rounded-xl border cursor-pointer transition-all ${
                    selectedSlot === 'morning_slot'
                      ? 'bg-red-950/50 border-red-500 text-white'
                      : 'bg-stone-900 border-stone-800 text-stone-400'
                  }`}
                >
                  <div className="font-bold">🌅 {t('Morning (7-9 AM)', 'सुबह (7-9 बजे)')}</div>
                  <p className="text-[10px] text-stone-400">{t('Early breakfast / lunch', 'सुबह की ताज़ा कटिंग')}</p>
                </div>
              </div>
            </div>
          )}

          {/* Coupon Code Section */}
          {cart.length > 0 && (
            <div className="bg-stone-950 p-3.5 rounded-2xl border border-stone-800 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center space-x-1.5">
                  <Tag className="w-3.5 h-3.5 text-amber-400" />
                  <span>{t('Apply Coupon / Offers', 'कूपन कोड लगाएं')}</span>
                </span>
                {appliedCoupon && (
                  <button 
                    onClick={() => setAppliedCoupon(null)}
                    className="text-[10px] text-red-400 underline cursor-pointer"
                  >
                    {t('Remove', 'हटाएं')}
                  </button>
                )}
              </div>

              {appliedCoupon ? (
                <div className="bg-emerald-950/60 border border-emerald-700/60 rounded-xl p-2.5 flex items-center justify-between text-emerald-300">
                  <div className="flex items-center space-x-1.5 font-bold">
                    <Sparkles className="w-4 h-4 text-emerald-400" />
                    <span>{appliedCoupon.code} applied! Saved ₹{appliedCoupon.discount}</span>
                  </div>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    placeholder="e.g. FRESH100, TAZA20"
                    className="flex-1 bg-stone-900 border border-stone-700 rounded-xl px-3 py-1.5 text-stone-100 text-xs uppercase placeholder-stone-500 focus:outline-none focus:border-red-500 font-mono"
                  />
                  <button
                    onClick={handleApplyCoupon}
                    className="bg-stone-800 hover:bg-stone-700 text-amber-300 font-bold px-3 py-1.5 rounded-xl border border-stone-700 text-xs transition-colors cursor-pointer"
                  >
                    {t('Apply', 'लागू करें')}
                  </button>
                </div>
              )}

              {couponError && (
                <p className="text-[11px] text-red-400 font-medium">{couponError}</p>
              )}

              {/* Quick coupons pills */}
              {!appliedCoupon && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {AVAILABLE_COUPONS.slice(0, 2).map(c => (
                    <button
                      key={c.code}
                      onClick={() => {
                        setCouponCode(c.code);
                      }}
                      className="text-[10px] bg-stone-900 text-amber-400 hover:bg-stone-800 border border-amber-500/30 px-2 py-0.5 rounded-md font-mono cursor-pointer"
                    >
                      {c.code}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Rider Tip Selection */}
          {cart.length > 0 && (
            <div className="bg-stone-950 p-3 rounded-2xl border border-stone-800 text-xs space-y-1.5">
              <div className="flex items-center justify-between text-stone-300">
                <span className="flex items-center space-x-1.5">
                  <HeartHandshake className="w-3.5 h-3.5 text-red-400" />
                  <span>{t('Tip Your Cold-Chain Delivery Partner', 'डिलीवरी पार्टनर को टिप दें')}</span>
                </span>
                <span className="font-mono text-white font-bold">₹{riderTip}</span>
              </div>
              <div className="flex gap-2">
                {[0, 20, 30, 50].map(amt => (
                  <button
                    key={amt}
                    onClick={() => setRiderTip(amt)}
                    className={`flex-1 py-1 rounded-lg text-xs font-mono font-bold border transition-colors cursor-pointer ${
                      riderTip === amt 
                        ? 'bg-red-950 border-red-500 text-white' 
                        : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    {amt === 0 ? 'No Tip' : `₹${amt}`}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Temperature Guarantee Micro Badge */}
          {cart.length > 0 && (
            <div className="flex items-center space-x-2 bg-stone-950/80 p-2.5 rounded-xl border border-stone-800 text-stone-300 text-[11px]">
              <Snowflake className="w-4 h-4 text-cyan-400 flex-shrink-0" />
              <span>{t('Packed with multi-layer antibacterial thermal insulation and non-toxic ice gel pads (0-4°C).', 'मल्टी-लेयर एंटीबैक्टीरियल थर्मल इंसुलेशन व आइस जेल पैड से पैक (0-4°C)।')}</span>
            </div>
          )}

        </div>

        {/* Bill Summary & Proceed to Checkout Footer */}
        {cart.length > 0 && (
          <div className="p-4 border-t border-stone-800 bg-stone-950 space-y-3">
            {/* Bill Details */}
            <div className="space-y-1.5 text-xs text-stone-300">
              <div className="flex justify-between">
                <span>{t('Item Subtotal', 'सामग्री मूल्य')}</span>
                <span className="font-mono text-white">₹{cartSubtotal}</span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-400 font-semibold">
                  <span>{t('Coupon Discount', 'कूपन छूट')} ({appliedCoupon?.code})</span>
                  <span className="font-mono">-₹{discountAmount}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>{t('Delivery Fee', 'डिलीवरी शुल्क')}</span>
                <span className="font-mono">
                  {deliveryFee === 0 ? <span className="text-emerald-400 font-bold">{t('FREE', 'मुफ़्त')}</span> : `₹${deliveryFee}`}
                </span>
              </div>

              <div className="flex justify-between text-stone-400">
                <span>{t('Cold-Chain Ice Box Packaging', 'कोल्ड-चेन पैकेजिंग')}</span>
                <span className="font-mono">₹{packagingFee}</span>
              </div>

              {riderTip > 0 && (
                <div className="flex justify-between text-stone-400">
                  <span>{t('Delivery Partner Tip', 'राइडर टिप')}</span>
                  <span className="font-mono">₹{riderTip}</span>
                </div>
              )}

              <div className="pt-2 border-t border-stone-800 flex justify-between text-sm font-extrabold text-white">
                <span>{t('To Pay', 'कुल भुगतान')}</span>
                <span className="font-mono text-base text-amber-400">₹{grandTotal}</span>
              </div>
            </div>

            {/* Checkout Action Button */}
            <button
              id="proceed-checkout-btn"
              onClick={() => {
                setIsCartOpen(false);
                setIsCheckoutOpen(true);
              }}
              className="w-full bg-gradient-to-r from-red-600 via-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-bold py-3 px-4 rounded-xl shadow-xl shadow-red-950/70 transition-transform active:scale-95 flex items-center justify-between text-sm cursor-pointer"
            >
              <div className="text-left">
                <span className="text-[10px] text-red-200 block uppercase tracking-wider">{t('Instant Express Slot', 'एक्सप्रेस स्लॉट')}</span>
                <span className="font-mono font-extrabold">₹{grandTotal}</span>
              </div>
              <div className="flex items-center space-x-1 font-bold">
                <span>{t('Select Address & Pay', 'पता चुनें व भुगतान करें')}</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
