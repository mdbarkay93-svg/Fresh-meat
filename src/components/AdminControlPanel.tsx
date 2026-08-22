import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Product, MeatCategory, CutType, OrderStatus } from '../types';
import { 
  Store, 
  X, 
  Package, 
  ShoppingBag, 
  Sliders, 
  Plus, 
  Check, 
  Trash2, 
  Edit3, 
  Power, 
  AlertCircle, 
  TrendingUp, 
  DollarSign, 
  Clock, 
  Phone, 
  Save, 
  RotateCcw,
  Sparkles,
  ShieldAlert,
  ChevronRight,
  Eye,
  CheckCircle2,
  Truck,
  Bike
} from 'lucide-react';

export const AdminControlPanel: React.FC = () => {
  const { 
    isStoreControlOpen, 
    setIsStoreControlOpen, 
    products, 
    addProduct, 
    updateProduct, 
    deleteProduct, 
    toggleProductStock, 
    resetProductsToDefault,
    storeSettings, 
    updateStoreSettings, 
    orders, 
    updateOrderStatus, 
    deleteOrder,
    language, 
    t 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'inventory' | 'orders' | 'settings' | 'add_product'>('inventory');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'chicken' | 'mutton'>('all');
  const [searchFilter, setSearchFilter] = useState('');
  
  // Edit Product Modal state
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // New Product Form state
  const [newProdName, setNewProdName] = useState('');
  const [newProdNameHi, setNewProdNameHi] = useState('');
  const [newProdCategory, setNewProdCategory] = useState<MeatCategory>('chicken');
  const [newProdCutType, setNewProdCutType] = useState<CutType>('curry_cut');
  const [newProdPrice, setNewProdPrice] = useState('199');
  const [newProdOriginalPrice, setNewProdOriginalPrice] = useState('249');
  const [newProdWeight, setNewProdWeight] = useState('500');
  const [newProdPieces, setNewProdPieces] = useState('12-14 Pieces');
  const [newProdServes, setNewProdServes] = useState('2-3 People');
  const [newProdTagline, setNewProdTagline] = useState('Farm fresh tender cut');
  const [newProdTaglineHi, setNewProdTaglineHi] = useState('ताज़ा और कोमल कट');
  const [newProdDesc, setNewProdDesc] = useState('Freshly butchered post-order, RO washed and vacuum sealed at chilled temperature.');
  const [newProdDescHi, setNewProdDescHi] = useState('ऑर्डर पर ताज़ा कटिंग, आरओ पानी से धुला और चिल्ड तापमान पर पैक।');
  const [newProdImage, setNewProdImage] = useState('https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=800&q=80');
  const [newProdBoneType, setNewProdBoneType] = useState<'bone_in' | 'boneless' | 'mixed'>('mixed');
  const [newProdIsHalal, setNewProdIsHalal] = useState(true);

  if (!isStoreControlOpen) return null;

  // Filter products
  const displayedProducts = products.filter(p => {
    if (categoryFilter !== 'all' && p.category !== categoryFilter) return false;
    if (searchFilter.trim()) {
      const q = searchFilter.toLowerCase();
      return p.name.toLowerCase().includes(q) || p.nameHi.toLowerCase().includes(q);
    }
    return true;
  });

  const handleAddNewProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName.trim()) return;

    addProduct({
      name: newProdName,
      nameHi: newProdNameHi || newProdName,
      category: newProdCategory,
      cutType: newProdCutType,
      tagline: newProdTagline,
      taglineHi: newProdTaglineHi,
      description: newProdDesc,
      descriptionHi: newProdDescHi,
      weightGrams: parseInt(newProdWeight) || 500,
      grossWeightGrams: (parseInt(newProdWeight) || 500) + 50,
      netWeightGrams: parseInt(newProdWeight) || 500,
      price: parseFloat(newProdPrice) || 199,
      originalPrice: parseFloat(newProdOriginalPrice) || 249,
      serves: newProdServes,
      pieces: newProdPieces,
      servesHi: newProdServes,
      piecesHi: newProdPieces,
      imageUrl: newProdImage,
      isHalal: newProdIsHalal,
      inStock: true,
      boneType: newProdBoneType,
      nutrition: { protein: '24g / 100g', calories: '165 kcal', fat: '4.5g' },
      temperature: '2°C - 4°C Chilled',
      rating: 5.0,
      reviewCount: 1,
      storageDays: 3,
      cutOptions: [
        { id: 'opt-1', name: 'Standard Medium Cut', nameHi: 'स्टैंडर्ड मध्यम कट', description: 'Even piece cut' },
      ],
      cookingBestFor: ['Curry', 'Gravy'],
      cookingBestForHi: ['करी', 'ग्रेवी'],
      synonyms: [newProdName.toLowerCase(), newProdCategory],
    });

    // Reset Form
    setNewProdName('');
    setNewProdNameHi('');
    setActiveTab('inventory');
  };

  const handleSaveProductEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    updateProduct(editingProduct.id, {
      name: editingProduct.name,
      nameHi: editingProduct.nameHi,
      price: editingProduct.price,
      originalPrice: editingProduct.originalPrice,
      netWeightGrams: editingProduct.netWeightGrams,
      tagline: editingProduct.tagline,
      description: editingProduct.description,
      inStock: editingProduct.inStock,
    });

    setEditingProduct(null);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div className="bg-stone-900 border border-stone-800 w-full max-w-5xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header with Store Controls */}
        <div className="p-4 sm:p-6 border-b border-stone-800 bg-gradient-to-r from-red-950/40 via-stone-900 to-amber-950/30 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-red-600/20 text-red-400 border border-red-500/30 flex items-center justify-center text-2xl shadow-inner">
              🏪
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-lg sm:text-xl font-extrabold text-white font-serif tracking-tight">
                  {t('Store Owner Control Panel', 'दुकानदार / एडमिन कंट्रोल पैनल')}
                </h2>
                <span className="bg-amber-500/20 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-amber-500/30">
                  {t('LIVE CONTROLS', 'लाइव नियंत्रण')}
                </span>
              </div>
              <p className="text-xs text-stone-400">
                {t('Control Chicken & Mutton cuts, live stock availability, customer orders & shop settings.', 'चिकन व मटन कट्स, स्टॉक उपलब्धता, ग्राहक ऑर्डर्स और दुकान सेटिंग्स नियंत्रित करें।')}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Quick Open/Close Status Indicator */}
            <button
              onClick={() => updateStoreSettings({ isOpen: !storeSettings.isOpen })}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                storeSettings.isOpen 
                  ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/50 hover:bg-emerald-900' 
                  : 'bg-red-950/80 text-red-300 border-red-500/50 hover:bg-red-900'
              }`}
            >
              <Power className="w-3.5 h-3.5" />
              <span>{storeSettings.isOpen ? t('Shop is OPEN 🟢', 'दुकान खुली है 🟢') : t('Shop is CLOSED 🔴', 'दुकान बंद है 🔴')}</span>
            </button>

            <button
              onClick={() => setIsStoreControlOpen(false)}
              className="p-2 rounded-xl bg-stone-800 text-stone-300 hover:text-white hover:bg-stone-700 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center space-x-2 px-4 sm:px-6 pt-3 border-b border-stone-800 bg-stone-900/60 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab('inventory')}
            className={`flex items-center space-x-2 px-4 py-2.5 text-xs font-bold rounded-t-xl transition-all border-b-2 cursor-pointer ${
              activeTab === 'inventory'
                ? 'border-red-500 text-white bg-stone-800/80'
                : 'border-transparent text-stone-400 hover:text-stone-200'
            }`}
          >
            <Package className="w-4 h-4 text-red-400" />
            <span>{t('Inventory & Stock', 'स्टॉक और कीमत')} ({products.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`flex items-center space-x-2 px-4 py-2.5 text-xs font-bold rounded-t-xl transition-all border-b-2 cursor-pointer ${
              activeTab === 'orders'
                ? 'border-red-500 text-white bg-stone-800/80'
                : 'border-transparent text-stone-400 hover:text-stone-200'
            }`}
          >
            <ShoppingBag className="w-4 h-4 text-amber-400" />
            <span>{t('Customer Orders', 'ग्राहक ऑर्डर्स')} ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('add_product')}
            className={`flex items-center space-x-2 px-4 py-2.5 text-xs font-bold rounded-t-xl transition-all border-b-2 cursor-pointer ${
              activeTab === 'add_product'
                ? 'border-red-500 text-white bg-stone-800/80'
                : 'border-transparent text-stone-400 hover:text-stone-200'
            }`}
          >
            <Plus className="w-4 h-4 text-emerald-400" />
            <span>{t('+ Add New Meat Cut', '+ नया मीट कट जोड़ें')}</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`flex items-center space-x-2 px-4 py-2.5 text-xs font-bold rounded-t-xl transition-all border-b-2 cursor-pointer ${
              activeTab === 'settings'
                ? 'border-red-500 text-white bg-stone-800/80'
                : 'border-transparent text-stone-400 hover:text-stone-200'
            }`}
          >
            <Sliders className="w-4 h-4 text-blue-400" />
            <span>{t('Shop Settings & Notice', 'दुकान सेटिंग्स व नोटिस')}</span>
          </button>
        </div>

        {/* Tab Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">

          {/* ================= TAB 1: INVENTORY & STOCK ================= */}
          {activeTab === 'inventory' && (
            <div className="space-y-4">
              
              {/* Filter Sub-bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-stone-950/60 p-3 rounded-2xl border border-stone-800">
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-stone-400 font-bold">{t('Filter Meat:', 'मीट फ़िल्टर:')}</span>
                  {(['all', 'chicken', 'mutton'] as const).map(cat => (
                    <button
                      key={cat}
                      onClick={() => setCategoryFilter(cat)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition-colors cursor-pointer ${
                        categoryFilter === cat 
                          ? 'bg-red-600 text-white' 
                          : 'bg-stone-800 text-stone-400 hover:text-stone-200'
                      }`}
                    >
                      {cat === 'all' ? t('All Cuts', 'सभी') : cat === 'chicken' ? '🍗 Chicken' : '🍖 Mutton'}
                    </button>
                  ))}
                </div>

                <div className="flex items-center space-x-3">
                  <input
                    type="text"
                    placeholder={t('Search products...', 'प्रोडक्ट खोजें...')}
                    value={searchFilter}
                    onChange={(e) => setSearchFilter(e.target.value)}
                    className="bg-stone-900 border border-stone-700 text-stone-100 text-xs px-3 py-1.5 rounded-xl focus:outline-none focus:border-red-500 w-44 sm:w-60"
                  />
                  <button
                    onClick={resetProductsToDefault}
                    title={t('Reset to default items', 'डिफ़ॉल्ट रीसेट करें')}
                    className="text-xs text-stone-400 hover:text-red-400 flex items-center space-x-1 cursor-pointer bg-stone-800/80 px-2.5 py-1.5 rounded-xl"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{t('Reset Default', 'रीसेट')}</span>
                  </button>
                </div>
              </div>

              {/* Product Control Table / Cards */}
              <div className="space-y-2.5">
                {displayedProducts.map(product => {
                  const inStock = product.inStock !== false;
                  return (
                    <div 
                      key={product.id}
                      className={`p-3 sm:p-4 rounded-2xl border transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
                        inStock 
                          ? 'bg-stone-900/90 border-stone-800 hover:border-stone-700' 
                          : 'bg-red-950/20 border-red-900/50 opacity-80'
                      }`}
                    >
                      {/* Left: Product Info */}
                      <div className="flex items-center space-x-3">
                        <img 
                          src={product.imageUrl} 
                          alt={product.name}
                          className="w-14 h-14 rounded-xl object-cover border border-stone-700 shadow-md flex-shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="space-y-0.5">
                          <div className="flex items-center space-x-2">
                            <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md ${
                              product.category === 'chicken' 
                                ? 'bg-amber-950 text-amber-300 border border-amber-800/50' 
                                : 'bg-red-950 text-red-300 border border-red-800/50'
                            }`}>
                              {product.category === 'chicken' ? '🍗 Chicken' : '🍖 Mutton'}
                            </span>
                            <span className="text-[11px] font-mono text-stone-400">{product.netWeightGrams}g</span>
                            {product.isHalal && (
                              <span className="text-[10px] bg-emerald-950 text-emerald-400 px-1.5 py-0.2 rounded font-bold">100% Halal</span>
                            )}
                          </div>
                          <h4 className="text-xs sm:text-sm font-bold text-white leading-tight">
                            {language === 'hi' ? product.nameHi : product.name}
                          </h4>
                          <p className="text-[11px] text-stone-400 line-clamp-1">
                            {product.tagline}
                          </p>
                        </div>
                      </div>

                      {/* Right: Pricing, Stock Toggle & Actions */}
                      <div className="flex items-center space-x-3 w-full sm:w-auto justify-between sm:justify-end pt-2 sm:pt-0 border-t sm:border-t-0 border-stone-800">
                        {/* Price Display */}
                        <div className="text-right pr-2">
                          <div className="text-sm font-mono font-extrabold text-white">₹{product.price}</div>
                          {product.originalPrice > product.price && (
                            <div className="text-[10px] text-stone-500 line-through">₹{product.originalPrice}</div>
                          )}
                        </div>

                        {/* In Stock Toggle Switch */}
                        <button
                          onClick={() => toggleProductStock(product.id)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all cursor-pointer ${
                            inStock 
                              ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-950' 
                              : 'bg-red-600 hover:bg-red-500 text-white shadow-md shadow-red-950'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{inStock ? t('In Stock', 'उपलब्ध है') : t('Sold Out', 'आउट ऑफ स्टॉक')}</span>
                        </button>

                        {/* Edit Button */}
                        <button
                          onClick={() => setEditingProduct(product)}
                          className="p-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white transition-colors cursor-pointer"
                          title={t('Edit Details', 'संपादित करें')}
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>

                        {/* Delete Button */}
                        <button
                          onClick={() => {
                            if (confirm(t('Are you sure you want to remove this item?', 'क्या आप इस प्रोडक्ट को हटाना चाहते हैं?'))) {
                              deleteProduct(product.id);
                            }
                          }}
                          className="p-2 rounded-xl bg-stone-800 hover:bg-red-950 text-stone-400 hover:text-red-400 transition-colors cursor-pointer"
                          title={t('Delete Product', 'हटाएं')}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          )}

          {/* ================= TAB 2: ORDERS MANAGEMENT ================= */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-white">{t('Live Butcher & Delivery Orders', 'लाइव कसाई व डिलीवरी ऑर्डर्स')}</h3>
                  <p className="text-xs text-stone-400">{t('Update order progression status in 1-click as butchering happens.', 'कटिंग और डिलीवरी की स्थिति 1-क्लिक में बदलें।')}</p>
                </div>
              </div>

              {orders.length === 0 ? (
                <div className="bg-stone-950 p-8 text-center rounded-2xl border border-stone-800 text-stone-400 text-xs">
                  {t('No customer orders received yet.', 'अभी तक कोई ऑर्डर नहीं मिला है।')}
                </div>
              ) : (
                <div className="space-y-3">
                  {orders.map(order => {
                    const statusColors: Record<OrderStatus, string> = {
                      placed: 'bg-blue-950 text-blue-400 border-blue-800',
                      butchered_cleaning: 'bg-amber-950 text-amber-400 border-amber-800',
                      quality_sealed: 'bg-cyan-950 text-cyan-400 border-cyan-800',
                      out_for_delivery: 'bg-purple-950 text-purple-400 border-purple-800',
                      delivered: 'bg-emerald-950 text-emerald-400 border-emerald-800',
                      cancelled: 'bg-red-950 text-red-400 border-red-800',
                    };

                    return (
                      <div key={order.id} className="bg-stone-950 p-4 rounded-2xl border border-stone-800 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-800/80 pb-2">
                          <div className="flex items-center space-x-2">
                            <span className="font-mono font-bold text-white text-sm">#{order.id}</span>
                            <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${statusColors[order.status]}`}>
                              {order.status.replace(/_/g, ' ')}
                            </span>
                            <span className="text-xs text-stone-400">• {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>

                          <div className="flex items-center space-x-2 font-mono font-extrabold text-sm text-white">
                            <span>₹{order.total}</span>
                            <span className="text-[10px] bg-stone-800 text-stone-400 px-2 py-0.5 rounded font-normal uppercase">{order.paymentMethod}</span>
                          </div>
                        </div>

                        {/* Customer & Address Details */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-stone-300">
                          <div>
                            <span className="text-stone-400 block text-[11px] font-bold">{t('Customer & Delivery Address:', 'ग्राहक व पता:')}</span>
                            <p className="font-bold text-white">{order.deliveryAddress?.name} ({order.deliveryAddress?.phone})</p>
                            <p className="text-stone-400 text-[11px]">{order.deliveryAddress?.street}, {order.deliveryAddress?.city} - {order.deliveryAddress?.pincode}</p>
                          </div>

                          <div>
                            <span className="text-stone-400 block text-[11px] font-bold">{t('Items Ordered & Custom Butcher Cut:', 'आर्डर किए गए आइटम व कटिंग:')}</span>
                            <ul className="space-y-1 mt-0.5">
                              {order.items.map(item => (
                                <li key={item.id} className="text-white text-[11px] flex items-center justify-between">
                                  <span>{item.quantity}x {item.product.name}</span>
                                  <span className="text-amber-400 font-mono text-[10px]">{item.selectedCut || 'Standard Cut'}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Status Control Quick Action Bar */}
                        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-800/80">
                          <div className="flex items-center space-x-1.5">
                            <span className="text-xs text-stone-400 font-bold">{t('Change Status:', 'स्थिति बदलें:')}</span>
                            <select
                              value={order.status}
                              onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                              className="bg-stone-900 border border-stone-700 text-stone-100 text-xs rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-red-500 cursor-pointer font-bold"
                            >
                              <option value="placed">📥 Placed (ऑर्डर मिला)</option>
                              <option value="butchered_cleaning">🔪 Butchering & RO Wash (कटिंग जारी)</option>
                              <option value="quality_sealed">❄️ Vacuum Sealed Chilled (पैक तैयार)</option>
                              <option value="out_for_delivery">🛵 Out for Delivery (डिलीवरी निकला)</option>
                              <option value="delivered">✅ Delivered (सफलतापूर्वक डिलीवर)</option>
                              <option value="cancelled">❌ Cancelled (रद्द)</option>
                            </select>
                          </div>

                          <div className="flex items-center space-x-2">
                            {order.deliveryPartner && (
                              <span className="text-[11px] text-stone-400 flex items-center space-x-1">
                                <Bike className="w-3.5 h-3.5 text-amber-400" />
                                <span>Rider: {order.deliveryPartner.name.split('(')[0]}</span>
                              </span>
                            )}
                            <button
                              onClick={() => {
                                if (confirm(t('Delete this order?', 'इस आर्डर को हटाएं?'))) {
                                  deleteOrder(order.id);
                                }
                              }}
                              className="text-xs text-stone-500 hover:text-red-400 p-1.5 rounded-lg hover:bg-stone-800 cursor-pointer"
                              title="Delete Order"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ================= TAB 3: ADD NEW PRODUCT ================= */}
          {activeTab === 'add_product' && (
            <form onSubmit={handleAddNewProduct} className="space-y-4 max-w-2xl mx-auto bg-stone-950 p-6 rounded-3xl border border-stone-800">
              <div className="border-b border-stone-800 pb-3">
                <h3 className="text-base font-bold text-white font-serif">{t('Add New Chicken or Mutton Cut', 'नया चिकन या मटन कट जोड़ें')}</h3>
                <p className="text-xs text-stone-400">{t('Fill details to instantly publish a new meat item to your online shop.', 'अपनी दुकान में नया आइटम जोड़ने के लिए जानकारी भरें।')}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-stone-300 font-bold block mb-1">{t('English Name', 'अंग्रेज़ी नाम')} *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Fresh Goat Meat Curry Cut"
                    value={newProdName}
                    onChange={(e) => setNewProdName(e.target.value)}
                    className="w-full bg-stone-900 border border-stone-700 text-stone-100 text-xs px-3 py-2 rounded-xl focus:outline-none focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="text-xs text-stone-300 font-bold block mb-1">{t('Hindi Name', 'हिंदी नाम')} *</label>
                  <input
                    type="text"
                    required
                    placeholder="उदा. ताज़ा बकरे का मटन करी कट"
                    value={newProdNameHi}
                    onChange={(e) => setNewProdNameHi(e.target.value)}
                    className="w-full bg-stone-900 border border-stone-700 text-stone-100 text-xs px-3 py-2 rounded-xl focus:outline-none focus:border-red-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs text-stone-300 font-bold block mb-1">{t('Category', 'कैटेगरी')} *</label>
                  <select
                    value={newProdCategory}
                    onChange={(e) => setNewProdCategory(e.target.value as MeatCategory)}
                    className="w-full bg-stone-900 border border-stone-700 text-stone-100 text-xs px-3 py-2 rounded-xl focus:outline-none focus:border-red-500"
                  >
                    <option value="chicken">🍗 Fresh Chicken (चिकन)</option>
                    <option value="mutton">🍖 Fresh Mutton (मटन)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-stone-300 font-bold block mb-1">{t('Selling Price (₹)', 'बिक्री मूल्य (₹)')} *</label>
                  <input
                    type="number"
                    required
                    value={newProdPrice}
                    onChange={(e) => setNewProdPrice(e.target.value)}
                    className="w-full bg-stone-900 border border-stone-700 text-stone-100 text-xs px-3 py-2 rounded-xl focus:outline-none focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="text-xs text-stone-300 font-bold block mb-1">{t('MRP Price (₹)', 'एमआरपी मूल्य (₹)')}</label>
                  <input
                    type="number"
                    value={newProdOriginalPrice}
                    onChange={(e) => setNewProdOriginalPrice(e.target.value)}
                    className="w-full bg-stone-900 border border-stone-700 text-stone-100 text-xs px-3 py-2 rounded-xl focus:outline-none focus:border-red-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs text-stone-300 font-bold block mb-1">{t('Net Weight (Grams)', 'वज़न (ग्राम)')}</label>
                  <input
                    type="number"
                    value={newProdWeight}
                    onChange={(e) => setNewProdWeight(e.target.value)}
                    className="w-full bg-stone-900 border border-stone-700 text-stone-100 text-xs px-3 py-2 rounded-xl focus:outline-none focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="text-xs text-stone-300 font-bold block mb-1">{t('Bone Type', 'हड्डी प्रकार')}</label>
                  <select
                    value={newProdBoneType}
                    onChange={(e) => setNewProdBoneType(e.target.value as any)}
                    className="w-full bg-stone-900 border border-stone-700 text-stone-100 text-xs px-3 py-2 rounded-xl focus:outline-none focus:border-red-500"
                  >
                    <option value="mixed">Bone-In & Boneless Mix</option>
                    <option value="bone_in">Bone-In Only</option>
                    <option value="boneless">100% Boneless</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-stone-300 font-bold block mb-1">{t('Pieces Count', 'पीस संख्या')}</label>
                  <input
                    type="text"
                    value={newProdPieces}
                    onChange={(e) => setNewProdPieces(e.target.value)}
                    className="w-full bg-stone-900 border border-stone-700 text-stone-100 text-xs px-3 py-2 rounded-xl focus:outline-none focus:border-red-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-stone-300 font-bold block mb-1">{t('Image URL', 'फोटो यूआरएल')}</label>
                <input
                  type="text"
                  value={newProdImage}
                  onChange={(e) => setNewProdImage(e.target.value)}
                  className="w-full bg-stone-900 border border-stone-700 text-stone-100 text-xs px-3 py-2 rounded-xl focus:outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="text-xs text-stone-300 font-bold block mb-1">{t('Short Tagline', 'टैगलाइन')}</label>
                <input
                  type="text"
                  value={newProdTagline}
                  onChange={(e) => setNewProdTagline(e.target.value)}
                  className="w-full bg-stone-900 border border-stone-700 text-stone-100 text-xs px-3 py-2 rounded-xl focus:outline-none focus:border-red-500"
                />
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <input
                  type="checkbox"
                  id="new-halal-check"
                  checked={newProdIsHalal}
                  onChange={(e) => setNewProdIsHalal(e.target.checked)}
                  className="w-4 h-4 text-red-600 rounded bg-stone-800 border-stone-700"
                />
                <label htmlFor="new-halal-check" className="text-xs text-stone-300 font-bold cursor-pointer">
                  {t('100% Halal Certified Meat Cut', '100% हलाल प्रमाणित कट')}
                </label>
              </div>

              <div className="pt-3 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('inventory')}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-stone-800 text-stone-300 hover:text-white cursor-pointer"
                >
                  {t('Cancel', 'रद्द करें')}
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-950 cursor-pointer"
                >
                  {t('Save & Publish to Store', 'सेव करें और स्टोर में जोड़ें')}
                </button>
              </div>
            </form>
          )}

          {/* ================= TAB 4: SHOP SETTINGS & NOTICE ================= */}
          {activeTab === 'settings' && (
            <div className="space-y-6 max-w-2xl mx-auto bg-stone-950 p-6 rounded-3xl border border-stone-800">
              <div className="border-b border-stone-800 pb-3">
                <h3 className="text-base font-bold text-white font-serif">{t('Butcher Shop Operations & Policies', 'दुकान संचालन व नीतियां')}</h3>
                <p className="text-xs text-stone-400">{t('Configure delivery fees, express SLA time, UPI ID, and announcement tickers.', 'डिलीवरी चार्ज, समय, यूपीआई आईडी और विशेष घोषणाएं सेट करें।')}</p>
              </div>

              {/* Open/Close status */}
              <div className="p-4 rounded-2xl bg-stone-900 border border-stone-800 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white">{t('Shop Status (Accepting Orders)', 'दुकान की स्थिति (ऑर्डर स्वीकार)')}</h4>
                  <p className="text-[11px] text-stone-400">
                    {storeSettings.isOpen ? t('Customers can place fresh orders currently.', 'ग्राहक ऑर्डर दे सकते हैं।') : t('Shop is temporarily closed.', 'दुकान अभी बंद है।')}
                  </p>
                </div>
                <button
                  onClick={() => updateStoreSettings({ isOpen: !storeSettings.isOpen })}
                  className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                    storeSettings.isOpen ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'
                  }`}
                >
                  {storeSettings.isOpen ? t('OPEN 🟢', 'खुली है 🟢') : t('CLOSED 🔴', 'बंद है 🔴')}
                </button>
              </div>

              {/* Delivery and SLA */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs text-stone-300 font-bold block mb-1">{t('Standard Delivery Fee (₹)', 'डिलीवरी चार्ज (₹)')}</label>
                  <input
                    type="number"
                    value={storeSettings.deliveryFee}
                    onChange={(e) => updateStoreSettings({ deliveryFee: parseInt(e.target.value) || 0 })}
                    className="w-full bg-stone-900 border border-stone-700 text-stone-100 text-xs px-3 py-2 rounded-xl focus:outline-none focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="text-xs text-stone-300 font-bold block mb-1">{t('Free Delivery Above (₹)', 'मुफ़्त डिलीवरी (₹ से ऊपर)')}</label>
                  <input
                    type="number"
                    value={storeSettings.freeDeliveryAbove}
                    onChange={(e) => updateStoreSettings({ freeDeliveryAbove: parseInt(e.target.value) || 0 })}
                    className="w-full bg-stone-900 border border-stone-700 text-stone-100 text-xs px-3 py-2 rounded-xl focus:outline-none focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="text-xs text-stone-300 font-bold block mb-1">{t('Delivery SLA (Minutes)', 'डिलीवरी समय (मिनट)')}</label>
                  <input
                    type="number"
                    value={storeSettings.expressDeliveryMinutes}
                    onChange={(e) => updateStoreSettings({ expressDeliveryMinutes: parseInt(e.target.value) || 30 })}
                    className="w-full bg-stone-900 border border-stone-700 text-stone-100 text-xs px-3 py-2 rounded-xl focus:outline-none focus:border-red-500"
                  />
                </div>
              </div>

              {/* Shop Phone & UPI */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-stone-300 font-bold block mb-1">{t('Butcher Support Phone', 'सपोर्ट फ़ोन नंबर')}</label>
                  <input
                    type="text"
                    value={storeSettings.shopPhone}
                    onChange={(e) => updateStoreSettings({ shopPhone: e.target.value })}
                    className="w-full bg-stone-900 border border-stone-700 text-stone-100 text-xs px-3 py-2 rounded-xl focus:outline-none focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="text-xs text-stone-300 font-bold block mb-1">{t('Shop UPI ID for QR Payments', 'दुकान की UPI ID')}</label>
                  <input
                    type="text"
                    value={storeSettings.shopUpiId}
                    onChange={(e) => updateStoreSettings({ shopUpiId: e.target.value })}
                    className="w-full bg-stone-900 border border-stone-700 text-stone-100 text-xs px-3 py-2 rounded-xl focus:outline-none focus:border-red-500"
                  />
                </div>
              </div>

              {/* Announcement Banner Ticker */}
              <div className="space-y-3 p-4 rounded-2xl bg-stone-900 border border-stone-800">
                <div className="flex items-center justify-between">
                  <label className="text-xs text-white font-bold">{t('Announcement Notice Banner', 'घोषणा / स्पेशल नोटिस बैनर')}</label>
                  <input
                    type="checkbox"
                    checked={storeSettings.showAnnouncement}
                    onChange={(e) => updateStoreSettings({ showAnnouncement: e.target.checked })}
                    className="w-4 h-4 text-red-600 rounded bg-stone-800 border-stone-700"
                  />
                </div>

                <input
                  type="text"
                  placeholder="e.g. ⚡ Sunday Fresh Goat Butchering starts at 6:00 AM!"
                  value={storeSettings.announcementTicker}
                  onChange={(e) => updateStoreSettings({ announcementTicker: e.target.value })}
                  className="w-full bg-stone-950 border border-stone-700 text-stone-100 text-xs px-3 py-2 rounded-xl focus:outline-none focus:border-red-500"
                />
              </div>

              <div className="text-right">
                <span className="text-xs text-emerald-400 font-bold flex items-center justify-end space-x-1">
                  <Check className="w-3.5 h-3.5" />
                  <span>{t('All changes are saved automatically to live app.', 'सभी परिवर्तन लाइव ऐप पर तुरंत सुरक्षित होते हैं।')}</span>
                </span>
              </div>
            </div>
          )}

        </div>

      </div>

      {/* MODAL: EDIT PRODUCT DETAILS */}
      {editingProduct && (
        <div className="fixed inset-0 z-60 bg-stone-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-stone-900 border border-stone-700 w-full max-w-lg rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <h4 className="text-sm font-bold text-white font-serif">{t('Edit Meat Cut Details', 'मीट कट संपादित करें')}</h4>
              <button onClick={() => setEditingProduct(null)} className="text-stone-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProductEdit} className="space-y-3">
              <div>
                <label className="text-xs text-stone-300 font-bold block mb-1">{t('Product Title', 'प्रोडक्ट नाम')}</label>
                <input
                  type="text"
                  value={editingProduct.name}
                  onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                  className="w-full bg-stone-950 border border-stone-700 text-stone-100 text-xs px-3 py-2 rounded-xl focus:outline-none focus:border-red-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-stone-300 font-bold block mb-1">{t('Price (₹)', 'मूल्य (₹)')}</label>
                  <input
                    type="number"
                    value={editingProduct.price}
                    onChange={(e) => setEditingProduct({ ...editingProduct, price: parseFloat(e.target.value) || 0 })}
                    className="w-full bg-stone-950 border border-stone-700 text-stone-100 text-xs px-3 py-2 rounded-xl focus:outline-none focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="text-xs text-stone-300 font-bold block mb-1">{t('MRP Price (₹)', 'एमआरपी (₹)')}</label>
                  <input
                    type="number"
                    value={editingProduct.originalPrice}
                    onChange={(e) => setEditingProduct({ ...editingProduct, originalPrice: parseFloat(e.target.value) || 0 })}
                    className="w-full bg-stone-950 border border-stone-700 text-stone-100 text-xs px-3 py-2 rounded-xl focus:outline-none focus:border-red-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-stone-300 font-bold block mb-1">{t('Short Tagline', 'टैगलाइन')}</label>
                <input
                  type="text"
                  value={editingProduct.tagline}
                  onChange={(e) => setEditingProduct({ ...editingProduct, tagline: e.target.value })}
                  className="w-full bg-stone-950 border border-stone-700 text-stone-100 text-xs px-3 py-2 rounded-xl focus:outline-none focus:border-red-500"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-stone-800 text-stone-300 hover:text-white"
                >
                  {t('Cancel', 'रद्द करें')}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-500 text-white"
                >
                  {t('Save Changes', 'परिवर्तन सेव करें')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
