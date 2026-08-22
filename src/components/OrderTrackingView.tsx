import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Navigation, 
  Phone, 
  MessageSquare, 
  ShieldCheck, 
  Snowflake, 
  Clock, 
  CheckCircle2, 
  MapPin, 
  Receipt, 
  Scissors, 
  PackageCheck, 
  Bike, 
  Star,
  ChevronRight,
  Sparkles,
  RefreshCw,
  X
} from 'lucide-react';
import { OrderStatus } from '../types';

export const OrderTrackingView: React.FC = () => {
  const { 
    activeOrder, 
    orders, 
    setActiveOrder, 
    advanceDemoOrderStatus, 
    setActiveReviewModalProduct,
    setActiveTab, 
    language, 
    t 
  } = useApp();

  const [isCallingRider, setIsCallingRider] = useState(false);
  const [isChattingRider, setIsChattingRider] = useState(false);
  const [chatMessages, setChatMessages] = useState<string[]>([
    'Rider: "Hello sir, I have picked up your sealed meat box with ice pack. On my way!"'
  ]);
  const [newChatText, setNewChatText] = useState('');
  const [showReceiptModal, setShowReceiptModal] = useState(false);

  const order = activeOrder || orders[0];

  if (!order) {
    return (
      <div className="bg-stone-900 border border-stone-800 rounded-3xl p-8 text-center text-stone-300 space-y-4 max-w-lg mx-auto">
        <Navigation className="w-12 h-12 text-stone-500 mx-auto" />
        <h3 className="text-lg font-bold text-white">{t('No Active Orders Found', 'कोई सक्रिय ऑर्डर नहीं मिला')}</h3>
        <p className="text-xs text-stone-400">
          {t('Place an order for fresh mutton or chicken to track live delivery with real-time temperature status.', 'लाइव डिलीवरी ट्रैक करने के लिए ताज़ा मीट ऑर्डर करें।')}
        </p>
        <button
          onClick={() => setActiveTab('home')}
          className="bg-red-600 hover:bg-red-500 text-white font-bold text-xs px-5 py-2.5 rounded-xl cursor-pointer"
        >
          {t('Order Fresh Meat Now', 'ताज़ा मीट ऑर्डर करें')}
        </button>
      </div>
    );
  }

  const stages: { key: OrderStatus; label: string; labelHi: string; desc: string; descHi: string; icon: any }[] = [
    {
      key: 'placed',
      label: 'Order Confirmed',
      labelHi: 'ऑर्डर कन्फर्म हुआ',
      desc: 'Order received at central butchery hub',
      descHi: 'केंद्रीय कसाई केंद्र पर ऑर्डर प्राप्त',
      icon: Clock,
    },
    {
      key: 'butchered_cleaning',
      label: 'Cleaned & Butchered',
      labelHi: 'कटिंग व आरओ सफाई',
      desc: '4-Stage RO wash & precision cuts',
      descHi: 'आरओ धुलाई व आपकी पसंद अनुसार कटिंग',
      icon: Scissors,
    },
    {
      key: 'quality_sealed',
      label: 'Quality Sealed (0-4°C)',
      labelHi: 'वैक्यूम सील (0-4°C)',
      desc: 'Insulated vacuum box with cold gel shield',
      descHi: 'कोल्ड-चेन सुरक्षा शील्ड के साथ पैक',
      icon: Snowflake,
    },
    {
      key: 'out_for_delivery',
      label: 'Out for Delivery',
      labelHi: 'डिलीवरी पार्टनर रवाना',
      desc: 'Rider on bike with temperature sensor',
      descHi: 'राइडर ताज़ा पैकेट लेकर निकल चुका है',
      icon: Bike,
    },
    {
      key: 'delivered',
      label: 'Delivered Fresh',
      labelHi: 'डिलीवर हुआ',
      desc: 'Arrived at your doorstep. Enjoy your meal!',
      descHi: 'आपके द्वार पर सुरक्षित पहुंच गया!',
      icon: CheckCircle2,
    },
  ];

  const getStageIndex = (status: OrderStatus) => {
    const idx = stages.findIndex(s => s.key === status);
    return idx === -1 ? 0 : idx;
  };

  const currentStageIndex = getStageIndex(order.status);

  const progressPercentages: Record<OrderStatus, number> = {
    placed: 20,
    butchered_cleaning: 42,
    quality_sealed: 68,
    out_for_delivery: 88,
    delivered: 100,
    cancelled: 0,
  };

  const currentProgress = progressPercentages[order.status] || 20;

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChatText.trim()) return;
    const userMsg = `You: "${newChatText.trim()}"`;
    setChatMessages(prev => [...prev, userMsg]);
    setNewChatText('');

    setTimeout(() => {
      setChatMessages(prev => [
        ...prev, 
        'Rider: "Understood sir! Reaching your gate in few minutes with the insulated pack."'
      ]);
    }, 1200);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto py-2 animate-fadeIn">
      
      {/* Centered Back to Store Action */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setActiveTab('home')}
          className="bg-stone-900 hover:bg-stone-800 text-stone-300 hover:text-white border border-stone-800 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer shadow-sm"
        >
          <span>←</span>
          <span>{t('Back to Meat Store (Chicken & Mutton)', '← दुकान पर वापस जाएं')}</span>
        </button>

        <span className="text-[11px] text-emerald-400 font-bold flex items-center space-x-1 bg-emerald-950/60 px-2.5 py-1 rounded-lg border border-emerald-800/40">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>{t('Live 0-4°C Cold Tracking', 'लाइव 0-4°C कोल्ड ट्रैकिंग')}</span>
        </span>
      </div>
      
      {/* Top Header Row with order switcher and demo status advancement */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-stone-900 p-4 rounded-2xl border border-stone-800 shadow-lg">
        <div>
          <div className="flex items-center space-x-2">
            <span className="font-extrabold text-base sm:text-lg text-white font-mono">
              Order #{order.id}
            </span>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
              order.status === 'delivered'
                ? 'bg-emerald-950 text-emerald-300 border border-emerald-700'
                : 'bg-red-950 text-red-300 border border-red-700 animate-pulse'
            }`}>
              {order.status.replace(/_/g, ' ')}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-400 mt-1">
            <span>{t('Placed at', 'ऑर्डर समय')}: <strong className="text-stone-300 font-mono">{order.statusTimestamps.placed || '11:15 AM'}</strong></span>
            <span>•</span>
            <span className="text-amber-400 font-medium">
              📅 {order.deliveryDate || 'Today'} ({order.deliverySlot})
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {/* Status Demo Fast-Forward Button */}
          {order.status !== 'delivered' && (
            <button
              id="advance-status-btn"
              onClick={() => advanceDemoOrderStatus(order.id)}
              className="bg-stone-800 hover:bg-stone-700 text-amber-300 border border-amber-500/40 text-xs font-bold px-3 py-1.5 rounded-xl transition-colors flex items-center space-x-1.5 cursor-pointer"
              title="Fast forward status step for live testing"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{t('Simulate Next Step', 'अगला चरण सिम्युलेट करें')}</span>
            </button>
          )}

          <button
            id="view-invoice-btn"
            onClick={() => setShowReceiptModal(true)}
            className="bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-bold px-3 py-1.5 rounded-xl border border-stone-700 flex items-center space-x-1 cursor-pointer"
          >
            <Receipt className="w-3.5 h-3.5" />
            <span>{t('Invoice Receipt', 'रसीद देखें')}</span>
          </button>
        </div>
      </div>

      {/* DYNAMIC PROGRESS BAR CARD */}
      <div 
        id="dynamic-order-progress-card"
        className="bg-stone-900 border border-stone-800 rounded-3xl p-4 sm:p-6 shadow-xl space-y-4"
      >
        {/* Progress Header */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-2.5">
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
              order.status === 'delivered' 
                ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' 
                : 'bg-red-950 text-red-400 border border-red-800'
            }`}>
              {order.status === 'delivered' ? (
                <CheckCircle2 className="w-4 h-4" />
              ) : order.status === 'out_for_delivery' ? (
                <Bike className="w-4 h-4 animate-bounce" />
              ) : order.status === 'quality_sealed' ? (
                <Snowflake className="w-4 h-4 animate-spin" style={{ animationDuration: '4s' }} />
              ) : order.status === 'butchered_cleaning' ? (
                <Scissors className="w-4 h-4" />
              ) : (
                <Clock className="w-4 h-4" />
              )}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-bold text-white text-xs sm:text-sm">
                  {t('Live Order Progress', 'ऑर्डर प्रगति लाइव स्थिति')}
                </h3>
                <span className="text-[10px] font-mono text-stone-400 bg-stone-950 px-2 py-0.5 rounded-full border border-stone-800">
                  {t('Step', 'चरण')} {currentStageIndex + 1} / 5
                </span>
              </div>
              <p className="text-[11px] text-amber-400 font-medium mt-0.5">
                {language === 'hi' ? stages[currentStageIndex]?.labelHi : stages[currentStageIndex]?.label}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <div className="text-right">
              <span className="text-[10px] text-stone-400 block font-medium">
                {order.status === 'delivered' ? t('Completed', 'पूर्ण हुआ') : t('In Progress', 'प्रगति पर है')}
              </span>
              <span className="font-extrabold font-mono text-base sm:text-lg text-white">
                {currentProgress}%
              </span>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-stone-950 border border-stone-800 flex items-center justify-center text-amber-400 font-mono font-bold text-xs">
              {currentProgress}%
            </div>
          </div>
        </div>

        {/* Dynamic Progress Bar Track with Smooth Gradient & Glowing Indicator */}
        <div className="space-y-2">
          <div className="relative w-full h-3 sm:h-3.5 bg-stone-950 rounded-full overflow-hidden border border-stone-800 p-0.5">
            {/* Animated Gradient Bar */}
            <div 
              className={`h-full rounded-full transition-all duration-700 ease-out relative ${
                order.status === 'delivered'
                  ? 'bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-400 shadow-lg shadow-emerald-950'
                  : 'bg-gradient-to-r from-red-600 via-amber-500 to-emerald-500 shadow-lg shadow-red-950'
              }`}
              style={{ width: `${currentProgress}%` }}
            >
              {/* Shimmer Light Reflection Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-60 animate-pulse" />
              
              {/* Glowing Leading Head Node */}
              {order.status !== 'delivered' && (
                <span className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-2.5 h-2.5 bg-white rounded-full shadow-md animate-ping" />
              )}
            </div>
          </div>

          {/* 5 Milestone Step Nodes Grid */}
          <div className="grid grid-cols-5 gap-1 pt-1.5 text-center">
            {stages.map((stage, idx) => {
              const isPassed = idx < currentStageIndex;
              const isCurrent = idx === currentStageIndex;
              const isPending = idx > currentStageIndex;
              const StageIcon = stage.icon;
              const stageTime = order.statusTimestamps[stage.key as keyof typeof order.statusTimestamps];

              return (
                <div key={stage.key} className="flex flex-col items-center group">
                  {/* Step Node Circle */}
                  <div className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-[10px] sm:text-xs transition-all ${
                    isPassed 
                      ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-900 border border-emerald-400' 
                      : isCurrent 
                      ? 'bg-red-600 text-white ring-4 ring-red-950/80 border border-red-400 scale-110 shadow-lg animate-pulse' 
                      : 'bg-stone-950 text-stone-500 border border-stone-800'
                  }`}>
                    {isPassed ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <StageIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    )}
                  </div>

                  {/* Step Label */}
                  <span className={`text-[9px] sm:text-[11px] mt-1.5 font-medium leading-tight line-clamp-1 transition-colors ${
                    isCurrent 
                      ? 'text-amber-300 font-bold' 
                      : isPassed 
                      ? 'text-stone-300' 
                      : 'text-stone-600'
                  }`}>
                    {language === 'hi' ? stage.labelHi : stage.label}
                  </span>

                  {/* Timestamp if available */}
                  {stageTime && (
                    <span className="text-[8px] sm:text-[9px] font-mono text-stone-500 mt-0.5 hidden sm:block">
                      {stageTime}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Live Stage Explanatory Callout Banner */}
        <div className="bg-stone-950/90 border border-stone-800 rounded-2xl p-3 sm:p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs">
          <div className="flex items-start sm:items-center space-x-2.5">
            <span className="text-amber-400 text-sm">💡</span>
            <div>
              <span className="text-stone-300 font-medium">
                {language === 'hi' ? stages[currentStageIndex]?.descHi : stages[currentStageIndex]?.desc}
              </span>
              <p className="text-[10px] text-stone-500 mt-0.5">
                {t('Strict 45-min post-order butchering & cold chain protection active.', 'ऑर्डर के बाद ताज़ा कटिंग व 0-4°C कोल्ड चेन सुरक्षा लागू।')}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 self-end sm:self-auto flex-shrink-0">
            <span className="bg-stone-900 text-cyan-300 text-[10px] font-mono font-bold px-2 py-1 rounded-lg border border-cyan-900/60 flex items-center space-x-1">
              <Snowflake className="w-3 h-3 text-cyan-400" />
              <span>{order.deliveryPartner?.temperatureReading || '2.4°C'}</span>
            </span>
            <span className="bg-stone-900 text-amber-300 text-[10px] font-mono font-bold px-2 py-1 rounded-lg border border-amber-900/60 flex items-center space-x-1">
              <Clock className="w-3 h-3 text-amber-400" />
              <span>{order.status === 'delivered' ? t('Delivered', 'डिलीवर') : `~${order.deliveryPartner?.estimatedMinutesRemaining || 12}m`}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid: Live Interactive Map + Realtime Status Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Live GPS Map Simulator (7 Cols) */}
        <div className="lg:col-span-7 bg-stone-900 border border-stone-800 rounded-3xl overflow-hidden shadow-xl flex flex-col">
          
          {/* Map canvas container */}
          <div className="relative h-72 sm:h-96 bg-stone-950 overflow-hidden flex items-center justify-center p-4">
            
            {/* Dark Styled Map Roads (SVG Layout) */}
            <svg className="w-full h-full absolute inset-0 opacity-70" viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="600" height="400" fill="#141416"/>
              
              {/* City Grid Lines / Blocks */}
              <rect x="40" y="40" width="120" height="100" rx="8" fill="#1c1d22" stroke="#2a2c34" strokeWidth="2"/>
              <rect x="200" y="40" width="160" height="100" rx="8" fill="#1c1d22" stroke="#2a2c34" strokeWidth="2"/>
              <rect x="400" y="40" width="160" height="100" rx="8" fill="#1c1d22" stroke="#2a2c34" strokeWidth="2"/>

              <rect x="40" y="180" width="120" height="90" rx="8" fill="#1c1d22" stroke="#2a2c34" strokeWidth="2"/>
              <rect x="200" y="180" width="160" height="90" rx="8" fill="#1c1d22" stroke="#2a2c34" strokeWidth="2"/>
              <rect x="400" y="180" width="160" height="90" rx="8" fill="#1c1d22" stroke="#2a2c34" strokeWidth="2"/>

              <rect x="40" y="310" width="220" height="70" rx="8" fill="#1c1d22" stroke="#2a2c34" strokeWidth="2"/>
              <rect x="300" y="310" width="260" height="70" rx="8" fill="#1c1d22" stroke="#2a2c34" strokeWidth="2"/>

              {/* Park & Lake Areas */}
              <circle cx="100" cy="90" r="30" fill="#13271e" stroke="#1c3e30" strokeWidth="1"/>
              <text x="75" y="93" fill="#34d399" fontSize="9" fontWeight="bold">Green Park</text>

              {/* Main Arterial Roadways */}
              <path d="M 0 160 L 600 160" stroke="#333742" strokeWidth="18" />
              <path d="M 0 160 L 600 160" stroke="#f59e0b" strokeWidth="2" strokeDasharray="6 6" />

              <path d="M 180 0 L 180 400" stroke="#333742" strokeWidth="16" />
              <path d="M 380 0 L 380 400" stroke="#333742" strokeWidth="16" />

              {/* Active Delivery Path (Glowing Route from Central Hub to Customer) */}
              <path 
                d="M 90 70 L 180 160 L 380 160 L 480 230 L 480 320" 
                stroke="#ef4444" 
                strokeWidth="5" 
                strokeLinecap="round" 
                strokeDasharray="8 6"
                className="animate-pulse"
              />

              {/* Central Meat Hub Node */}
              <g transform="translate(90, 70)">
                <circle r="14" fill="#991b1b" stroke="#f87171" strokeWidth="2"/>
                <text x="-7" y="4" fill="#ffffff" fontSize="11" fontWeight="bold">🥩</text>
                <text x="-40" y="24" fill="#fca5a5" fontSize="10" fontWeight="bold">TazaMeat Dark Store</text>
              </g>

              {/* Customer Doorstep Node */}
              <g transform="translate(480, 320)">
                <circle r="14" fill="#047857" stroke="#34d399" strokeWidth="2"/>
                <text x="-7" y="4" fill="#ffffff" fontSize="11" fontWeight="bold">🏠</text>
                <text x="-35" y="24" fill="#6ee7b7" fontSize="10" fontWeight="bold">Your Doorstep</text>
              </g>

              {/* Moving Delivery Partner Motorcycle */}
              {order.status === 'out_for_delivery' && (
                <g transform="translate(380, 160)" className="animate-bounce">
                  <circle r="16" fill="#f59e0b" stroke="#ffffff" strokeWidth="2" className="shadow-lg"/>
                  <text x="-8" y="5" fill="#000000" fontSize="12" fontWeight="bold">🛵</text>
                </g>
              )}
            </svg>

            {/* Floating Live Temperature Gauge & Sensor */}
            <div className="absolute top-4 left-4 bg-stone-900/90 backdrop-blur-md p-3 rounded-2xl border border-stone-700 shadow-xl flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-cyan-950 border border-cyan-700 flex items-center justify-center text-cyan-400">
                <Snowflake className="w-5 h-5 animate-spin" style={{ animationDuration: '6s' }} />
              </div>
              <div>
                <span className="text-[10px] text-stone-400 block uppercase tracking-wider font-semibold">
                  {t('Live Cold Shield', 'लाइव तापमान')}
                </span>
                <span className="font-extrabold text-white text-sm font-mono text-cyan-300">
                  {order.deliveryPartner?.temperatureReading || '2.4°C Chilled'}
                </span>
              </div>
            </div>

            {/* Floating Live ETA Pill */}
            <div className="absolute top-4 right-4 bg-stone-900/90 backdrop-blur-md p-3 rounded-2xl border border-stone-700 shadow-xl flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-red-950 border border-red-700 flex items-center justify-center text-red-400">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-stone-400 block uppercase tracking-wider font-semibold">
                  {t('Estimated ETA', 'पहुंचने का समय')}
                </span>
                <span className="font-extrabold text-white text-sm font-mono text-amber-400">
                  {order.status === 'delivered' ? t('Delivered', 'डिलीवर') : `~${order.deliveryPartner?.estimatedMinutesRemaining || 12} Mins`}
                </span>
              </div>
            </div>

            {/* Bottom Floating Delivery Address on Map */}
            <div className="absolute bottom-4 left-4 right-4 bg-stone-900/90 backdrop-blur-md p-3 rounded-2xl border border-stone-700 shadow-xl flex items-center justify-between text-xs">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-red-500 flex-shrink-0" />
                <span className="text-stone-300 truncate max-w-[260px] sm:max-w-md">
                  {order.deliveryAddress.street}, {order.deliveryAddress.area}
                </span>
              </div>
              <span className="bg-stone-800 text-stone-300 font-mono text-[10px] px-2 py-0.5 rounded font-bold">
                {order.deliveryAddress.pincode}
              </span>
            </div>

          </div>

          {/* Delivery Partner Details & Instant Call/Chat Section */}
          {order.deliveryPartner && (
            <div className="p-4 bg-stone-950 border-t border-stone-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center space-x-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-amber-600 to-red-600 flex items-center justify-center text-white font-extrabold text-sm shadow-md">
                  RK
                </div>
                <div>
                  <div className="flex items-center space-x-1.5">
                    <h4 className="font-bold text-white text-xs sm:text-sm">{order.deliveryPartner.name}</h4>
                    <span className="bg-amber-400/20 text-amber-300 text-[10px] font-bold px-1.5 py-0.2 rounded flex items-center space-x-0.5">
                      <Star className="w-2.5 h-2.5 fill-amber-400" />
                      <span>{order.deliveryPartner.rating}</span>
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-400 font-mono mt-0.5">
                    {order.deliveryPartner.vehicleNumber} • {t('Insulated Cold Bag', 'इंसुलेटेड बैग')}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  id="call-rider-btn"
                  onClick={() => setIsCallingRider(true)}
                  className="bg-stone-800 hover:bg-stone-700 text-emerald-400 border border-emerald-700/50 p-2.5 rounded-xl font-bold text-xs flex items-center space-x-1.5 cursor-pointer transition-transform active:scale-95"
                >
                  <Phone className="w-4 h-4" />
                  <span>{t('Call Partner', 'कॉल करें')}</span>
                </button>

                <button
                  id="chat-rider-btn"
                  onClick={() => setIsChattingRider(true)}
                  className="bg-stone-800 hover:bg-stone-700 text-cyan-400 border border-cyan-700/50 p-2.5 rounded-xl font-bold text-xs flex items-center space-x-1.5 cursor-pointer transition-transform active:scale-95"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{t('Chat', 'चैट करें')}</span>
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Right Column: 5-Stage Live Status Pipeline & Order Items (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* 5-Stage Progress Stepper */}
          <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 shadow-xl space-y-4">
            <h3 className="font-bold text-white text-sm sm:text-base flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span>{t('Live Cold-Chain Tracking', 'लाइव ट्रैकिंग स्टेटस')}</span>
            </h3>

            <div className="space-y-4 relative before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-stone-800">
              {stages.map((stage, idx) => {
                const isPassed = idx < currentStageIndex;
                const isCurrent = idx === currentStageIndex;
                const IconComponent = stage.icon;
                const timeStr = order.statusTimestamps[stage.key as keyof typeof order.statusTimestamps];

                return (
                  <div key={stage.key} className="flex items-start space-x-3.5 relative z-10">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                      isPassed 
                        ? 'bg-emerald-600 text-white shadow-md shadow-emerald-950' 
                        : isCurrent 
                        ? 'bg-red-600 text-white ring-4 ring-red-950 animate-pulse' 
                        : 'bg-stone-800 text-stone-500'
                    }`}>
                      <IconComponent className="w-3.5 h-3.5" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className={`font-bold text-xs ${
                          isPassed || isCurrent ? 'text-white' : 'text-stone-400'
                        }`}>
                          {language === 'hi' ? stage.labelHi : stage.label}
                        </h4>
                        {timeStr && (
                          <span className="text-[10px] font-mono text-stone-400 bg-stone-950 px-1.5 py-0.5 rounded">
                            {timeStr}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-stone-400 mt-0.5">
                        {language === 'hi' ? stage.descHi : stage.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Leave Review Prompt if Delivered */}
            {order.status === 'delivered' && (
              <div className="bg-amber-950/40 border border-amber-800/40 p-3 rounded-2xl text-center space-y-2 mt-4">
                <span className="font-bold text-amber-300 text-xs block">
                  {t('How was the meat tenderness & freshness?', 'मीट की ताजगी और स्वाद कैसा लगा?')}
                </span>
                <button
                  onClick={() => setActiveReviewModalProduct(order.items[0]?.product || null)}
                  className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs px-4 py-2 rounded-xl transition-colors cursor-pointer"
                >
                  ⭐ {t('Rate & Write Review (+50 Pts)', 'रेटिंग व रिव्यू दें')}
                </button>
              </div>
            )}
          </div>

          {/* Ordered Meat Items Quick Card */}
          <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 shadow-xl space-y-3">
            <h4 className="font-bold text-white text-xs sm:text-sm">{t('Items in this Delivery', 'इस डिलीवरी के आइटम')}</h4>
            <div className="space-y-2.5">
              {order.items.map(item => (
                <div key={item.id} className="flex items-center justify-between text-xs bg-stone-950 p-2.5 rounded-xl border border-stone-800">
                  <div className="flex items-center space-x-2.5 min-w-0">
                    <img 
                      src={item.product.imageUrl} 
                      alt={item.product.name} 
                      className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="truncate">
                      <p className="font-bold text-white truncate">{language === 'hi' ? item.product.nameHi : item.product.name}</p>
                      <p className="text-[10px] text-stone-400">Qty: {item.quantity} • {item.selectedCut || 'Standard Cut'}</p>
                    </div>
                  </div>
                  <span className="font-bold text-white font-mono flex-shrink-0">
                    ₹{item.product.price * item.quantity}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-stone-800 flex justify-between text-xs text-stone-300">
              <span>{t('Total Paid via', 'भुगतान माध्यम')}: <strong className="uppercase text-amber-400">{order.paymentMethod}</strong></span>
              <span className="font-bold text-white font-mono">₹{order.total}</span>
            </div>
          </div>

        </div>

      </div>

      {/* RIDER CALL SIMULATOR DIALOG */}
      {isCallingRider && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-stone-900 border border-stone-700 text-stone-100 rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-950 border-2 border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto animate-pulse">
              <Phone className="w-8 h-8" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">Calling {order.deliveryPartner?.name}</h4>
              <p className="text-xs text-stone-400 font-mono mt-1">{order.deliveryPartner?.phone}</p>
              <p className="text-xs text-emerald-400 mt-2 font-semibold">"Connecting via encrypted VoIP bridge..."</p>
            </div>
            <button
              onClick={() => setIsCallingRider(false)}
              className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-2.5 rounded-xl text-xs cursor-pointer"
            >
              End Call
            </button>
          </div>
        </div>
      )}

      {/* RIDER CHAT SIMULATOR DIALOG */}
      {isChattingRider && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-stone-900 border border-stone-700 text-stone-100 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl flex flex-col h-[480px]">
            <div className="p-3.5 bg-stone-950 border-b border-stone-800 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-7 h-7 rounded-lg bg-red-950 border border-red-800 flex items-center justify-center text-red-400">
                  <Bike className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-xs">{order.deliveryPartner?.name}</h4>
                  <span className="text-[10px] text-emerald-400">Online • On the bike</span>
                </div>
              </div>
              <button 
                onClick={() => setIsChattingRider(false)}
                className="text-stone-400 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 p-3.5 overflow-y-auto space-y-2 text-xs">
              {chatMessages.map((msg, i) => (
                <div 
                  key={i} 
                  className={`p-2.5 rounded-xl max-w-[80%] ${
                    msg.startsWith('You:') 
                      ? 'bg-red-600 text-white ml-auto' 
                      : 'bg-stone-800 text-stone-200 mr-auto'
                  }`}
                >
                  {msg}
                </div>
              ))}
            </div>

            <form onSubmit={handleSendChat} className="p-3 bg-stone-950 border-t border-stone-800 flex gap-2">
              <input
                type="text"
                value={newChatText}
                onChange={(e) => setNewChatText(e.target.value)}
                placeholder="Type delivery instruction..."
                className="flex-1 bg-stone-900 border border-stone-700 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-red-500"
              />
              <button
                type="submit"
                className="bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-xl text-xs font-bold cursor-pointer"
              >
                Send
              </button>
            </form>
          </div>
        </div>
      )}

      {/* INVOICE / RECEIPT MODAL */}
      {showReceiptModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-stone-900 border border-stone-700 text-stone-100 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-stone-800">
              <div className="flex items-center space-x-2">
                <Receipt className="w-5 h-5 text-red-500" />
                <h3 className="font-bold text-white text-base">Tax Invoice & Butchery Certificate</h3>
              </div>
              <button onClick={() => setShowReceiptModal(false)} className="text-stone-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-stone-400">Invoice No:</span>
                <span className="font-mono text-white">INV-{order.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400">Delivery Scheduled:</span>
                <span className="text-amber-400 font-medium">{order.deliveryDate || 'Today'} • {order.deliverySlot}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400">FSSAI License:</span>
                <span className="font-mono text-amber-400">11223344556677</span>
              </div>

              <div className="p-3 bg-stone-950 rounded-xl space-y-1.5 border border-stone-800">
                <span className="font-bold text-white block mb-1">Itemized Breakdown:</span>
                {order.items.map(item => (
                  <div key={item.id} className="flex justify-between text-stone-300">
                    <span>{item.product.name} (x{item.quantity})</span>
                    <span className="font-mono">₹{item.product.price * item.quantity}</span>
                  </div>
                ))}
                <div className="pt-2 border-t border-stone-800 flex justify-between font-bold text-white">
                  <span>Grand Total Paid:</span>
                  <span className="font-mono text-amber-400">₹{order.total}</span>
                </div>
              </div>

              <div className="bg-emerald-950/50 border border-emerald-700/50 p-2.5 rounded-xl text-emerald-300 text-[11px]">
                ✓ Cold-Chain Certified: Butchered in sterile 4°C facility. Zero chemical preservatives.
              </div>
            </div>

            <button
              onClick={() => {
                alert('Tax invoice receipt downloaded to your device.');
                setShowReceiptModal(false);
              }}
              className="w-full bg-stone-800 hover:bg-stone-700 text-stone-100 font-bold py-2.5 rounded-xl text-xs border border-stone-600 cursor-pointer"
            >
              Download PDF Receipt
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
