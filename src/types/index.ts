export type ViewMode = 'mobile' | 'responsive' | 'website' | 'restaurant-portal' | 'delivery-portal' | 'admin-portal';

export type AndroidScreen = 
  | 'home'
  | 'restaurant-detail'
  | 'cart'
  | 'checkout'
  | 'order-tracking'
  | 'orders-history'
  | 'profile'
  | 'flutter-export'
  | 'search';

export type FoodType = 'veg' | 'non-veg' | 'egg';

export interface CustomizationOption {
  id: string;
  name: string;
  price: number;
}

export interface CustomizationGroup {
  id: string;
  title: string;
  required: boolean;
  maxSelect: number;
  options: CustomizationOption[];
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  type: FoodType;
  category: string;
  isBestseller?: boolean;
  isChefSpecial?: boolean;
  isAvailable?: boolean;
  rating: number;
  ratingCount: number;
  spiciness?: 'mild' | 'medium' | 'hot';
  customizationGroups?: CustomizationGroup[];
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string[];
  image: string;
  rating: number;
  ratingCount: number;
  deliveryTime: string; // e.g. "20-25 mins"
  deliveryTimeMinutes: number;
  distance: string; // e.g. "2.4 km"
  costForTwo: number;
  offer: string; // e.g. "50% OFF up to ₹100"
  pureVeg?: boolean;
  featured?: boolean;
  isOpen?: boolean;
  commissionRate?: number; // e.g. 15%
  phone?: string;
  ownerName?: string;
  totalOrdersCount?: number;
  totalEarnings?: number;
  address: string;
  area: string;
  tags: string[];
  menu: MenuItem[];
}

export interface Category {
  id: string;
  name: string;
  image: string;
  icon?: string;
  itemCount: number;
}

export interface CartCustomization {
  groupId: string;
  groupTitle: string;
  optionId: string;
  optionName: string;
  price: number;
}

export interface CartItem {
  id: string; // unique item id (item.id + serialized options)
  menuItem: MenuItem;
  restaurantId: string;
  restaurantName: string;
  quantity: number;
  selectedOptions: CartCustomization[];
  itemTotal: number;
  specialInstructions?: string;
}

export interface Address {
  id: string;
  type: 'Home' | 'Work' | 'Other';
  label: string;
  fullAddress: string;
  landmark?: string;
  pinCode: string;
  isDefault?: boolean;
}

export type OrderStage = 'placed' | 'preparing' | 'out_for_delivery' | 'delivered' | 'cancelled';

export interface DeliveryPartner {
  id: string;
  name: string;
  phone: string;
  photo: string;
  rating: number;
  totalDeliveries: number;
  vehicleNumber: string;
  vehicleType: string;
  isOnline?: boolean;
  todayEarnings?: number;
  todayTrips?: number;
  currentLat?: number;
  currentLng?: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  restaurant: {
    id: string;
    name: string;
    image: string;
    area: string;
    address: string;
    phone: string;
  };
  items: CartItem[];
  itemTotal: number;
  deliveryFee: number;
  platformFee: number;
  taxes: number;
  discount: number;
  tip: number;
  grandTotal: number;
  appliedCoupon?: string;
  deliveryAddress: Address;
  paymentMethod: 'COD' | 'UPI' | 'Card' | 'NetBanking';
  paymentStatus: 'Paid' | 'Pending' | 'Cash On Delivery';
  stage: OrderStage;
  kitchenStatus?: 'pending' | 'cooking' | 'ready_for_pickup' | 'rejected';
  prepTimeMinutes?: number;
  estimatedDeliveryTime: string;
  deliveryPartner: DeliveryPartner;
  hasRatedFood?: boolean;
  hasRatedPartner?: boolean;
  foodRating?: number;
  partnerRating?: number;
  feedbackTags?: string[];
  rejectionReason?: string;
}

export interface Coupon {
  code: string;
  title: string;
  description: string;
  discountPercentage?: number;
  flatDiscount?: number;
  maxDiscount?: number;
  minOrderValue: number;
  isActive?: boolean;
  redemptionCount?: number;
}

export interface User {
  id: string;
  name: string;
  phone: string;
  email: string;
  avatar: string;
  savedAddresses: Address[];
}

