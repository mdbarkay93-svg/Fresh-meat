import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Product, 
  CartItem, 
  Order, 
  UserSubscription, 
  DeliveryAddress, 
  Review, 
  AppNotification, 
  Language, 
  MeatCategory,
  Recipe,
  OrderStatus,
  StoreSettings
} from '../types';
import { PRODUCTS } from '../data/products';
import { INITIAL_REVIEWS, INITIAL_ADDRESSES, INITIAL_SAMPLE_ORDER, INITIAL_NOTIFICATIONS } from '../data/initialData';
import confetti from 'canvas-confetti';

const DEFAULT_STORE_SETTINGS: StoreSettings = {
  isOpen: true,
  closedMessage: 'Our butchery is currently resting. Fresh morning butchering starts at 6:00 AM!',
  closedMessageHi: 'दुकान अभी बंद है। सुबह 6:00 बजे से ताज़ा कटिंग फिर शुरू होगी!',
  deliveryFee: 40,
  freeDeliveryAbove: 499,
  expressDeliveryMinutes: 35,
  shopPhone: '+91 98450 12894',
  shopUpiId: 'tazameat.express@okhdfcbank',
  announcementTicker: '⚡ Sunday Fresh Goat Butchering starts 6:00 AM! Pre-book your Nalli Nihari & Chaap cuts now.',
  announcementTickerHi: '⚡ रविवार सुबह 6:00 बजे से ताज़ा बकरे की कटिंग! अपनी नल्ली निहारी और चाप अभी प्री-बुक करें।',
  showAnnouncement: true,
};

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedCategory: MeatCategory | 'all';
  setSelectedCategory: (cat: MeatCategory | 'all') => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  
  // Dynamic Products Inventory Control
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  toggleProductStock: (id: string) => void;
  resetProductsToDefault: () => void;

  // Store Management & Settings
  storeSettings: StoreSettings;
  updateStoreSettings: (settings: Partial<StoreSettings>) => void;
  isStoreControlOpen: boolean;
  setIsStoreControlOpen: (open: boolean) => void;

  // Cart
  cart: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (
    product: Product, 
    qty?: number, 
    options?: { cut?: string; skin?: 'skinless' | 'with_skin'; fat?: 'standard' | 'extra_lean' | 'medium'; note?: string }
  ) => void;
  updateCartQuantity: (itemId: string, qty: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;

  // Modals
  activeCutModalProduct: Product | null;
  setActiveCutModalProduct: (prod: Product | null) => void;
  activeDetailProduct: Product | null;
  setActiveDetailProduct: (prod: Product | null) => void;
  activeReviewModalProduct: Product | null;
  setActiveReviewModalProduct: (prod: Product | null) => void;
  activeRecipeModal: Recipe | null;
  setActiveRecipeModal: (recipe: Recipe | null) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;

  // Orders & Live Tracking
  orders: Order[];
  activeOrder: Order | null;
  setActiveOrder: (order: Order | null) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus, customPartner?: any) => void;
  deleteOrder: (orderId: string) => void;
  placeOrder: (orderPayload: {
    deliverySlot: string;
    deliveryDate: string;
    deliveryAddress: DeliveryAddress;
    paymentMethod: 'upi' | 'card' | 'netbanking' | 'wallet' | 'cod';
    appliedCoupon?: string;
    discount: number;
    tip: number;
  }) => Order;
  advanceDemoOrderStatus: (orderId: string) => void;

  // Subscriptions
  subscriptions: UserSubscription[];
  createSubscription: (subData: {
    planName: string;
    planNameHi?: string;
    frequency: any;
    deliveryDayOfWeek: string[];
    preferredSlot: string;
    items: CartItem[];
    pricePerDelivery: number;
    deliveryAddress: DeliveryAddress;
    paymentMode: any;
  }) => void;
  toggleSubscriptionStatus: (subId: string) => void;
  cancelSubscription: (subId: string) => void;

  // Reviews
  reviews: Review[];
  addReview: (reviewData: {
    productId: string;
    userName: string;
    rating: number;
    title: string;
    comment: string;
    tags: string[];
    imageUrl?: string;
  }) => void;
  likeReview: (reviewId: string) => void;

  // Notifications
  notifications: AppNotification[];
  isNotificationsOpen: boolean;
  setIsNotificationsOpen: (open: boolean) => void;
  markNotificationsAsRead: () => void;
  addNotification: (notif: {
    title: string;
    titleHi: string;
    message: string;
    messageHi: string;
    type: 'order' | 'subscription' | 'promo' | 'freshness';
    orderId?: string;
  }) => void;

  // Addresses
  addresses: DeliveryAddress[];
  selectedAddress: DeliveryAddress;
  setSelectedAddress: (addr: DeliveryAddress) => void;
  saveNewAddress: (addr: Omit<DeliveryAddress, 'id'>) => void;

  // Translation helper
  t: (en: string, hi: string) => string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    return (localStorage.getItem('fm_lang') as Language) || 'en';
  });

  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedCategory, setSelectedCategory] = useState<MeatCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Products Inventory State
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('fm_products_v2');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
      return PRODUCTS;
    } catch {
      return PRODUCTS;
    }
  });

  // Store Management Settings
  const [storeSettings, setStoreSettings] = useState<StoreSettings>(() => {
    try {
      const saved = localStorage.getItem('fm_store_settings');
      return saved ? { ...DEFAULT_STORE_SETTINGS, ...JSON.parse(saved) } : DEFAULT_STORE_SETTINGS;
    } catch {
      return DEFAULT_STORE_SETTINGS;
    }
  });
  const [isStoreControlOpen, setIsStoreControlOpen] = useState(false);

  // Cart State
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('fm_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Modals
  const [activeCutModalProduct, setActiveCutModalProduct] = useState<Product | null>(null);
  const [activeDetailProduct, setActiveDetailProduct] = useState<Product | null>(null);
  const [activeReviewModalProduct, setActiveReviewModalProduct] = useState<Product | null>(null);
  const [activeRecipeModal, setActiveRecipeModal] = useState<Recipe | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Addresses
  const [addresses, setAddresses] = useState<DeliveryAddress[]>(() => {
    try {
      const saved = localStorage.getItem('fm_addresses');
      return saved ? JSON.parse(saved) : INITIAL_ADDRESSES;
    } catch {
      return INITIAL_ADDRESSES;
    }
  });
  const [selectedAddress, setSelectedAddress] = useState<DeliveryAddress>(addresses[0] || INITIAL_ADDRESSES[0]);

  // Orders
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('fm_orders');
      return saved ? JSON.parse(saved) : [INITIAL_SAMPLE_ORDER];
    } catch {
      return [INITIAL_SAMPLE_ORDER];
    }
  });
  const [activeOrder, setActiveOrder] = useState<Order | null>(orders[0] || null);

  // Subscriptions
  const [subscriptions, setSubscriptions] = useState<UserSubscription[]>(() => {
    try {
      const saved = localStorage.getItem('fm_subs');
      if (saved) return JSON.parse(saved);
      return [
        {
          id: 'SUB-49102',
          planName: 'Sunday Biryani & Feast Box',
          planNameHi: 'संडे बिरयानी और दावत बॉक्स',
          frequency: 'every_sunday',
          deliveryDayOfWeek: ['Sunday'],
          preferredSlot: 'Morning (7:00 AM - 9:00 AM)',
          items: [
            {
              id: 'sub-it-1',
              product: PRODUCTS.find(p => p.id === 'prod-mut-biryani-cut') || PRODUCTS[5],
              quantity: 1,
              selectedCut: 'Dum Special with Nalli',
            },
            {
              id: 'sub-it-2',
              product: PRODUCTS.find(p => p.id === 'prod-chk-biryani-cut') || PRODUCTS[3],
              quantity: 1,
            }
          ],
          pricePerDelivery: 679,
          deliveryAddress: INITIAL_ADDRESSES[0],
          paymentMode: 'auto_upi',
          startDate: '01 Aug 2026',
          nextDeliveryDate: 'This Sunday, 7:30 AM',
          status: 'active',
          totalDeliveriesCompleted: 3,
        }
      ];
    } catch {
      return [];
    }
  });

  // Reviews
  const [reviews, setReviews] = useState<Review[]>(() => {
    try {
      const saved = localStorage.getItem('fm_reviews');
      return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
    } catch {
      return INITIAL_REVIEWS;
    }
  });

  // Notifications
  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    try {
      const saved = localStorage.getItem('fm_notifs');
      return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
    } catch {
      return INITIAL_NOTIFICATIONS;
    }
  });
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  // Storage sync
  useEffect(() => {
    localStorage.setItem('fm_lang', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('fm_products_v2', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('fm_store_settings', JSON.stringify(storeSettings));
  }, [storeSettings]);

  useEffect(() => {
    localStorage.setItem('fm_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('fm_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('fm_subs', JSON.stringify(subscriptions));
  }, [subscriptions]);

  useEffect(() => {
    localStorage.setItem('fm_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('fm_notifs', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('fm_addresses', JSON.stringify(addresses));
  }, [addresses]);

  // Live order dynamic simulation effect
  useEffect(() => {
    if (!activeOrder || activeOrder.status === 'delivered' || activeOrder.status === 'cancelled') return;

    const interval = setInterval(() => {
      setOrders(prevOrders => {
        return prevOrders.map(order => {
          if (order.id === activeOrder.id && order.deliveryPartner && order.status === 'out_for_delivery') {
            const currentMins = order.deliveryPartner.estimatedMinutesRemaining;
            if (currentMins > 1) {
              const newMins = currentMins - 1;
              const updatedPartner = {
                ...order.deliveryPartner,
                estimatedMinutesRemaining: newMins,
                currentLat: order.deliveryPartner.currentLat + (order.deliveryPartner.destinationLat - order.deliveryPartner.currentLat) * 0.12,
                currentLng: order.deliveryPartner.currentLng + (order.deliveryPartner.destinationLng - order.deliveryPartner.currentLng) * 0.12,
              };
              const updatedOrder = { ...order, deliveryPartner: updatedPartner };
              if (activeOrder.id === order.id) {
                setActiveOrder(updatedOrder);
              }
              return updatedOrder;
            } else if (currentMins === 1) {
              const updatedOrder: Order = {
                ...order,
                status: 'delivered',
                statusTimestamps: {
                  ...order.statusTimestamps,
                  delivered: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                }
              };
              if (activeOrder.id === order.id) {
                setActiveOrder(updatedOrder);
              }
              addNotification({
                title: '✅ Order Delivered Fresh!',
                titleHi: '✅ ऑर्डर ताज़ा डिलीवर हो गया!',
                message: `Order #${order.id} has been delivered to your doorstep. Enjoy your meal!`,
                messageHi: `ऑर्डर #${order.id} आपके घर डिलीवर हो चुका है। कृपया रिव्यू शेयर करें!`,
                type: 'order',
                orderId: order.id,
              });
              return updatedOrder;
            }
          }
          return order;
        });
      });
    }, 15000);

    return () => clearInterval(interval);
  }, [activeOrder?.id, activeOrder?.status]);

  // Translation helper
  const t = (en: string, hi: string) => {
    return language === 'hi' ? hi : en;
  };

  // Product Inventory Handlers (Control for Butcher / Store Owner)
  const addProduct = (newProdData: Omit<Product, 'id'>) => {
    const newId = `prod-custom-${Date.now()}`;
    const newProduct: Product = {
      id: newId,
      ...newProdData,
      inStock: newProdData.inStock !== false,
      rating: newProdData.rating || 5.0,
      reviewCount: newProdData.reviewCount || 1,
      cutOptions: newProdData.cutOptions || [],
      cookingBestFor: newProdData.cookingBestFor || ['Curry', 'Roast'],
      cookingBestForHi: newProdData.cookingBestForHi || ['करी', 'रोस्ट'],
      synonyms: newProdData.synonyms || [newProdData.name.toLowerCase(), newProdData.category],
    };

    setProducts(prev => [newProduct, ...prev]);

    addNotification({
      title: '📦 New Product Added to Store',
      titleHi: '📦 नया प्रोडक्ट स्टोर में जोड़ा गया',
      message: `${newProduct.name} is now live in your catalog.`,
      messageHi: `${newProduct.nameHi} अब आपकी दुकान पर उपलब्ध है।`,
      type: 'promo'
    });
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    // also remove from cart if present
    setCart(prev => prev.filter(item => item.product.id !== id));
  };

  const toggleProductStock = (id: string) => {
    setProducts(prev => prev.map(p => {
      if (p.id === id) {
        const nextState = !(p.inStock !== false);
        return { ...p, inStock: nextState };
      }
      return p;
    }));
  };

  const resetProductsToDefault = () => {
    setProducts(PRODUCTS);
    localStorage.setItem('fm_products_v2', JSON.stringify(PRODUCTS));
  };

  const updateStoreSettings = (updates: Partial<StoreSettings>) => {
    setStoreSettings(prev => ({ ...prev, ...updates }));
  };

  // Order Management Handlers
  const updateOrderStatus = (orderId: string, status: OrderStatus, customPartner?: any) => {
    setOrders(prev => prev.map(order => {
      if (order.id === orderId) {
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const updatedTimestamps = { ...order.statusTimestamps, [status]: time };
        const updated: Order = {
          ...order,
          status,
          statusTimestamps: updatedTimestamps,
          deliveryPartner: customPartner || order.deliveryPartner,
        };
        if (activeOrder?.id === orderId) {
          setActiveOrder(updated);
        }
        return updated;
      }
      return order;
    }));

    addNotification({
      title: `Order #${orderId} Status: ${status.replace(/_/g, ' ').toUpperCase()}`,
      titleHi: `ऑर्डर #${orderId} स्थिति: ${status}`,
      message: `Order #${orderId} updated by store manager.`,
      messageHi: `ऑर्डर #${orderId} की स्थिति अपडेट कर दी गई है।`,
      type: 'order',
      orderId,
    });
  };

  const deleteOrder = (orderId: string) => {
    setOrders(prev => prev.filter(o => o.id !== orderId));
    if (activeOrder?.id === orderId) {
      setActiveOrder(null);
    }
  };

  // Cart operations
  const addToCart = (
    product: Product, 
    qty = 1, 
    options?: { cut?: string; skin?: 'skinless' | 'with_skin'; fat?: 'standard' | 'extra_lean' | 'medium'; note?: string }
  ) => {
    if (product.inStock === false) {
      alert(language === 'hi' ? 'यह आइटम वर्तमान में आउट ऑफ स्टॉक है।' : 'This item is currently out of stock.');
      return;
    }

    const selectedCut = options?.cut || (product.cutOptions.length > 0 ? product.cutOptions[0].name : undefined);
    const selectedSkin = options?.skin || 'skinless';
    const selectedFatTrim = options?.fat || 'standard';
    const cartItemId = `${product.id}-${selectedCut || 'default'}-${selectedSkin}-${selectedFatTrim}`;

    setCart(prev => {
      const existing = prev.find(item => item.id === cartItemId);
      if (existing) {
        return prev.map(item => 
          item.id === cartItemId ? { ...item, quantity: item.quantity + qty } : item
        );
      } else {
        return [
          ...prev,
          {
            id: cartItemId,
            product,
            quantity: qty,
            selectedCut,
            selectedSkin,
            selectedFatTrim,
            customNote: options?.note
          }
        ];
      }
    });

    addNotification({
      title: '🛒 Added to Cart',
      titleHi: '🛒 कार्ट में जोड़ा गया',
      message: `${product.name} (${qty} pack) added to your fresh basket.`,
      messageHi: `${product.nameHi} (${qty} पैक) आपकी टोकरी में जुड़ गया।`,
      type: 'promo'
    });
  };

  const updateCartQuantity = (itemId: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart(prev => prev.map(item => item.id === itemId ? { ...item, quantity: qty } : item));
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => prev.filter(item => item.id !== itemId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);

  // Place Order
  const placeOrder = (orderPayload: {
    deliverySlot: string;
    deliveryDate: string;
    deliveryAddress: DeliveryAddress;
    paymentMethod: 'upi' | 'card' | 'netbanking' | 'wallet' | 'cod';
    appliedCoupon?: string;
    discount: number;
    tip: number;
  }) => {
    const subtotal = cartSubtotal;
    const packagingFee = 29;
    const deliveryFee = subtotal >= storeSettings.freeDeliveryAbove || orderPayload.appliedCoupon === 'FREEDEL' ? 0 : storeSettings.deliveryFee;
    const total = Math.max(0, subtotal - orderPayload.discount + packagingFee + deliveryFee + orderPayload.tip);
    
    const newOrderId = `FM-${Math.floor(10000 + Math.random() * 90000)}`;
    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newOrder: Order = {
      id: newOrderId,
      createdAt: new Date().toISOString(),
      items: [...cart],
      subtotal,
      discount: orderPayload.discount,
      deliveryFee,
      packagingFee,
      tip: orderPayload.tip,
      total,
      appliedCoupon: orderPayload.appliedCoupon,
      deliverySlot: orderPayload.deliverySlot,
      deliveryDate: orderPayload.deliveryDate,
      deliveryAddress: orderPayload.deliveryAddress,
      paymentMethod: orderPayload.paymentMethod,
      paymentStatus: 'completed',
      status: 'placed',
      statusTimestamps: {
        placed: currentTime,
      },
      deliveryPartner: {
        name: 'Arun Singh (Certified Cold-Chain Rider)',
        phone: '+91 98450 12894',
        vehicleNumber: 'KA 05 MZ 8831',
        rating: 4.9,
        currentLat: 12.9360,
        currentLng: 77.6210,
        destinationLat: 12.9279,
        destinationLng: 77.6271,
        temperatureReading: '2.4°C Chilled',
        estimatedMinutesRemaining: storeSettings.expressDeliveryMinutes || 30,
      }
    };

    setOrders(prev => [newOrder, ...prev]);
    setActiveOrder(newOrder);
    clearCart();
    setIsCheckoutOpen(false);

    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore
    }

    addNotification({
      title: '🎉 Order Placed Successfully!',
      titleHi: '🎉 ऑर्डर सफलतापूर्वक दर्ज हुआ!',
      message: `Order #${newOrderId} confirmed! Our master butchers are preparing your fresh cuts now.`,
      messageHi: `ऑर्डर #${newOrderId} कन्फर्म हुआ! मास्टर कसाई ताज़ा कटिंग तैयार कर रहे हैं।`,
      type: 'order',
      orderId: newOrderId,
    });

    // Auto advance demo status
    setTimeout(() => {
      advanceDemoOrderStatus(newOrderId);
    }, 8000);

    return newOrder;
  };

  const advanceDemoOrderStatus = (orderId: string) => {
    setOrders(prevOrders => {
      return prevOrders.map(order => {
        if (order.id === orderId) {
          const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          let nextStatus: OrderStatus = order.status;
          const timestamps = { ...order.statusTimestamps };

          if (order.status === 'placed') {
            nextStatus = 'butchered_cleaning';
            timestamps.butchered_cleaning = currentTime;
            addNotification({
              title: '🥩 Fresh Butchering & RO Wash Complete',
              titleHi: '🥩 ताज़ा कटिंग और आरओ वॉश पूर्ण',
              message: `Order #${orderId}: Cleaned with 4-stage RO water and passed quality inspection.`,
              messageHi: `ऑर्डर #${orderId}: 4-स्टेज आरओ पानी से धुला और क्वालिटी चेक पास हुआ।`,
              type: 'freshness',
              orderId,
            });
          } else if (order.status === 'butchered_cleaning') {
            nextStatus = 'quality_sealed';
            timestamps.quality_sealed = currentTime;
            addNotification({
              title: '❄️ Vacuum Sealed at 2.4°C',
              titleHi: '❄️ 2.4°C पर वैक्यूम सील किया गया',
              message: `Order #${orderId}: Packed in antibacterial chilled box with gel ice shields.`,
              messageHi: `ऑर्डर #${orderId}: आइस-जेल शील्ड के साथ चिल्ड बॉक्स में पैक हुआ।`,
              type: 'freshness',
              orderId,
            });
          } else if (order.status === 'quality_sealed') {
            nextStatus = 'out_for_delivery';
            timestamps.out_for_delivery = currentTime;
            addNotification({
              title: '🛵 Out for Delivery!',
              titleHi: '🛵 डिलीवरी पार्टनर रवाना हुआ!',
              message: `Arun Singh is riding to your location with your chilled meat. Track live!`,
              messageHi: `अरुण सिंह आपका ताज़ा मटन/चिकन लेकर निकल चुका है। लाइव ट्रैक करें!`,
              type: 'order',
              orderId,
            });
          } else if (order.status === 'out_for_delivery') {
            nextStatus = 'delivered';
            timestamps.delivered = currentTime;
            addNotification({
              title: '✅ Delivered to Your Doorstep',
              titleHi: '✅ आपके घर डिलीवर हो चुका है',
              message: `Enjoy your fresh meat meal! Please leave a review for extra loyalty points.`,
              messageHi: `ताज़ा मीट का आनंद लें! अतिरिक्त पॉइंट्स के लिए रिव्यू अवश्य लिखें।`,
              type: 'order',
              orderId,
            });
          }

          const updated = {
            ...order,
            status: nextStatus,
            statusTimestamps: timestamps
          };

          if (activeOrder?.id === orderId) {
            setActiveOrder(updated);
          }
          return updated;
        }
        return order;
      });
    });
  };

  // Subscriptions
  const createSubscription = (subData: {
    planName: string;
    planNameHi?: string;
    frequency: any;
    deliveryDayOfWeek: string[];
    preferredSlot: string;
    items: CartItem[];
    pricePerDelivery: number;
    deliveryAddress: DeliveryAddress;
    paymentMode: any;
  }) => {
    const newSubId = `SUB-${Math.floor(10000 + Math.random() * 90000)}`;
    const newSub: UserSubscription = {
      id: newSubId,
      ...subData,
      startDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      nextDeliveryDate: `Next ${subData.deliveryDayOfWeek[0] || 'Sunday'}, 7:30 AM`,
      status: 'active',
      totalDeliveriesCompleted: 0,
    };

    setSubscriptions(prev => [newSub, ...prev]);

    addNotification({
      title: '📦 Subscription Activated!',
      titleHi: '📦 सब्सक्रिप्शन शुरू हो गया!',
      message: `You subscribed to ${subData.planName}. Enjoy 15% off and automated doorstep deliveries!`,
      messageHi: `आपने ${subData.planNameHi || subData.planName} सब्सक्राइब किया है। 15% छूट और समय पर डिलीवरी!`,
      type: 'subscription'
    });

    try {
      confetti({ particleCount: 80, spread: 60 });
    } catch {}
  };

  const toggleSubscriptionStatus = (subId: string) => {
    setSubscriptions(prev => prev.map(sub => {
      if (sub.id === subId) {
        const nextStatus = sub.status === 'active' ? 'paused' : 'active';
        addNotification({
          title: `Subscription ${nextStatus === 'active' ? 'Resumed' : 'Paused'}`,
          titleHi: `सब्सक्रिप्शन ${nextStatus === 'active' ? 'पुनः चालू' : 'रोक दिया गया'}`,
          message: `Subscription #${subId} has been updated.`,
          messageHi: `सब्सक्रिप्शन #${subId} अपडेट कर दिया गया है।`,
          type: 'subscription'
        });
        return { ...sub, status: nextStatus };
      }
      return sub;
    }));
  };

  const cancelSubscription = (subId: string) => {
    setSubscriptions(prev => prev.map(sub => sub.id === subId ? { ...sub, status: 'cancelled' } : sub));
    addNotification({
      title: 'Subscription Cancelled',
      titleHi: 'सब्सक्रिप्शन रद्द कर दिया गया',
      message: `Subscription #${subId} has been cancelled.`,
      messageHi: `सब्सक्रिप्शन #${subId} रद्द कर दिया गया है।`,
      type: 'subscription'
    });
  };

  // Reviews
  const addReview = (reviewData: {
    productId: string;
    userName: string;
    rating: number;
    title: string;
    comment: string;
    tags: string[];
    imageUrl?: string;
  }) => {
    const newRev: Review = {
      id: `rev-${Date.now()}`,
      ...reviewData,
      date: 'Just now',
      verifiedBuyer: true,
      likes: 1,
    };
    setReviews(prev => [newRev, ...prev]);

    addNotification({
      title: '⭐ Review Submitted!',
      titleHi: '⭐ रिव्यू सबमिट हुआ!',
      message: 'Thank you for your valuable feedback! +50 MeatCash bonus added.',
      messageHi: 'आपकी मूल्यवान समीक्षा के लिए धन्यवाद! +50 बोनस पॉइंट्स जोड़े गए।',
      type: 'promo'
    });
  };

  const likeReview = (reviewId: string) => {
    setReviews(prev => prev.map(r => r.id === reviewId ? { ...r, likes: r.likes + 1 } : r));
  };

  // Notifications
  const addNotification = (notif: {
    title: string;
    titleHi: string;
    message: string;
    messageHi: string;
    type: 'order' | 'subscription' | 'promo' | 'freshness';
    orderId?: string;
  }) => {
    const newN: AppNotification = {
      id: `notif-${Date.now()}-${Math.random()}`,
      ...notif,
      timestamp: 'Just now',
      read: false,
    };
    setNotifications(prev => [newN, ...prev]);
  };

  const markNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  // Addresses
  const saveNewAddress = (addr: Omit<DeliveryAddress, 'id'>) => {
    const newAddress: DeliveryAddress = {
      id: `addr-${Date.now()}`,
      ...addr,
    };
    setAddresses(prev => [newAddress, ...prev]);
    setSelectedAddress(newAddress);
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        activeTab,
        setActiveTab,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        toggleProductStock,
        resetProductsToDefault,
        storeSettings,
        updateStoreSettings,
        isStoreControlOpen,
        setIsStoreControlOpen,
        cart,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        cartSubtotal,
        activeCutModalProduct,
        setActiveCutModalProduct,
        activeDetailProduct,
        setActiveDetailProduct,
        activeReviewModalProduct,
        setActiveReviewModalProduct,
        activeRecipeModal,
        setActiveRecipeModal,
        isCheckoutOpen,
        setIsCheckoutOpen,
        orders,
        activeOrder,
        setActiveOrder,
        updateOrderStatus,
        deleteOrder,
        placeOrder,
        advanceDemoOrderStatus,
        subscriptions,
        createSubscription,
        toggleSubscriptionStatus,
        cancelSubscription,
        reviews,
        addReview,
        likeReview,
        notifications,
        isNotificationsOpen,
        setIsNotificationsOpen,
        markNotificationsAsRead,
        addNotification,
        addresses,
        selectedAddress,
        setSelectedAddress,
        saveNewAddress,
        t,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
