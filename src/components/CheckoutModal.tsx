import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  MapPin, 
  Plus, 
  CreditCard, 
  QrCode, 
  Smartphone, 
  Building2, 
  Banknote, 
  CheckCircle2, 
  ShieldCheck, 
  Lock, 
  ArrowLeft, 
  Clock, 
  Loader2, 
  Sparkles, 
  Zap, 
  Calendar, 
  CalendarDays, 
  CalendarClock, 
  ChevronRight,
  Sun,
  Flame
} from 'lucide-react';
import { DeliveryAddress } from '../types';

interface AvailableDate {
  dateObj: Date;
  isoString: string;
  isToday: boolean;
  isTomorrow: boolean;
  isSunday: boolean;
  dayName: string;
  dayNameHi: string;
  dateNum: number;
  monthName: string;
  monthNameHi: string;
  fullFormatted: string;
  fullFormattedHi: string;
  badge?: string;
  badgeHi?: string;
}

const TIME_SLOTS = [
  {
    id: 'early_morning',
    slot: '06:30 AM - 08:30 AM',
    slotHi: 'सुबह 06:30 - 08:30',
    title: 'Early Morning Farm Cut',
    titleHi: 'सुबह का ताज़ा पहला फार्म कटिंग बैच',
    icon: '🌅',
    tag: 'Farm Batch',
    tagHi: 'फार्म बैच',
    desc: 'Butchered at dawn, chilled & delivered early'
  },
  {
    id: 'morning_rush',
    slot: '09:00 AM - 11:00 AM',
    slotHi: 'सुबह 09:00 - 11:00',
    title: 'Morning Cooking & Breakfast',
    titleHi: 'मॉर्निंग कुकिंग व नाश्ता स्लॉट',
    icon: '☀️',
    tag: 'Popular',
    tagHi: 'पॉपुलर',
    desc: 'Perfect for morning curry and marination'
  },
  {
    id: 'lunch_biryani',
    slot: '11:30 AM - 01:30 PM',
    slotHi: 'दोपहर 11:30 - 01:30',
    title: 'Sunday Lunch & Dum Biryani',
    titleHi: 'रविवार लंच व दम बिरयानी स्पेशल',
    icon: '🥘',
    tag: 'Biryani Special',
    tagHi: 'बिरयानी स्पेशल',
    desc: 'Arrives warm-kitchen ready before lunchtime'
  },
  {
    id: 'afternoon',
    slot: '02:30 PM - 04:30 PM',
    slotHi: 'दोपहर 02:30 - 04:30',
    title: 'Afternoon Fresh Delivery',
    titleHi: 'दोपहर ताज़ा डिलीवरी',
    icon: '🌤️',
    tag: 'Chilled Pack',
    tagHi: 'चिल्ड पैक',
    desc: 'Fresh vacuum pack for evening meals'
  },
  {
    id: 'evening_dinner',
    slot: '05:30 PM - 07:30 PM',
    slotHi: 'शाम 05:30 - 07:30',
    title: 'Evening Dinner Batch',
    titleHi: 'शाम का डिनर बैच',
    icon: '🌆',
    tag: 'Dinner Batch',
    tagHi: 'डिनर बैच',
    desc: 'Fresh cut after 4 PM for late dinner'
  },
  {
    id: 'night_express',
    slot: '08:00 PM - 09:45 PM',
    slotHi: 'रात 08:00 - 09:45',
    title: 'Late Evening Express Slot',
    titleHi: 'लेट नाइट एक्सप्रेस स्लॉट',
    icon: '🌙',
    tag: 'Express',
    tagHi: 'एक्सप्रेस',
    desc: 'Final fresh cold-pack delivery of the day'
  }
];

