import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  User, 
  MapPin, 
  ShoppingBag, 
  Clock, 
  Phone, 
  Mail, 
  Languages, 
  ShieldCheck, 
  ChevronRight, 
  Plus, 
  X, 
  CheckCircle2, 
  Store, 
  Receipt,
  Headphones,
  Edit2
} from 'lucide-react';
import { DeliveryAddress } from '../types';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({ isOpen, onClose }) => {
  const { 
    language, 
    setLanguage, 
    selectedAddress, 
    setSelectedAddress, 
    addresses, 
    addAddress,
    orders, 
    activeOrder, 
    setActiveOrder, 
    setActiveTab, 
    setIsStoreControlOpen,
    t 
  } = useApp();

  const [activeSubTab, setActiveSubTab] = useState<'profile' | 'addresses' | 'orders'>('profile');
  const [userName, setUserName] = useState('Mohd Barkat');
  const [userPhone, setUserPhone] = useState('+91 98765 43210');
  const [userEmail, setUserEmail] = useState('mdbarkay93@gmail.com');
  const [isEditingUser, setIsEditingUser] = useState(false);
  const [isAddingNewAddress, setIsAddingNewAddress] = useState(false);

  // New address form state
  const [newAddrName, setNewAddrName] = useState('My Residence');
  const [newAddrPhone, setNewAddrPhone] = useState('+91 98765 43210');
  const [newAddrStreet, setNewAddrStreet] = useState('');
  const [newAddrArea, setNewAddrArea] = useState('Indiranagar');
  const [newAddrCity, setNewAddrCity] = useState('Bengaluru');
  const [newAddrPincode, setNewAddrPincode] = useState('560038');
  const [newAddrTag, setNewAddrTag] = useState<'home' | 'work' | 'other'>('home');

  if (!isOpen) return null;

  const handleAddNewAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddrStreet.trim()) return;

    addAddress({
      name: newAddrName.trim() || 'Home',
      phone: newAddrPhone.trim() || userPhone,
      street: newAddrStreet.trim(),
      area: newAddrArea.trim(),
      city: newAddrCity.trim(),
      pincode: newAddrPincode.trim(),
      tag: newAddrTag,
      isDefault: false
    });

    setIsAddingNewAddress(false);
    setNewAddrStreet('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div 
        id="profile-modal-container"
        className="bg-stone-900 border border-stone-800 text-stone-100 rounded-t-3xl sm:rounded-3xl max-w-xl w-full max-h-[88vh] flex flex-col shadow-2xl overflow-hidden animate-slideUp"
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-stone-800 flex items-center justify-between bg-stone-950/80">
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-red-600 to-amber-600 text-white flex items-center justify-center font-bold text-lg shadow-md border border-red-500/40">
              <User className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-bold text-white text-base sm:text-lg">{userName}</h3>
                <span className="bg-emerald-950 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-800/60 flex items-center space-x-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  <span>Verified Buyer</span>
                </span>
              </div>
              <p className="text-xs text-stone-400 font-mono">{userPhone}</p>
            </div>
          </div>

          <button 
            id="close-profile-btn"
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-white bg-stone-800 hover:bg-stone-700 rounded-xl transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sub-tabs */}
        <div className="grid grid-cols-3 border-b border-stone-800 bg-stone-950 text-xs font-bold text-center">
          <button
            onClick={() => setActiveSubTab('profile')}
            className={`py-3 transition-colors cursor-pointer border-b-2 ${
              activeSubTab === 'profile' 
                ? 'border-red-500 text-red-400 bg-stone-900/50' 
                : 'border-transparent text-stone-400 hover:text-stone-200'
            }`}
          >
            👤 {t('My Profile', 'प्रोफाइल')}
          </button>
          <button
            onClick={() => setActiveSubTab('addresses')}
            className={`py-3 transition-colors cursor-pointer border-b-2 ${
              activeSubTab === 'addresses' 
                ? 'border-red-500 text-red-400 bg-stone-900/50' 
                : 'border-transparent text-stone-400 hover:text-stone-200'
            }`}
          >
            📍 {t('Saved Addresses', 'पते')} ({addresses.length})
          </button>
          <button
            onClick={() => setActiveSubTab('orders')}
            className={`py-3 transition-colors cursor-pointer border-b-2 ${
              activeSubTab === 'orders' 
                ? 'border-red-500 text-red-400 bg-stone-900/50' 
                : 'border-transparent text-stone-400 hover:text-stone-200'
            }`}
          >
            🛍️ {t('Order History', 'ऑर्डर इतिहास')} ({orders.length})
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4 flex-1 text-xs sm:text-sm">
          
          {/* TAB 1: USER PROFILE & SETTINGS */}
          {activeSubTab === 'profile' && (
            <div className="space-y-4">
              
              {/* Profile Card */}
              <div className="bg-stone-950 p-4 rounded-2xl border border-stone-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase font-bold text-stone-400">{t('Personal Details', 'व्यक्तिगत विवरण')}</span>
                  <button
                    onClick={() => setIsEditingUser(!isEditingUser)}
                    className="text-xs text-amber-400 hover:underline font-bold flex items-center space-x-1 cursor-pointer"
                  >
                    <Edit2 className="w-3 h-3" />
                    <span>{isEditingUser ? t('Done', 'पूर्ण') : t('Edit', 'संशोधन')}</span>
                  </button>
                </div>

                {isEditingUser ? (
                  <div className="space-y-2.5">
                    <div>
                      <label className="text-[11px] text-stone-400 block mb-1">Full Name</label>
                      <input
                        type="text"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        className="w-full bg-stone-900 border border-stone-700 text-white rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-red-500"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] text-stone-400 block mb-1">Phone Number</label>
                      <input
                        type="tel"
                        value={userPhone}
                        onChange={(e) => setUserPhone(e.target.value)}
                        className="w-full bg-stone-900 border border-stone-700 text-white rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-red-500 font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] text-stone-400 block mb-1">Email Address</label>
                      <input
                        type="email"
                        value={userEmail}
                        onChange={(e) => setUserEmail(e.target.value)}
                        className="w-full bg-stone-900 border border-stone-700 text-white rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-red-500 font-mono"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="bg-stone-900/80 p-3 rounded-xl border border-stone-800">
                      <span className="text-stone-400 text-[10px] block">{t('Name', 'नाम')}</span>
                      <strong className="text-white text-sm">{userName}</strong>
                    </div>
                    <div className="bg-stone-900/80 p-3 rounded-xl border border-stone-800">
                      <span className="text-stone-400 text-[10px] block">{t('Phone', 'फोन')}</span>
                      <strong className="text-amber-400 font-mono text-xs">{userPhone}</strong>
                    </div>
                    <div className="bg-stone-900/80 p-3 rounded-xl border border-stone-800 sm:col-span-2">
                      <span className="text-stone-400 text-[10px] block">{t('Email', 'ईमेल')}</span>
                      <span className="text-stone-200 font-mono text-xs">{userEmail}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Language Preferences */}
              <div className="bg-stone-950 p-4 rounded-2xl border border-stone-800 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 bg-stone-900 rounded-xl text-amber-400 border border-stone-800">
                    <Languages className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-xs sm:text-sm">
                      {t('App Display Language', 'ऐप की भाषा चुनें')}
                    </h4>
                    <p className="text-[11px] text-stone-400">
                      {language === 'en' ? 'Currently viewing in English' : 'वर्तमान में हिंदी में सक्रिय'}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
                  className="bg-stone-800 hover:bg-stone-700 text-white font-bold px-3 py-1.5 rounded-xl border border-stone-700 text-xs cursor-pointer"
                >
                  {language === 'en' ? '🇮🇳 हिंदी में बदलें' : '🇬🇧 Switch to English'}
                </button>
              </div>

              {/* Halal & Hygiene Trust Pledge */}
              <div className="bg-gradient-to-br from-red-950/40 to-stone-950 p-4 rounded-2xl border border-red-900/40 space-y-2">
                <div className="flex items-center space-x-2 text-emerald-400 font-bold text-xs">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{t('100% Halal & Clean Guarantee', '100% हलाल व शुद्धता गारंटी')}</span>
                </div>
                <p className="text-[11px] text-stone-300 leading-relaxed">
                  {t(
                    'All meat is freshly butchered strictly after order placement, washed in 4-stage RO mineral water and packed at 0°C-4°C cold chain.',
                    'सभी मीट केवल आपके ऑर्डर के बाद ही काटा जाता है, 4-स्टेज आरओ पानी से धुलाई होती है और 0-4°C चिल्ड पैक में पहुंचाया जाता है।'
                  )}
                </p>
                <span className="text-[10px] font-mono text-amber-400 block">FSSAI Lic No: 11223344556677</span>
              </div>

              {/* Support helpline */}
              <div className="bg-stone-950 p-3.5 rounded-2xl border border-stone-800 flex items-center justify-between text-xs text-stone-300">
                <div className="flex items-center space-x-2">
                  <Headphones className="w-4 h-4 text-amber-400" />
                  <span>{t('Customer Support & Butcher Helpline:', 'कस्टमर केयर व सहायता:')}</span>
                </div>
                <span className="font-mono font-bold text-amber-400">+91 98450 12894</span>
              </div>

            </div>
          )}

          {/* TAB 2: SAVED ADDRESSES */}
          {activeSubTab === 'addresses' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white text-xs">{t('Delivery Locations', 'डिलीवरी पते')}</span>
                <button
                  onClick={() => setIsAddingNewAddress(!isAddingNewAddress)}
                  className="text-xs text-amber-400 hover:text-amber-300 font-bold flex items-center space-x-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{isAddingNewAddress ? t('Cancel', 'रद्द करें') : t('Add New Address', 'नया पता जोड़ें')}</span>
                </button>
              </div>

              {/* Add New Address Form */}
              {isAddingNewAddress && (
                <form onSubmit={handleAddNewAddress} className="bg-stone-950 p-4 rounded-2xl border border-amber-900/60 space-y-3">
                  <h4 className="text-xs font-bold text-amber-400">{t('Add Delivery Address', 'नया डिलीवरी पता जोड़ें')}</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div>
                      <label className="text-[10px] text-stone-400 block mb-0.5">Address Nickname</label>
                      <input
                        type="text"
                        value={newAddrName}
                        onChange={(e) => setNewAddrName(e.target.value)}
                        placeholder="Home / Flat 402"
                        className="w-full bg-stone-900 border border-stone-700 text-white rounded-xl px-2.5 py-1.5 text-xs focus:outline-none focus:border-red-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-stone-400 block mb-0.5">Contact Phone</label>
                      <input
                        type="tel"
                        value={newAddrPhone}
                        onChange={(e) => setNewAddrPhone(e.target.value)}
                        className="w-full bg-stone-900 border border-stone-700 text-white rounded-xl px-2.5 py-1.5 text-xs focus:outline-none focus:border-red-500 font-mono"
                        required
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-[10px] text-stone-400 block mb-0.5">House / Flat / Street Name</label>
                      <input
                        type="text"
                        value={newAddrStreet}
                        onChange={(e) => setNewAddrStreet(e.target.value)}
                        placeholder="e.g. #42, 2nd Main, 100ft Road"
                        className="w-full bg-stone-900 border border-stone-700 text-white rounded-xl px-2.5 py-1.5 text-xs focus:outline-none focus:border-red-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-stone-400 block mb-0.5">Area / Locality</label>
                      <input
                        type="text"
                        value={newAddrArea}
                        onChange={(e) => setNewAddrArea(e.target.value)}
                        className="w-full bg-stone-900 border border-stone-700 text-white rounded-xl px-2.5 py-1.5 text-xs focus:outline-none focus:border-red-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-stone-400 block mb-0.5">Pincode</label>
                      <input
                        type="text"
                        value={newAddrPincode}
                        onChange={(e) => setNewAddrPincode(e.target.value)}
                        className="w-full bg-stone-900 border border-stone-700 text-white rounded-xl px-2.5 py-1.5 text-xs focus:outline-none focus:border-red-500 font-mono"
                        required
                      />
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 pt-1">
                    <span className="text-[11px] text-stone-400">Tag:</span>
                    {(['home', 'work', 'other'] as const).map(tag => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => setNewAddrTag(tag)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold uppercase transition-colors cursor-pointer ${
                          newAddrTag === tag ? 'bg-amber-600 text-white' : 'bg-stone-900 text-stone-400 border border-stone-700'
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-2 rounded-xl text-xs shadow-md cursor-pointer"
                  >
                    {t('Save Address', 'पता सहेजें')}
                  </button>
                </form>
              )}

              {/* Addresses List */}
              <div className="space-y-2.5">
                {addresses.map(addr => {
                  const isSelected = selectedAddress.id === addr.id;
                  return (
                    <div
                      key={addr.id}
                      onClick={() => setSelectedAddress(addr)}
                      className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start justify-between ${
                        isSelected 
                          ? 'bg-red-950/40 border-red-500 text-white shadow-md' 
                          : 'bg-stone-950 border-stone-800 text-stone-300 hover:border-stone-700'
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <div className={`p-2 rounded-xl mt-0.5 ${isSelected ? 'bg-red-600 text-white' : 'bg-stone-800 text-stone-400'}`}>
                          <MapPin className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-bold text-white text-xs sm:text-sm">{addr.name}</span>
                            <span className="bg-stone-800 text-stone-300 text-[10px] font-bold px-2 py-0.2 rounded uppercase">
                              {addr.tag}
                            </span>
                            {isSelected && (
                              <span className="bg-emerald-950 text-emerald-300 text-[9px] font-bold px-1.5 py-0.2 rounded">
                                ACTIVE
                              </span>
                            )}
                          </div>
                          <p className="text-stone-300 text-xs mt-1 leading-snug">{addr.street}</p>
                          <p className="text-stone-400 text-[11px] mt-0.5">{addr.area}, {addr.city} - {addr.pincode}</p>
                          <p className="text-stone-400 text-[11px] font-mono mt-0.5">Phone: {addr.phone}</p>
                        </div>
                      </div>

                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                        isSelected ? 'bg-red-600 border-red-500 text-white' : 'border-stone-700'
                      }`}>
                        {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: ORDER HISTORY */}
          {activeSubTab === 'orders' && (
            <div className="space-y-3">
              <span className="font-bold text-white text-xs block">{t('Your Meat Orders', 'आपके ऑर्डर्स')}</span>
              
              {orders.length === 0 ? (
                <div className="bg-stone-950 p-6 rounded-2xl border border-stone-800 text-center space-y-2">
                  <ShoppingBag className="w-8 h-8 text-stone-600 mx-auto" />
                  <p className="text-xs text-stone-400">{t('No past orders found', 'कोई पुराना ऑर्डर नहीं मिला')}</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {orders.map(ord => (
                    <div
                      key={ord.id}
                      className="bg-stone-950 p-4 rounded-2xl border border-stone-800 space-y-2.5 hover:border-stone-700 transition-colors"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center space-x-2">
                          <span className="font-mono font-bold text-white">#{ord.id}</span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                            ord.status === 'delivered' 
                              ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' 
                              : 'bg-amber-950 text-amber-300 border border-amber-800 animate-pulse'
                          }`}>
                            {ord.status.replace(/_/g, ' ')}
                          </span>
                        </div>
                        <span className="text-[11px] text-stone-400 font-mono">
                          {new Date(ord.createdAt).toLocaleDateString()}
                        </span>
                      </div>

                      <div className="space-y-1 py-1 border-y border-stone-900 text-xs">
                        {ord.items.map(item => (
                          <div key={item.id} className="flex justify-between text-stone-300 text-xs">
                            <span className="truncate max-w-[200px]">{item.quantity}x {item.product.name}</span>
                            <span className="font-mono text-stone-400">₹{item.product.price * item.quantity}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-1 text-xs">
                        <div>
                          <span className="text-stone-400 text-[11px] block">{t('Total Amount Paid', 'कुल भुगतान')}</span>
                          <strong className="font-mono text-sm text-amber-400">₹{ord.total}</strong>
                        </div>

                        <button
                          onClick={() => {
                            setActiveOrder(ord);
                            setActiveTab('tracking');
                            onClose();
                          }}
                          className="bg-stone-900 hover:bg-stone-800 text-stone-200 hover:text-white border border-stone-700 px-3 py-1.5 rounded-xl font-bold text-xs flex items-center space-x-1 cursor-pointer"
                        >
                          <span>{t('View Status & Receipt', 'स्टेटस व रसीद')}</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
