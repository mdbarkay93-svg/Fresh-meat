import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SUBSCRIPTION_PLANS } from '../data/subscriptions';
import { 
  CalendarClock, 
  Sparkles, 
  Check, 
  Pause, 
  Play, 
  X, 
  Clock, 
  ShieldCheck, 
  Percent, 
  Truck, 
  ArrowRight,
  Plus,
  Heart
} from 'lucide-react';
import { SubscriptionPlan, UserSubscription } from '../types';

export const SubscriptionView: React.FC = () => {
  const { 
    subscriptions, 
    createSubscription, 
    toggleSubscriptionStatus, 
    cancelSubscription,
    selectedAddress,
    language, 
    t 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'plans' | 'my_subscriptions'>('plans');
  const [selectedPlanForModal, setSelectedPlanForModal] = useState<SubscriptionPlan | null>(null);
  const [selectedSlot, setSelectedSlot] = useState('Morning (7:00 AM - 9:00 AM)');
  const [selectedDays, setSelectedDays] = useState<string[]>(['Sunday']);

  const daysOfWeek = ['Sunday', 'Wednesday', 'Friday', 'Saturday'];

  const handleSubscribeNow = (plan: SubscriptionPlan) => {
    createSubscription({
      planName: plan.name,
      planNameHi: plan.nameHi,
      frequency: plan.frequency,
      deliveryDayOfWeek: selectedDays,
      preferredSlot: selectedSlot,
      items: plan.items.map(item => ({
        id: `sub-item-${item.productId}`,
        product: {
          id: item.productId,
          name: item.productName,
          nameHi: item.productName,
          category: plan.category === 'mixed' ? 'mutton' : plan.category,
          cutType: 'curry_cut',
          tagline: 'Subscription fresh cut',
          taglineHi: 'सब्सक्रिप्शन ताज़ा कट',
          description: 'Regular recurring delivery cut',
          descriptionHi: 'नियमित डिलीवरी',
          weightGrams: 500,
          netWeightGrams: 500,
          price: plan.discountedPricePerDelivery,
          originalPrice: plan.basePricePerDelivery,
          serves: '2-4 People',
          pieces: item.weight,
          servesHi: '2-4 लोग',
          piecesHi: item.weight,
          imageUrl: plan.imageUrl,
          isHalal: true,
          boneType: 'mixed',
          nutrition: { protein: 'High Protein', calories: '180 kcal', fat: '5g' },
          temperature: '0-4°C Chilled',
          rating: 5.0,
          reviewCount: 210,
          storageDays: 3,
          cutOptions: [],
          cookingBestFor: [],
          cookingBestForHi: [],
        },
        quantity: item.quantity,
      })),
      pricePerDelivery: plan.discountedPricePerDelivery,
      deliveryAddress: selectedAddress,
      paymentMode: 'auto_upi',
    });

    setSelectedPlanForModal(null);
    setActiveTab('my_subscriptions');
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      
      {/* Hero Banner for Subscriptions */}
      <div className="bg-gradient-to-r from-stone-900 via-amber-950 to-stone-900 p-6 sm:p-8 rounded-3xl border border-amber-900/50 shadow-2xl text-white relative overflow-hidden">
        <div className="max-w-2xl relative z-10 space-y-3">
          <div className="inline-flex items-center space-x-2 bg-amber-500/20 text-amber-300 text-xs font-bold px-3 py-1 rounded-full border border-amber-500/30">
            <CalendarClock className="w-3.5 h-3.5" />
            <span>{t('Never Run Out of Fresh Meat • MeatBox Subscriptions', 'कभी मीट खत्म न हो • मीटबॉक्स सब्सक्रिप्शन')}</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold font-serif text-white tracking-tight">
            {t('Subscribe & Save Flat 15% on Every Delivery', 'सब्सक्राइब करें और हर डिलीवरी पर पाएं 15% छूट')}
          </h2>

          <p className="text-stone-300 text-xs sm:text-sm leading-relaxed">
            {t(
              'Get your weekly Sunday Biryani meat, daily gym protein chicken, or family mutton pack delivered automatically. Zero delivery fee, pause or cancel anytime with 1 click.',
              'हर रविवार की बिरयानी, जिम फिटनेस चिकन या वीकेंड मटन अपने तय समय पर पाएं। शून्य डिलीवरी चार्ज, जब चाहें रोकें या शुरू करें।'
            )}
          </p>

          <div className="flex items-center space-x-4 pt-2 text-xs">
            <div className="flex items-center space-x-1.5 text-emerald-400 font-bold">
              <Check className="w-4 h-4" />
              <span>{t('Free Express Delivery Always', 'हमेशा मुफ़्त डिलीवरी')}</span>
            </div>
            <div className="flex items-center space-x-1.5 text-amber-400 font-bold">
              <Check className="w-4 h-4" />
              <span>{t('Skip or Pause Anytime', 'कभी भी स्किप या पॉज़ करें')}</span>
            </div>
          </div>
        </div>

        {/* Tab switcher buttons */}
        <div className="flex gap-2 mt-6 relative z-10">
          <button
            id="sub-tab-explore-btn"
            onClick={() => setActiveTab('plans')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'plans'
                ? 'bg-amber-500 text-stone-950 shadow-lg'
                : 'bg-stone-800/80 text-stone-300 hover:bg-stone-800'
            }`}
          >
            {t('Explore Curated Meat Boxes', 'क्युरेटेड मीट बॉक्स देखें')}
          </button>

          <button
            id="sub-tab-active-btn"
            onClick={() => setActiveTab('my_subscriptions')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
              activeTab === 'my_subscriptions'
                ? 'bg-amber-500 text-stone-950 shadow-lg'
                : 'bg-stone-800/80 text-stone-300 hover:bg-stone-800'
            }`}
          >
            <span>{t('My Active Subscriptions', 'मेरे सक्रिय सब्सक्रिप्शन')}</span>
            <span className="bg-stone-900 text-amber-400 font-mono text-[10px] px-1.5 py-0.2 rounded-full font-bold">
              {subscriptions.length}
            </span>
          </button>
        </div>
      </div>

      {/* VIEW 1: CURATED SUBSCRIPTION PLANS GRID */}
      {activeTab === 'plans' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SUBSCRIPTION_PLANS.map(plan => (
            <div 
              key={plan.id}
              className="bg-stone-900 border border-stone-800 hover:border-amber-500/50 rounded-3xl overflow-hidden shadow-xl flex flex-col justify-between transition-all group"
            >
              <div className="relative h-48 sm:h-52 bg-stone-950 overflow-hidden">
                <img 
                  src={plan.imageUrl} 
                  alt={plan.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />

                {/* Popular Pill */}
                {plan.popular && (
                  <span className="absolute top-3 left-3 bg-amber-500 text-stone-950 text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-md uppercase tracking-wider">
                    {t('POPULAR PLAN', 'लोकप्रिय प्लान')}
                  </span>
                )}

                {/* Savings Pill */}
                <span className="absolute top-3 right-3 bg-emerald-900/90 text-emerald-300 border border-emerald-600/40 text-xs font-bold px-2.5 py-1 rounded-full backdrop-blur-sm">
                  {plan.savingsPercentage}% {t('DISCOUNT', 'छूट')}
                </span>

                <div className="absolute bottom-3 left-4 right-4">
                  <h3 className="text-lg sm:text-xl font-bold text-white font-serif">
                    {language === 'hi' ? plan.nameHi : plan.name}
                  </h3>
                  <span className="text-amber-400 text-xs font-semibold">
                    {language === 'hi' ? plan.frequencyLabelHi : plan.frequencyLabel}
                  </span>
                </div>
              </div>

              {/* Plan Items List */}
              <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-stone-400 text-xs leading-relaxed mb-3">
                    {language === 'hi' ? plan.descriptionHi : plan.description}
                  </p>

                  <div className="bg-stone-950 p-3 rounded-2xl border border-stone-800 space-y-1.5 text-xs">
                    <span className="font-bold text-stone-300 block mb-1 text-[11px] uppercase tracking-wider">
                      {t('Box Inclusions (Per Delivery):', 'प्रत्येक डिलीवरी में शामिल:')}
                    </span>
                    {plan.items.map((it, idx) => (
                      <div key={idx} className="flex items-center justify-between text-stone-200">
                        <span className="flex items-center space-x-1.5">
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>{it.productName}</span>
                        </span>
                        <span className="font-mono text-stone-400 text-[11px] font-bold">{it.weight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price and Subscribe Button */}
                <div className="pt-3 border-t border-stone-800 flex items-center justify-between">
                  <div>
                    <div className="flex items-baseline space-x-1.5">
                      <span className="font-extrabold text-xl text-white font-mono">
                        ₹{plan.discountedPricePerDelivery}
                      </span>
                      <span className="text-xs text-stone-500 line-through font-mono">
                        ₹{plan.basePricePerDelivery}
                      </span>
                    </div>
                    <span className="text-[10px] text-emerald-400 font-bold block">
                      {t('Free Express Delivery Included', 'मुफ़्त डिलीवरी शामिल')}
                    </span>
                  </div>

                  <button
                    id={`subscribe-plan-${plan.id}`}
                    onClick={() => setSelectedPlanForModal(plan)}
                    className="bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-stone-950 font-extrabold px-5 py-2.5 rounded-xl shadow-lg transition-transform active:scale-95 text-xs flex items-center space-x-1.5 cursor-pointer"
                  >
                    <span>{t('Subscribe Now', 'सब्सक्राइब करें')}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>
      )}

      {/* VIEW 2: ACTIVE USER SUBSCRIPTIONS */}
      {activeTab === 'my_subscriptions' && (
        <div className="space-y-4">
          {subscriptions.length === 0 ? (
            <div className="bg-stone-900 border border-stone-800 rounded-3xl p-8 text-center text-stone-400 space-y-3">
              <CalendarClock className="w-12 h-12 text-stone-600 mx-auto" />
              <h4 className="font-bold text-white text-base">{t('No Active Subscriptions', 'कोई सक्रिय सब्सक्रिप्शन नहीं')}</h4>
              <p className="text-xs max-w-sm mx-auto">
                {t('Choose a curated meat box above to start receiving fresh cuts automatically on your selected days.', 'नियमित डिलीवरी के लिए ऊपर दिए गए प्लान्स में से चुनें।')}
              </p>
              <button
                onClick={() => setActiveTab('plans')}
                className="bg-amber-500 text-stone-950 font-bold text-xs px-4 py-2 rounded-xl cursor-pointer"
              >
                {t('Explore Plans', 'प्लान्स देखें')}
              </button>
            </div>
          ) : (
            subscriptions.map(sub => (
              <div 
                key={sub.id}
                className="bg-stone-900 border border-stone-800 rounded-3xl p-5 shadow-xl space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-stone-800">
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="font-bold text-white text-base">
                        {language === 'hi' && sub.planNameHi ? sub.planNameHi : sub.planName}
                      </h4>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                        sub.status === 'active' 
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-700' 
                          : 'bg-stone-800 text-stone-400'
                      }`}>
                        {sub.status}
                      </span>
                    </div>
                    <p className="text-xs text-stone-400 mt-0.5">
                      Sub ID: <span className="font-mono">{sub.id}</span> • Started on {sub.startDate}
                    </p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => toggleSubscriptionStatus(sub.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1 border transition-colors cursor-pointer ${
                        sub.status === 'active'
                          ? 'bg-stone-800 text-amber-300 border-amber-500/40 hover:bg-stone-700'
                          : 'bg-emerald-950 text-emerald-300 border-emerald-700 hover:bg-emerald-900'
                      }`}
                    >
                      {sub.status === 'active' ? (
                        <>
                          <Pause className="w-3.5 h-3.5" />
                          <span>{t('Pause Subscription', 'रोकें (Pause)')}</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5" />
                          <span>{t('Resume Subscription', 'पुनः शुरू करें')}</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => cancelSubscription(sub.id)}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold text-red-400 border border-red-800/40 hover:bg-red-950/40 transition-colors cursor-pointer"
                    >
                      {t('Cancel', 'रद्द करें')}
                    </button>
                  </div>
                </div>

                {/* Sub schedule info */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="bg-stone-950 p-3 rounded-2xl border border-stone-800">
                    <span className="text-stone-400 text-[10px] block">{t('Next Scheduled Delivery', 'अगली डिलीवरी')}</span>
                    <span className="font-bold text-amber-400">{sub.nextDeliveryDate}</span>
                  </div>

                  <div className="bg-stone-950 p-3 rounded-2xl border border-stone-800">
                    <span className="text-stone-400 text-[10px] block">{t('Delivery Slot', 'डिलीवरी स्लॉट')}</span>
                    <span className="font-bold text-white">{sub.preferredSlot}</span>
                  </div>

                  <div className="bg-stone-950 p-3 rounded-2xl border border-stone-800">
                    <span className="text-stone-400 text-[10px] block">{t('Price Per Delivery', 'प्रति डिलीवरी मूल्य')}</span>
                    <span className="font-bold text-emerald-400 font-mono text-sm">₹{sub.pricePerDelivery} (15% Saved)</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-stone-400 pt-1">
                  <span>Deliver to: {sub.deliveryAddress.street}, {sub.deliveryAddress.area}</span>
                  <span className="text-emerald-400 font-bold">✓ Automated UPI Autopay / Free Delivery</span>
                </div>

              </div>
            ))
          )}
        </div>
      )}

      {/* SUBSCRIBE CUSTOMIZATION MODAL */}
      {selectedPlanForModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-stone-900 border border-stone-700 text-stone-100 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-stone-800">
              <div>
                <h3 className="font-bold text-base text-white">{selectedPlanForModal.name}</h3>
                <p className="text-xs text-amber-400">Save 15% on every recurring delivery</p>
              </div>
              <button onClick={() => setSelectedPlanForModal(null)} className="text-stone-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Select delivery days */}
            <div className="space-y-1.5 text-xs">
              <label className="font-bold text-stone-200 block">{t('Select Preferred Delivery Days', 'डिलीवरी के दिन चुनें')}</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {daysOfWeek.map(day => {
                  const isSelected = selectedDays.includes(day);
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => {
                        if (isSelected && selectedDays.length > 1) {
                          setSelectedDays(selectedDays.filter(d => d !== day));
                        } else if (!isSelected) {
                          setSelectedDays([...selectedDays, day]);
                        }
                      }}
                      className={`p-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                        isSelected ? 'bg-amber-500 text-stone-950 border-amber-400' : 'bg-stone-950 border-stone-800 text-stone-300'
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Select preferred slot */}
            <div className="space-y-1.5 text-xs">
              <label className="font-bold text-stone-200 block">{t('Select Time Slot', 'समय चुनें')}</label>
              <div className="grid grid-cols-2 gap-2">
                {['Morning (7:00 AM - 9:00 AM)', 'Evening (5:00 PM - 7:00 PM)'].map(slot => (
                  <div
                    key={slot}
                    onClick={() => setSelectedSlot(slot)}
                    className={`p-2.5 rounded-xl border cursor-pointer text-center font-bold ${
                      selectedSlot === slot ? 'bg-amber-950 border-amber-500 text-white' : 'bg-stone-950 border-stone-800 text-stone-400'
                    }`}
                  >
                    {slot}
                  </div>
                ))}
              </div>
            </div>

            <div className="p-3 bg-stone-950 rounded-2xl border border-stone-800 text-xs space-y-1">
              <div className="flex justify-between">
                <span>Base Price:</span>
                <span className="line-through text-stone-500">₹{selectedPlanForModal.basePricePerDelivery}</span>
              </div>
              <div className="flex justify-between text-emerald-400 font-bold">
                <span>Subscription Price (15% OFF):</span>
                <span>₹{selectedPlanForModal.discountedPricePerDelivery}</span>
              </div>
              <div className="flex justify-between text-stone-400 text-[10px]">
                <span>Delivery:</span>
                <span className="text-emerald-400 font-bold">FREE</span>
              </div>
            </div>

            <button
              onClick={() => handleSubscribeNow(selectedPlanForModal)}
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-extrabold py-3 rounded-xl shadow-lg transition-transform active:scale-95 text-xs cursor-pointer"
            >
              Confirm Subscription • ₹{selectedPlanForModal.discountedPricePerDelivery} / Delivery
            </button>

          </div>
        </div>
      )}

    </div>
  );
};