export const CheckoutModal: React.FC = () => {
  const { 
    isCheckoutOpen, 
    setIsCheckoutOpen, 
    addresses, 
    selectedAddress, 
    setSelectedAddress, 
    saveNewAddress, 
    cartSubtotal, 
    placeOrder, 
    setActiveTab, 
    language, 
    t 
  } = useApp();

  const [step, setStep] = useState<'address' | 'payment' | 'processing' | 'otp'>('address');
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<'upi' | 'card' | 'netbanking' | 'wallet' | 'cod'>('upi');
  const [upiOption, setUpiOption] = useState<'gpay' | 'phonepe' | 'paytm' | 'qr' | 'custom_vpa'>('gpay');
  
  // Delivery Timing State
  const [deliveryMode, setDeliveryMode] = useState<'instant' | 'scheduled'>('instant');
  const [selectedDateIso, setSelectedDateIso] = useState<string>(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [selectedTimeSlotId, setSelectedTimeSlotId] = useState<string>('lunch_biryani');
  const [customCalendarDate, setCustomCalendarDate] = useState<string>('');

  // Card state
  const [cardNumber, setCardNumber] = useState('4532 8912 3456 7890');
  const [cardExpiry, setCardExpiry] = useState('08/28');
  const [cardCvv, setCardCvv] = useState('420');
  const [cardName, setCardName] = useState('Barkay Khan');

  // Netbanking state
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');

  // OTP state
  const [otp, setOtp] = useState('7492');
  const [isProcessing, setIsProcessing] = useState(false);

  // New Address form
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newStreet, setNewStreet] = useState('');
  const [newArea, setNewArea] = useState('');
  const [newLandmark, setNewLandmark] = useState('');
  const [newPincode, setNewPincode] = useState('');
  const [newTag, setNewTag] = useState<'home' | 'work' | 'other'>('home');

  if (!isCheckoutOpen) return null;

  // Generate dynamic 7 upcoming days
  const availableDates: AvailableDate[] = (() => {
    const dates: AvailableDate[] = [];
    const baseDate = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date(baseDate);
      d.setDate(baseDate.getDate() + i);
      const isToday = i === 0;
      const isTomorrow = i === 1;
      const isSunday = d.getDay() === 0;
      const dayName = isToday 
        ? 'Today' 
        : isTomorrow 
        ? 'Tomorrow' 
        : d.toLocaleDateString('en-US', { weekday: 'short' });
      const dayNameHi = isToday 
        ? 'आज' 
        : isTomorrow 
        ? 'कल' 
        : isSunday 
        ? 'रविवार' 
        : d.toLocaleDateString('hi-IN', { weekday: 'short' });
      const dateNum = d.getDate();
      const monthName = d.toLocaleDateString('en-US', { month: 'short' });
      const monthNameHi = d.toLocaleDateString('hi-IN', { month: 'short' });
      const isoString = d.toISOString().split('T')[0];
      const fullFormatted = `${dayName}, ${dateNum} ${monthName}`;
      const fullFormattedHi = `${dayNameHi}, ${dateNum} ${monthNameHi}`;

      dates.push({
        dateObj: d,
        isoString,
        isToday,
        isTomorrow,
        isSunday,
        dayName,
        dayNameHi,
        dateNum,
        monthName,
        monthNameHi,
        fullFormatted,
        fullFormattedHi,
        badge: isSunday ? 'Biryani 🥘' : isTomorrow ? 'Popular' : undefined,
        badgeHi: isSunday ? 'बिरयानी 🥘' : isTomorrow ? 'पॉपुलर' : undefined,
      });
    }
    return dates;
  })();

  const selectedDateObj = availableDates.find(d => d.isoString === selectedDateIso) || availableDates[1] || availableDates[0];
  const selectedSlotObj = TIME_SLOTS.find(s => s.id === selectedTimeSlotId) || TIME_SLOTS[2];

  const deliveryFee = cartSubtotal > 499 ? 0 : 40;
  const packagingFee = 29;
  const grandTotal = cartSubtotal + deliveryFee + packagingFee;

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newPhone || !newStreet || !newPincode) return;

    saveNewAddress({
      name: newName,
      phone: newPhone,
      street: newStreet,
      landmark: newLandmark,
      area: newArea || 'Central District',
      city: 'Bengaluru',
      pincode: newPincode,
      tag: newTag,
    });

    setIsAddingAddress(false);
  };

  const handleInitiatePayment = () => {
    if (selectedPaymentMethod === 'card') {
      setStep('otp');
    } else {
      processPaymentSuccess();
    }
  };

  const processPaymentSuccess = () => {
    setStep('processing');
    setIsProcessing(true);

    const chosenDateStr = deliveryMode === 'instant' 
      ? 'Today' 
      : (language === 'hi' ? selectedDateObj.fullFormattedHi : selectedDateObj.fullFormatted);
    
    const chosenSlotStr = deliveryMode === 'instant'
      ? 'Instant Express (30 - 40 Mins)'
      : `${selectedSlotObj.slot} (${language === 'hi' ? selectedSlotObj.titleHi : selectedSlotObj.title})`;

    setTimeout(() => {
      setIsProcessing(false);
      placeOrder({
        deliverySlot: chosenSlotStr,
        deliveryDate: chosenDateStr,
        deliveryAddress: selectedAddress,
        paymentMethod: selectedPaymentMethod,
        discount: 0,
        tip: 30,
      });

      setActiveTab('tracking');
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div 
        id="checkout-modal-container"
        className="bg-stone-900 border border-stone-700 text-stone-100 rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl flex flex-col max-h-[92vh]"
      >
        {/* Header */}
        <div className="p-4 border-b border-stone-800 flex items-center justify-between bg-stone-950">
          <div className="flex items-center space-x-2">
            {step === 'payment' && (
              <button 
                onClick={() => setStep('address')}
                className="p-1 text-stone-400 hover:text-white mr-1 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div className="w-8 h-8 rounded-lg bg-red-950 border border-red-800 flex items-center justify-center text-red-400">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-white">
                {step === 'address' && t('Step 1: Address & Delivery Timing', 'चरण 1: पता व डिलीवरी समय')}
                {step === 'payment' && t('Step 2: Choose Payment Method', 'चरण 2: भुगतान का माध्यम चुनें')}
                {step === 'otp' && t('3D Secure Bank Verification', 'बैंक ओटीपी सत्यापन')}
                {step === 'processing' && t('Securing Fresh Meat Order...', 'ऑर्डर कन्फर्म हो रहा है...')}
              </h3>
              <p className="text-xs text-stone-400">
                {t('Payable Amount:', 'भुगतान राशि:')} <span className="font-bold font-mono text-amber-400">₹{grandTotal}</span>
              </p>
            </div>
          </div>
          {step !== 'processing' && (
            <button 
              onClick={() => setIsCheckoutOpen(false)}
              className="p-1.5 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Modal Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 text-xs sm:text-sm flex-1">
          
          {/* STEP 1: ADDRESS & SCHEDULING SELECTION */}
          {step === 'address' && !isAddingAddress && (
            <div className="space-y-5">
              
              {/* 1.1 ADDRESS LIST */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white text-xs sm:text-sm flex items-center space-x-1.5">
                    <MapPin className="w-3.5 h-3.5 text-red-400" />
                    <span>{t('1. Delivery Address', '1. डिलीवरी पता')}</span>
                  </span>
                  <button
                    id="add-address-btn"
                    onClick={() => setIsAddingAddress(true)}
                    className="text-xs text-amber-400 hover:text-amber-300 font-bold flex items-center space-x-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{t('Add New Address', 'नया पता जोड़ें')}</span>
                  </button>
                </div>

                <div className="space-y-2.5">
                  {addresses.map(addr => (
                    <div
                      key={addr.id}
                      onClick={() => setSelectedAddress(addr)}
                      className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-start justify-between ${
                        selectedAddress.id === addr.id
                          ? 'bg-red-950/40 border-red-500 text-white shadow-md'
                          : 'bg-stone-950 border-stone-800 text-stone-300 hover:border-stone-700'
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <div className={`p-2 rounded-xl mt-0.5 ${
                          selectedAddress.id === addr.id ? 'bg-red-600 text-white' : 'bg-stone-800 text-stone-400'
                        }`}>
                          <MapPin className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-bold text-white text-xs sm:text-sm">{addr.name}</span>
                            <span className="bg-stone-800 text-stone-300 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                              {addr.tag}
                            </span>
                          </div>
                          <p className="text-stone-300 text-xs mt-1 leading-snug">{addr.street}</p>
                          <p className="text-stone-400 text-[11px] mt-0.5">{addr.area}, {addr.city} - {addr.pincode}</p>
                          <p className="text-stone-400 text-[11px] font-mono mt-0.5">Phone: {addr.phone}</p>
                        </div>
                      </div>

                      <div className="pt-1">
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                          selectedAddress.id === addr.id ? 'border-red-500 bg-red-600 text-white' : 'border-stone-600'
                        }`}>
                          {selectedAddress.id === addr.id && <CheckCircle2 className="w-4 h-4" />}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 1.2 DELIVERY TIMING & SCHEDULE PICKER */}
              <div className="space-y-3 pt-2 border-t border-stone-800">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white text-xs sm:text-sm flex items-center space-x-1.5">
                    <CalendarClock className="w-3.5 h-3.5 text-amber-400" />
                    <span>{t('2. Select Delivery Timing & Date', '2. डिलीवरी का समय व तारीख चुनें')}</span>
                  </span>
                  <span className="text-[11px] text-emerald-400 font-medium">
                    {t('0-4°C Cold Sealed', '0-4°C सुरक्षित')}
                  </span>
                </div>

                {/* Instant vs Schedule Mode Toggle */}
                <div className="grid grid-cols-2 gap-2 bg-stone-950 p-1.5 rounded-2xl border border-stone-800">
                  <button
                    type="button"
                    onClick={() => setDeliveryMode('instant')}
                    className={`py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer ${
                      deliveryMode === 'instant'
                        ? 'bg-red-600 text-white shadow-md'
                        : 'text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>{t('⚡ Instant (30-40 Mins)', '⚡ तुरंत (30-40 मिनट)')}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeliveryMode('scheduled')}
                    className={`py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer ${
                      deliveryMode === 'scheduled'
                        ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-md'
                        : 'text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    <CalendarDays className="w-3.5 h-3.5" />
                    <span>{t('📅 Schedule Future Day', '📅 भविष्य की तारीख चुनें')}</span>
                  </button>
                </div>

                {/* INSTANT MODE DETAILS */}
                {deliveryMode === 'instant' && (
                  <div className="bg-emerald-950/40 border border-emerald-800/40 rounded-2xl p-3.5 flex items-center justify-between text-xs text-emerald-300">
                    <div className="flex items-center space-x-3">
                      <div className="w-9 h-9 rounded-xl bg-emerald-900/80 border border-emerald-700 flex items-center justify-center text-emerald-300 flex-shrink-0 font-bold">
                        ⚡
                      </div>
                      <div>
                        <span className="font-bold text-white block">
                          {t('Express Post-Order Butchering', 'ऑर्डर के बाद ताज़ा कटिंग व डिलीवरी')}
                        </span>
                        <p className="text-[11px] text-emerald-400/90 mt-0.5">
                          {t('Estimated Delivery in 30-40 mins at your doorstep.', '30-40 मिनट में आपके घर पहुंचेगा।')}
                        </p>
                      </div>
                    </div>
                    <span className="bg-emerald-800/60 text-emerald-200 text-[10px] font-mono font-bold px-2 py-0.5 rounded-md">
                      ACTIVE
                    </span>
                  </div>
                )}

                {/* SCHEDULED MODE: DATE & TIME SLOT PICKER */}
                {deliveryMode === 'scheduled' && (
                  <div className="space-y-4 bg-stone-950 p-4 rounded-2xl border border-amber-900/40">
                    
                    {/* A. DATE CAROUSEL / SELECTOR */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-bold text-stone-300 flex items-center space-x-1.5">
                          <Calendar className="w-3.5 h-3.5 text-amber-400" />
                          <span>{t('Select Delivery Date (Next 7 Days):', 'डिलीवरी की तारीख चुनें:')}</span>
                        </label>
                        <span className="text-[10px] text-amber-400 font-mono font-bold">
                          {language === 'hi' ? selectedDateObj.fullFormattedHi : selectedDateObj.fullFormatted}
                        </span>
                      </div>

                      {/* 7 Days Cards */}
                      <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5">
                        {availableDates.map(d => {
                          const isSelected = selectedDateIso === d.isoString;
                          return (
                            <button
                              key={d.isoString}
                              type="button"
                              onClick={() => setSelectedDateIso(d.isoString)}
                              className={`p-2 rounded-xl text-center border transition-all cursor-pointer flex flex-col items-center justify-between ${
                                isSelected
                                  ? 'bg-amber-600 border-amber-400 text-white shadow-md scale-[1.02]'
                                  : 'bg-stone-900 border-stone-800 text-stone-300 hover:border-stone-700'
                              }`}
                            >
                              <span className={`text-[10px] uppercase font-bold ${
                                isSelected ? 'text-white' : d.isSunday ? 'text-amber-400 font-extrabold' : 'text-stone-400'
                              }`}>
                                {language === 'hi' ? d.dayNameHi : d.dayName}
                              </span>
                              <span className="text-base font-extrabold font-mono my-0.5">
                                {d.dateNum}
                              </span>
                              <span className={`text-[9px] ${isSelected ? 'text-amber-100' : 'text-stone-400'}`}>
                                {language === 'hi' ? d.monthNameHi : d.monthName}
                              </span>
                              {d.badge && (
                                <span className={`text-[8px] font-bold px-1 py-0.2 rounded mt-1 whitespace-nowrap ${
                                  isSelected ? 'bg-amber-900 text-amber-200' : 'bg-red-950 text-red-300 border border-red-800/40'
                                }`}>
                                  {language === 'hi' ? d.badgeHi : d.badge}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {/* Custom Specific Date input option */}
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[11px] text-stone-400">
                          {t('Or pick custom future date:', 'या कोई अन्य तारीख चुनें:')}
                        </span>
                        <input
                          type="date"
                          min={availableDates[0].isoString}
                          value={selectedDateIso}
                          onChange={(e) => {
                            if (e.target.value) {
                              setSelectedDateIso(e.target.value);
                            }
                          }}
                          className="bg-stone-900 border border-stone-700 text-white text-xs px-2.5 py-1 rounded-xl focus:outline-none focus:border-amber-500 font-mono cursor-pointer"
                        />
                      </div>
                    </div>

                    {/* B. TIME SLOTS SELECTOR */}
                    <div className="space-y-2 pt-2 border-t border-stone-800">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-bold text-stone-300 flex items-center space-x-1.5">
                          <Clock className="w-3.5 h-3.5 text-amber-400" />
                          <span>{t('Select Convenient Time Slot:', 'डिलीवरी का समय स्लॉट चुनें:')}</span>
                        </label>
                        <span className="text-[10px] text-emerald-400">
                          {t('Fresh Cut 45 Mins Prior', 'डिलीवरी से 45 मिनट पहले ताज़ा कटिंग')}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {TIME_SLOTS.map(slot => {
                          const isSelected = selectedTimeSlotId === slot.id;
                          return (
                            <div
                              key={slot.id}
                              onClick={() => setSelectedTimeSlotId(slot.id)}
                              className={`p-3 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                                isSelected
                                  ? 'bg-amber-950/50 border-amber-500 text-white shadow-md'
                                  : 'bg-stone-900 border-stone-800 text-stone-300 hover:border-stone-700'
                              }`}
                            >
                              <div className="flex items-center space-x-2.5">
                                <span className="text-xl flex-shrink-0">{slot.icon}</span>
                                <div>
                                  <div className="flex items-center space-x-1.5">
                                    <span className="font-mono font-bold text-xs text-white">
                                      {language === 'hi' ? slot.slotHi : slot.slot}
                                    </span>
                                    <span className={`text-[9px] px-1.5 py-0.2 rounded font-bold ${
                                      isSelected ? 'bg-amber-600 text-white' : 'bg-stone-800 text-stone-400'
                                    }`}>
                                      {language === 'hi' ? slot.tagHi : slot.tag}
                                    </span>
                                  </div>
                                  <p className="text-[10px] text-stone-400 mt-0.5">
                                    {language === 'hi' ? slot.titleHi : slot.title}
                                  </p>
                                </div>
                              </div>

                              <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                                isSelected ? 'border-amber-400 bg-amber-500 text-stone-950' : 'border-stone-700'
                              }`}>
                                {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Freshness Scheduling Guarantee Note */}
                    <div className="p-3 bg-stone-900/90 rounded-xl border border-stone-800 text-[11px] text-stone-300 flex items-start space-x-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-white block">{t('Zero Frozen Meat Guarantee', 'शून्य फ्रोजन गारंटी')}</strong>
                        <span className="text-stone-400">
                          {t(
                            'Your meat is butchered strictly 45 minutes prior to your selected slot, RO cleaned and vacuum sealed at 0°C - 4°C.',
                            'मीट आपके चुने हुए समय से ठीक 45 मिनट पहले काटा जाता है, आरओ से धोया जाता है और 0-4°C पर पैक किया जाता है।'
                          )}
                        </span>
                      </div>
                    </div>

                  </div>
                )}

              </div>

            </div>
          )}

          {/* ADD NEW ADDRESS FORM */}
          {step === 'address' && isAddingAddress && (
            <form onSubmit={handleSaveAddress} className="space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-stone-800">
                <span className="font-bold text-white text-xs sm:text-sm">{t('Enter Delivery Address', 'डिलीवरी पता भरें')}</span>
                <button
                  type="button"
                  onClick={() => setIsAddingAddress(false)}
                  className="text-stone-400 hover:text-white text-xs"
                >
                  {t('Cancel', 'रद्द करें')}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] text-stone-400 block mb-1">{t('Full Name', 'पूरा नाम')}</label>
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="e.g. Barkay Khan"
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-red-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-stone-400 block mb-1">{t('Phone Number', 'मोबाइल नंबर')}</label>
                  <input
                    type="tel"
                    required
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-red-500 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] text-stone-400 block mb-1">{t('Flat / House No / Street Address', 'मकान नंबर, गली व पता')}</label>
                <input
                  type="text"
                  required
                  value={newStreet}
                  onChange={(e) => setNewStreet(e.target.value)}
                  placeholder="e.g. Flat 301, Lakeview Enclave"
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-red-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] text-stone-400 block mb-1">{t('Landmark', 'लैंडमार्क')}</label>
                  <input
                    type="text"
                    value={newLandmark}
                    onChange={(e) => setNewLandmark(e.target.value)}
                    placeholder="Near City Park / Main Gate"
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-red-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-stone-400 block mb-1">{t('Pincode', 'पिनकोड')}</label>
                  <input
                    type="text"
                    required
                    value={newPincode}
                    onChange={(e) => setNewPincode(e.target.value)}
                    placeholder="560103"
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-red-500 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] text-stone-400 block mb-1">{t('Address Tag', 'पते का प्रकार')}</label>
                <div className="flex gap-2">
                  {(['home', 'work', 'other'] as const).map(tag => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setNewTag(tag)}
                      className={`flex-1 py-1.5 rounded-xl border text-xs font-bold capitalize transition-colors ${
                        newTag === tag ? 'bg-red-950 border-red-500 text-white' : 'bg-stone-800 border-stone-700 text-stone-400'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-2 bg-red-600 hover:bg-red-500 text-white font-bold py-2.5 rounded-xl text-xs shadow-lg cursor-pointer"
              >
                {t('Save & Use Address', 'सहेजें और उपयोग करें')}
              </button>
            </form>
          )}

          {/* STEP 2: PAYMENT GATEWAY SELECTION */}
          {step === 'payment' && (
            <div className="space-y-4">
              
              {/* Sticky Confirmation of Scheduled Delivery */}
              <div className="bg-stone-950 p-3 rounded-2xl border border-stone-800 flex items-center justify-between text-xs">
                <div className="space-y-0.5">
                  <span className="text-[10px] text-stone-400 block uppercase font-bold">{t('Delivery Scheduled To:', 'डिलीवरी शेड्यूल:')}</span>
                  <div className="flex items-center space-x-2 text-white font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-red-400" />
                    <span>{selectedAddress.name} ({selectedAddress.tag})</span>
                  </div>
                  <div className="text-amber-400 font-mono text-[11px] flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>
                      {deliveryMode === 'instant' 
                        ? t('Instant Express (30 - 40 Mins)', 'तुरंत एक्सप्रेस (30-40 मिनट)')
                        : `${language === 'hi' ? selectedDateObj.fullFormattedHi : selectedDateObj.fullFormatted} • ${language === 'hi' ? selectedSlotObj.slotHi : selectedSlotObj.slot}`
                      }
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setStep('address')}
                  className="text-xs text-amber-400 hover:underline font-bold px-2 py-1 bg-stone-900 rounded-lg border border-stone-700 cursor-pointer"
                >
                  {t('Change', 'बदलें')}
                </button>
              </div>

              {/* Payment Mode Selector Tabs */}
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5 p-1 bg-stone-950 rounded-2xl border border-stone-800 text-[11px]">
                <button
                  onClick={() => setSelectedPaymentMethod('upi')}
                  className={`p-2 rounded-xl font-bold flex flex-col items-center justify-center space-y-1 transition-colors cursor-pointer ${
                    selectedPaymentMethod === 'upi' ? 'bg-red-600 text-white shadow-md' : 'text-stone-400 hover:text-stone-200'
                  }`}
                >
                  <Smartphone className="w-4 h-4" />
                  <span>UPI</span>
                </button>

                <button
                  onClick={() => setSelectedPaymentMethod('card')}
                  className={`p-2 rounded-xl font-bold flex flex-col items-center justify-center space-y-1 transition-colors cursor-pointer ${
                    selectedPaymentMethod === 'card' ? 'bg-red-600 text-white shadow-md' : 'text-stone-400 hover:text-stone-200'
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Card</span>
                </button>

                <button
                  onClick={() => setSelectedPaymentMethod('netbanking')}
                  className={`p-2 rounded-xl font-bold flex flex-col items-center justify-center space-y-1 transition-colors cursor-pointer ${
                    selectedPaymentMethod === 'netbanking' ? 'bg-red-600 text-white shadow-md' : 'text-stone-400 hover:text-stone-200'
                  }`}
                >
                  <Building2 className="w-4 h-4" />
                  <span>NetBank</span>
                </button>

                <button
                  onClick={() => setSelectedPaymentMethod('wallet')}
                  className={`p-2 rounded-xl font-bold flex flex-col items-center justify-center space-y-1 transition-colors cursor-pointer ${
                    selectedPaymentMethod === 'wallet' ? 'bg-red-600 text-white shadow-md' : 'text-stone-400 hover:text-stone-200'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Wallets</span>
                </button>

                <button
                  onClick={() => setSelectedPaymentMethod('cod')}
                  className={`p-2 rounded-xl font-bold flex flex-col items-center justify-center space-y-1 transition-colors cursor-pointer ${
                    selectedPaymentMethod === 'cod' ? 'bg-red-600 text-white shadow-md' : 'text-stone-400 hover:text-stone-200'
                  }`}
                >
                  <Banknote className="w-4 h-4" />
                  <span>COD</span>
                </button>
              </div>

              {/* UPI Mode View */}
              {selectedPaymentMethod === 'upi' && (
                <div className="bg-stone-950 p-4 rounded-2xl border border-stone-800 space-y-3">
                  <span className="font-bold text-white text-xs block">
                    {t('Select Instant UPI App or Scan QR', 'यूपीआई ऐप या क्यूआर कोड चुनें')}
                  </span>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                    <button
                      onClick={() => setUpiOption('gpay')}
                      className={`p-2.5 rounded-xl border font-bold flex items-center justify-center space-x-1.5 transition-all ${
                        upiOption === 'gpay' ? 'bg-red-950 border-red-500 text-white' : 'bg-stone-900 border-stone-800 text-stone-300'
                      }`}
                    >
                      <span>🔵 Google Pay</span>
                    </button>

                    <button
                      onClick={() => setUpiOption('phonepe')}
                      className={`p-2.5 rounded-xl border font-bold flex items-center justify-center space-x-1.5 transition-all ${
                        upiOption === 'phonepe' ? 'bg-purple-950 border-purple-500 text-white' : 'bg-stone-900 border-stone-800 text-stone-300'
                      }`}
                    >
                      <span>🟣 PhonePe</span>
                    </button>

                    <button
                      onClick={() => setUpiOption('paytm')}
                      className={`p-2.5 rounded-xl border font-bold flex items-center justify-center space-x-1.5 transition-all ${
                        upiOption === 'paytm' ? 'bg-blue-950 border-blue-500 text-white' : 'bg-stone-900 border-stone-800 text-stone-300'
                      }`}
                    >
                      <span>🔷 Paytm UPI</span>
                    </button>

                    <button
                      onClick={() => setUpiOption('qr')}
                      className={`p-2.5 rounded-xl border font-bold flex items-center justify-center space-x-1.5 transition-all ${
                        upiOption === 'qr' ? 'bg-amber-950 border-amber-500 text-white' : 'bg-stone-900 border-stone-800 text-stone-300'
                      }`}
                    >
                      <QrCode className="w-3.5 h-3.5 text-amber-400" />
                      <span>QR Code</span>
                    </button>
                  </div>

                  {upiOption === 'qr' && (
                    <div className="p-4 bg-stone-900 rounded-2xl border border-stone-800 text-center space-y-2">
                      <div className="w-36 h-36 bg-white p-2 rounded-2xl mx-auto flex items-center justify-center shadow-lg">
                        <div className="w-full h-full bg-stone-950 p-1.5 rounded-lg flex flex-col justify-between">
                          <div className="flex justify-between">
                            <div className="w-7 h-7 bg-white rounded flex items-center justify-center"><div className="w-3 h-3 bg-black"></div></div>
                            <div className="w-7 h-7 bg-white rounded flex items-center justify-center"><div className="w-3 h-3 bg-black"></div></div>
                          </div>
                          <div className="flex justify-center items-center text-[8px] text-amber-400 font-mono font-bold">
                            TAZAMEAT UPI
                          </div>
                          <div className="flex justify-between">
                            <div className="w-7 h-7 bg-white rounded flex items-center justify-center"><div className="w-3 h-3 bg-black"></div></div>
                            <div className="w-3 h-3 bg-amber-400 rounded"></div>
                          </div>
                        </div>
                      </div>
                      <p className="text-[11px] text-stone-400">
                        {t('Scan using any UPI app (GPay, PhonePe, Paytm, BHIM, CRED)', 'किसी भी यूपीआई ऐप से स्कैन करें')}
                      </p>
                      <div className="font-mono font-bold text-amber-400 text-xs">tazameat.express@hdfcbank</div>
                    </div>
                  )}

                  {upiOption !== 'qr' && (
                    <div className="p-3 bg-stone-900 rounded-xl border border-stone-800 flex items-center justify-between text-xs">
                      <div>
                        <span className="font-bold text-white">{t('Fast 1-Click UPI Payment', '1-क्लिक फास्ट यूपीआई')}</span>
                        <p className="text-[11px] text-stone-400">{t('App notification will open to authorize payment', 'पेमेंट ऑथराइज करने के लिए ऐप नोटिफिकेशन खुलेगा')}</p>
                      </div>
                      <span className="text-emerald-400 font-bold font-mono">Instant Verified ✓</span>
                    </div>
                  )}
                </div>
              )}

              {/* Card Mode View */}
              {selectedPaymentMethod === 'card' && (
                <div className="bg-stone-950 p-4 rounded-2xl border border-stone-800 space-y-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">{t('Credit or Debit Card', 'क्रेडिट या डेबिट कार्ड')}</span>
                    <span className="text-[10px] text-emerald-400 font-mono font-bold">256-Bit Encrypted 🔒</span>
                  </div>

                  <div>
                    <label className="text-[10px] text-stone-400 block mb-1">{t('Card Number', 'कार्ड नंबर')}</label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-stone-900 border border-stone-700 rounded-xl px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-red-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] text-stone-400 block mb-1">{t('Expiry Date', 'एक्सपायरी डेट')}</label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="MM/YY"
                        className="w-full bg-stone-900 border border-stone-700 rounded-xl px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-red-500"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-stone-400 block mb-1">CVV</label>
                      <input
                        type="password"
                        maxLength={3}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="w-full bg-stone-900 border border-stone-700 rounded-xl px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-red-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] text-stone-400 block mb-1">{t('Name on Card', 'कार्ड पर नाम')}</label>
                    <input
                      type="text"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      className="w-full bg-stone-900 border border-stone-700 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-red-500"
                    />
                  </div>
                </div>
              )}

              {/* NetBanking View */}
              {selectedPaymentMethod === 'netbanking' && (
                <div className="bg-stone-950 p-4 rounded-2xl border border-stone-800 space-y-2.5 text-xs">
                  <span className="font-bold text-white block">{t('Select Popular Indian Bank', 'लोकप्रिय बैंक चुनें')}</span>
                  <div className="grid grid-cols-2 gap-2">
                    {['HDFC Bank', 'State Bank of India', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra', 'Punjab National Bank'].map(bank => (
                      <div
                        key={bank}
                        onClick={() => setSelectedBank(bank)}
                        className={`p-2.5 rounded-xl border cursor-pointer transition-all font-semibold ${
                          selectedBank === bank ? 'bg-red-950 border-red-500 text-white' : 'bg-stone-900 border-stone-800 text-stone-300'
                        }`}
                      >
                        🏦 {bank}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Wallet View */}
              {selectedPaymentMethod === 'wallet' && (
                <div className="bg-stone-950 p-4 rounded-2xl border border-stone-800 space-y-2.5 text-xs">
                  <span className="font-bold text-white block">{t('Digital Wallets & PayLater', 'डिजिटल वॉलेट्स')}</span>
                  <div className="space-y-2">
                    {['Paytm Wallet (Balance ₹420)', 'Amazon Pay Balance', 'MobiKwik ZIP PayLater', 'LazyPay'].map(w => (
                      <div key={w} className="p-3 rounded-xl bg-stone-900 border border-stone-800 flex items-center justify-between text-stone-200 cursor-pointer hover:border-stone-600">
                        <span>✨ {w}</span>
                        <span className="text-emerald-400 font-bold text-[10px]">Link & Pay</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* COD View */}
              {selectedPaymentMethod === 'cod' && (
                <div className="bg-stone-950 p-4 rounded-2xl border border-stone-800 space-y-2 text-xs">
                  <span className="font-bold text-white block">💵 {t('Cash / UPI on Delivery', 'कैश या यूपीआई ऑन डिलीवरी')}</span>
                  <p className="text-stone-300 leading-relaxed">
                    {t(
                      'Pay cash or scan rider’s live QR code when your insulated cold box is delivered at your doorstep.',
                      'जब डिलीवरी पार्टनर आपके घर पैकेट लेकर पहुंचे, तब कैश दें या राइडर के क्यूआर कोड से भुगतान करें।'
                    )}
                  </p>
                </div>
              )}

            </div>
          )}

          {/* OTP STEP (3D Secure Bank Flow) */}
          {step === 'otp' && (
            <div className="bg-stone-950 p-6 rounded-2xl border border-stone-800 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-emerald-950 border border-emerald-700 text-emerald-400 flex items-center justify-center mx-auto">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-white text-base">Verified by Visa / Mastercard 3D Secure</h4>
                <p className="text-xs text-stone-400 mt-1">
                  Enter the 4-digit demo authentication OTP sent to your registered mobile number ending in **491
                </p>
              </div>

              <div className="max-w-xs mx-auto">
                <input
                  type="text"
                  maxLength={4}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full bg-stone-900 border-2 border-red-500 rounded-2xl text-center text-2xl font-mono tracking-widest text-white py-2 focus:outline-none"
                />
                <span className="text-[10px] text-stone-400 block mt-1">Demo OTP prefilled: 7492</span>
              </div>

              <button
                onClick={processPaymentSuccess}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl shadow-lg transition-transform active:scale-95 cursor-pointer text-xs"
              >
                Confirm & Pay ₹{grandTotal}
              </button>
            </div>
          )}

          {/* PROCESSING STATE */}
          {step === 'processing' && (
            <div className="text-center py-12 space-y-4">
              <Loader2 className="w-12 h-12 text-red-500 animate-spin mx-auto" />
              <h4 className="font-bold text-white text-base">
                {t('Confirming Fresh Butchering & Packing...', 'ताज़ा कटिंग व पैकिंग कन्फर्म हो रही है...')}
              </h4>
              <p className="text-xs text-stone-400 max-w-sm mx-auto">
                {t(
                  'Contacting cold-chain dark store, reserving fresh cuts and assigning nearby delivery rider.',
                  'कोल्ड-चेन स्टोर से संपर्क और नज़दीकी डिलीवरी राइडर असाइन किया जा रहा है...'
                )}
              </p>
            </div>
          )}

        </div>

        {/* Footer sticky bar */}
        {step !== 'processing' && step !== 'otp' && (
          <div className="p-4 border-t border-stone-800 bg-stone-950 flex items-center justify-between">
            <div>
              <span className="text-[10px] text-stone-400 block">{t('Total Amount', 'कुल राशि')}</span>
              <span className="text-base sm:text-lg font-extrabold text-white font-mono">
                ₹{grandTotal}
              </span>
            </div>

            {step === 'address' ? (
              <button
                id="continue-to-payment-btn"
                onClick={() => setStep('payment')}
                className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold px-6 py-2.5 rounded-xl shadow-lg shadow-red-950/60 transition-transform active:scale-95 cursor-pointer text-xs flex items-center space-x-1.5"
              >
                <span>{t('Proceed to Payment', 'भुगतान के लिए आगे बढ़ें')}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                id="pay-now-btn"
                onClick={handleInitiatePayment}
                className="bg-gradient-to-r from-red-600 via-red-600 to-emerald-600 hover:from-red-500 hover:to-emerald-500 text-white font-bold px-6 py-2.5 rounded-xl shadow-lg shadow-red-950/60 transition-transform active:scale-95 cursor-pointer text-xs flex items-center space-x-1.5"
              >
                <Zap className="w-3.5 h-3.5 text-amber-300" />
                <span>{t(`Pay ₹${grandTotal} & Place Order`, `₹${grandTotal} का भुगतान करें`)}</span>
              </button>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

