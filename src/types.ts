export type Language = 'en' | 'hi';

export type MeatCategory = 'chicken' | 'mutton';

export type ProductCategory = MeatCategory;

export type CutType = 'curry_cut' | 'boneless' | 'biryani_cut' | 'chops' | 'keema' | 'whole' | 'drumsticks' | 'wings' | 'liver_special' | 'nihari_nalli' | 'paya_soup';

export interface ProductCutOption {
  id: string;
  name: string;
  nameHi: string;
  description: string;
  piecesCount?: string;
  priceModifier?: number;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  userAvatar?: string;
  rating: number; // 1-5
  date: string;
  title: string;
  comment: string;
  verifiedBuyer: boolean;
  tags: string[];
  likes: number;
  imageUrl?: string;
}

export interface Product {
  id: string;
  name: string;
  nameHi: string;
  category: MeatCategory;
  cutType: CutType;
  tagline: string;
  taglineHi: string;
  description: string;
  descriptionHi: string;
  weightGrams: number;
  grossWeightGrams?: number;
  netWeightGrams: number;
  price: number;
  originalPrice: number;
  serves: string;
  pieces: string;
  servesHi: string;
  piecesHi: string;
  imageUrl: string;
  isBestSeller?: boolean;
  isNew?: boolean;
  isHalal: boolean;
  isOrganic?: boolean;
  inStock?: boolean;
  synonyms?: string[];
  boneType: 'bone_in' | 'boneless' | 'mixed';
  nutrition: {
    protein: string;
    calories: string;
    fat: string;
    iron?: string;
  };
  temperature: string; // e.g. "0°C - 4°C chilled"
  rating: number;
  reviewCount: number;
  storageDays: number;
  cutOptions: ProductCutOption[];
  cookingBestFor: string[];
  cookingBestForHi: string[];
}

export interface StoreSettings {
  isOpen: boolean;
  closedMessage: string;
  closedMessageHi: string;
  deliveryFee: number;
  freeDeliveryAbove: number;
  expressDeliveryMinutes: number;
  shopPhone: string;
  shopUpiId: string;
  announcementTicker: string;
  announcementTickerHi: string;
  showAnnouncement: boolean;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  selectedCut?: string;
  selectedSkin?: 'skinless' | 'with_skin';
  selectedFatTrim?: 'standard' | 'extra_lean' | 'medium';
  customNote?: string;
}

export type OrderStatus = 
  | 'placed'
  | 'butchered_cleaning'
  | 'quality_sealed'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled';

export interface DeliveryAddress {
  id: string;
  name: string;
  phone: string;
  street: string;
  landmark: string;
  area: string;
  city: string;
  pincode: string;
  tag: 'home' | 'work' | 'other';
  isDefault?: boolean;
}

export interface Order {
  id: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  packagingFee: number;
  tip: number;
  total: number;
  appliedCoupon?: string;
  deliverySlot: string;
  deliveryDate: string;
  deliveryAddress: DeliveryAddress;
  paymentMethod: 'upi' | 'card' | 'netbanking' | 'wallet' | 'cod';
  paymentStatus: 'completed' | 'pending' | 'failed';
  status: OrderStatus;
  statusTimestamps: {
    placed: string;
    butchered_cleaning?: string;
    quality_sealed?: string;
    out_for_delivery?: string;
    delivered?: string;
  };
  deliveryPartner?: {
    name: string;
    phone: string;
    vehicleNumber: string;
    rating: number;
    currentLat: number;
    currentLng: number;
    destinationLat: number;
    destinationLng: number;
    temperatureReading: string;
    estimatedMinutesRemaining: number;
  };
}

export type SubscriptionFrequency = 'weekly' | 'bi_weekly' | 'every_sunday' | 'twice_a_week' | 'monthly';

export interface SubscriptionPlan {
  id: string;
  name: string;
  nameHi: string;
  description: string;
  descriptionHi: string;
  category: MeatCategory | 'mixed';
  items: {
    productId: string;
    productName: string;
    quantity: number;
    weight: string;
  }[];
  frequency: SubscriptionFrequency;
  frequencyLabel: string;
  frequencyLabelHi: string;
  basePricePerDelivery: number;
  discountedPricePerDelivery: number;
  savingsPercentage: number;
  freeDelivery: boolean;
  popular?: boolean;
  imageUrl: string;
}

export interface UserSubscription {
  id: string;
  planId?: string;
  planName: string;
  planNameHi?: string;
  frequency: SubscriptionFrequency;
  deliveryDayOfWeek: string[]; // e.g. ["Sunday", "Wednesday"]
  preferredSlot: string; // "Morning (7:00 AM - 9:00 AM)"
  items: CartItem[];
  pricePerDelivery: number;
  deliveryAddress: DeliveryAddress;
  paymentMode: 'auto_upi' | 'card_mandate' | 'wallet' | 'cod';
  startDate: string;
  nextDeliveryDate: string;
  status: 'active' | 'paused' | 'cancelled';
  totalDeliveriesCompleted: number;
}

export interface Recipe {
  id: string;
  title: string;
  titleHi: string;
  category: 'mutton' | 'chicken';
  cookingTimeMinutes: number;
  prepTimeMinutes: number;
  difficulty: 'Easy' | 'Medium' | 'Chef Special';
  difficultyHi: string;
  servings: number;
  calories: string;
  imageUrl: string;
  recommendedMeatProductId: string;
  recommendedMeatName: string;
  ingredients: string[];
  ingredientsHi: string[];
  steps: string[];
  stepsHi: string[];
  chefTips: string;
  chefTipsHi: string;
}

export interface AppNotification {
  id: string;
  orderId?: string;
  title: string;
  titleHi: string;
  message: string;
  messageHi: string;
  timestamp: string;
  read: boolean;
  type: 'order' | 'subscription' | 'promo' | 'freshness';
}
