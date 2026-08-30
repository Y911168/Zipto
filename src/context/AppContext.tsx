import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  ViewMode, 
  AndroidScreen, 
  Restaurant, 
  MenuItem, 
  CartItem, 
  CartCustomization, 
  Address, 
  Order, 
  OrderStage, 
  Coupon, 
  User,
  DeliveryPartner
} from '../types';
import { 
  MOCK_RESTAURANTS, 
  MOCK_COUPONS, 
  MOCK_DELIVERY_PARTNER, 
  MOCK_USER 
} from '../data/mockData';

interface RiderWallet {
  todayEarnings: number;
  todayTrips: number;
  tips: number;
  cashCollected: number;
}

interface AppContextType {
  // Navigation & View
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  androidScreen: AndroidScreen;
  setAndroidScreen: (screen: AndroidScreen) => void;
  selectedRestaurant: Restaurant | null;
  setSelectedRestaurant: (restaurant: Restaurant | null) => void;
  customizingItem: MenuItem | null;
  setCustomizingItem: (item: MenuItem | null) => void;
  activeOrder: Order | null;
  setActiveOrder: (order: Order | null) => void;
  
  // Restaurants Store
  restaurants: Restaurant[];
  setRestaurants: React.Dispatch<React.SetStateAction<Restaurant[]>>;
  partnerRestaurantId: string;
  setPartnerRestaurantId: (id: string) => void;
  currentPartnerRestaurant: Restaurant | undefined;

  // Restaurant Partner Operations
  toggleRestaurantOpenStatus: (restaurantId: string) => void;
  addMenuItem: (restaurantId: string, item: Omit<MenuItem, 'id' | 'restaurantId' | 'rating' | 'ratingCount'>) => void;
  updateMenuItem: (restaurantId: string, updatedItem: MenuItem) => void;
  deleteMenuItem: (restaurantId: string, itemId: string) => void;
  toggleMenuItemAvailability: (restaurantId: string, itemId: string) => void;
  updateRestaurantDetails: (restaurantId: string, updates: Partial<Restaurant>) => void;
  acceptPartnerOrder: (orderId: string, prepTimeMins?: number) => void;
  rejectPartnerOrder: (orderId: string, reason: string) => void;
  markOrderReadyForPickup: (orderId: string) => void;

  // Rider / Delivery Partner Operations
  isRiderOnline: boolean;
  setIsRiderOnline: (online: boolean) => void;
  activeRider: DeliveryPartner;
  riderWallet: RiderWallet;
  acceptDeliveryRun: (orderId: string) => void;
  markRiderArrivedAtStore: (orderId: string) => void;
  markRiderPickedUp: (orderId: string) => void;
  markRiderDelivered: (orderId: string) => void;

  // Admin Dashboard & Platform
  coupons: Coupon[];
  addCoupon: (coupon: Coupon) => void;
  toggleCouponStatus: (code: string) => void;
  deleteCoupon: (code: string) => void;
  onboardNewRestaurant: (newRest: Omit<Restaurant, 'id'>) => Restaurant;
  updateCommissionRate: (restaurantId: string, rate: number) => void;

  // Search & Filters
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  isPureVegOnly: boolean;
  setIsPureVegOnly: (vegOnly: boolean) => void;
  sortBy: 'rating' | 'deliveryTime' | 'costForTwo';
  setSortBy: (sort: 'rating' | 'deliveryTime' | 'costForTwo') => void;

  // Cart
  cart: CartItem[];
  addToCart: (item: MenuItem, selectedOptions?: CartCustomization[], specialInstructions?: string) => void;
  updateQuantity: (cartItemId: string, delta: number) => void;
  removeFromCart: (cartItemId: string) => void;
  clearCart: () => void;
  cartRestaurant: Restaurant | null;
  
  // Checkout & Pricing
  appliedCoupon: Coupon | null;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  tipAmount: number;
  setTipAmount: (tip: number) => void;
  deliveryFee: number;
  platformFee: number;
  itemTotal: number;
  discountTotal: number;
  taxesTotal: number;
  grandTotal: number;

  // Location & User
  user: User;
  setUser: React.Dispatch<React.SetStateAction<User>>;
  selectedAddress: Address;
  setSelectedAddress: (address: Address) => void;
  addNewAddress: (address: Omit<Address, 'id'>) => void;

  // Orders & Tracking
  orderHistory: Order[];
  placeOrder: (paymentMethod: 'COD' | 'UPI' | 'Card' | 'NetBanking') => Order;
  advanceOrderStage: (orderId: string, nextStage?: OrderStage) => void;
  submitRating: (orderId: string, foodRating: number, partnerRating: number, tags: string[], comment?: string) => void;
  
  // Toast notifications
  toastMessage: string | null;
  showToast: (msg: string) => void;

  // Rating Modal
  ratingModalOrder: Order | null;
  setRatingModalOrder: (order: Order | null) => void;

  // Auth modal
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (isOpen: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [viewMode, setViewMode] = useState<ViewMode>('mobile');
  const [androidScreen, setAndroidScreen] = useState<AndroidScreen>('home');
  
  // Shared Live Restaurants State
  const [restaurants, setRestaurants] = useState<Restaurant[]>(() => {
    const saved = localStorage.getItem('zipto_restaurants');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return MOCK_RESTAURANTS.map((r, i) => ({
      ...r,
      isOpen: i !== 5, // all open except one to show toggle
      commissionRate: 15,
      phone: '+91 80 4123 7890',
      ownerName: 'Rajesh Sharma',
      totalOrdersCount: 142 + i * 45,
      totalEarnings: (142 + i * 45) * 340,
      menu: r.menu.map(m => ({ ...m, isAvailable: true }))
    }));
  });

  const [partnerRestaurantId, setPartnerRestaurantId] = useState<string>('rest-puffizza');
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(restaurants[0] || null);
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  
  // Rider State
  const [isRiderOnline, setIsRiderOnline] = useState<boolean>(true);
  const [activeRider, setActiveRider] = useState<DeliveryPartner>({
    ...MOCK_DELIVERY_PARTNER,
    isOnline: true,
    todayEarnings: 840,
    todayTrips: 12,
  });
  const [riderWallet, setRiderWallet] = useState<RiderWallet>({
    todayEarnings: 840,
    todayTrips: 12,
    tips: 140,
    cashCollected: 650,
  });

  // Coupons State
  const [coupons, setCoupons] = useState<Coupon[]>(() => {
    const saved = localStorage.getItem('zipto_coupons');
    if (saved) {
      try { return JSON.parse(saved); } catch {}
    }
    return MOCK_COUPONS.map(c => ({ ...c, isActive: true, redemptionCount: Math.floor(Math.random() * 200) + 40 }));
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isPureVegOnly, setIsPureVegOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'rating' | 'deliveryTime' | 'costForTwo'>('rating');

  const [user, setUser] = useState<User>(() => {
    const saved = localStorage.getItem('zipto_user');
    return saved ? JSON.parse(saved) : MOCK_USER;
  });

  const [selectedAddress, setSelectedAddress] = useState<Address>(user.savedAddresses[0]);
  const [cart, setCart] = useState<CartItem[]>(() => {
    const initialItem = MOCK_RESTAURANTS[0].menu[0];
    return [
      {
        id: `${initialItem.id}_regular`,
        menuItem: initialItem,
        restaurantId: MOCK_RESTAURANTS[0].id,
        restaurantName: MOCK_RESTAURANTS[0].name,
        quantity: 1,
        selectedOptions: [
          {
            groupId: 'portion',
            groupTitle: 'Portion Size',
            optionId: 'regular',
            optionName: 'Regular (Serves 1, 2 Pcs Chicken)',
            price: 0,
          }
        ],
        itemTotal: initialItem.price,
      }
    ];
  });

  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(coupons[0] || null);
  const [tipAmount, setTipAmount] = useState<number>(20);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [ratingModalOrder, setRatingModalOrder] = useState<Order | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Initial order in history to test tracking immediately
  const [orderHistory, setOrderHistory] = useState<Order[]>(() => {
    const initialOrder: Order = {
      id: 'ord-9042',
      orderNumber: 'ZIP-9042',
      createdAt: 'Just now',
      restaurant: {
        id: MOCK_RESTAURANTS[0].id,
        name: MOCK_RESTAURANTS[0].name,
        image: MOCK_RESTAURANTS[0].image,
        area: MOCK_RESTAURANTS[0].area,
        address: MOCK_RESTAURANTS[0].address,
        phone: '+91 80 4123 7890',
      },
      items: [
        {
          id: `${MOCK_RESTAURANTS[0].menu[0].id}_reg`,
          menuItem: MOCK_RESTAURANTS[0].menu[0],
          restaurantId: MOCK_RESTAURANTS[0].id,
          restaurantName: MOCK_RESTAURANTS[0].name,
          quantity: 1,
          selectedOptions: [
            {
              groupId: 'portion',
              groupTitle: 'Portion Size',
              optionId: 'regular',
              optionName: 'Regular (Serves 1)',
              price: 0,
            }
          ],
          itemTotal: 289,
        },
      ],
      itemTotal: 289,
      deliveryFee: 35,
      platformFee: 5,
      taxes: 14.45,
      discount: 100,
      tip: 20,
      grandTotal: 263.45,
      appliedCoupon: 'ZIPTO50',
      deliveryAddress: MOCK_USER.savedAddresses[0],
      paymentMethod: 'UPI',
      paymentStatus: 'Paid',
      stage: 'out_for_delivery',
      kitchenStatus: 'ready_for_pickup',
      prepTimeMinutes: 20,
      estimatedDeliveryTime: '12-15 mins',
      deliveryPartner: MOCK_DELIVERY_PARTNER,
    };
    return [initialOrder];
  });

  const [activeOrder, setActiveOrder] = useState<Order | null>(orderHistory[0]);

  // Persist storage
  useEffect(() => {
    localStorage.setItem('zipto_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('zipto_restaurants', JSON.stringify(restaurants));
  }, [restaurants]);

  useEffect(() => {
    localStorage.setItem('zipto_coupons', JSON.stringify(coupons));
  }, [coupons]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const currentPartnerRestaurant = restaurants.find((r) => r.id === partnerRestaurantId) || restaurants[0];

  const cartRestaurant = cart.length > 0
    ? restaurants.find((r) => r.id === cart[0].restaurantId) || null
    : null;

  // Cart Calculations
  const itemTotal = cart.reduce((sum, item) => sum + item.itemTotal * item.quantity, 0);
  const deliveryFee = itemTotal > 400 || (appliedCoupon && appliedCoupon.code === 'FREEDEL') ? 0 : 35;
  const platformFee = itemTotal > 0 ? 5 : 0;
  const taxesTotal = Number((itemTotal * 0.05).toFixed(2)); // 5% GST

  let discountTotal = 0;
  if (appliedCoupon && itemTotal >= appliedCoupon.minOrderValue) {
    if (appliedCoupon.discountPercentage) {
      const calcDiscount = (itemTotal * appliedCoupon.discountPercentage) / 100;
      discountTotal = appliedCoupon.maxDiscount ? Math.min(calcDiscount, appliedCoupon.maxDiscount) : calcDiscount;
    } else if (appliedCoupon.flatDiscount) {
      discountTotal = appliedCoupon.flatDiscount;
    }
  }

  const grandTotal = Math.max(0, Number((itemTotal + deliveryFee + platformFee + taxesTotal + tipAmount - discountTotal).toFixed(2)));

  const addToCart = (item: MenuItem, selectedOptions: CartCustomization[] = [], specialInstructions?: string) => {
    if (cart.length > 0 && cart[0].restaurantId !== item.restaurantId) {
      const currentRest = cart[0].restaurantName;
      if (confirm(`Your cart contains items from "${currentRest}". Would you like to clear cart and add from "${item.name}"?`)) {
        setCart([]);
      } else {
        return;
      }
    }

    const optionSum = selectedOptions.reduce((acc, opt) => acc + opt.price, 0);
    const calculatedUnitPrice = item.price + optionSum;
    const optionKey = selectedOptions.map((o) => `${o.groupId}:${o.optionId}`).sort().join('|');
    const customCartItemId = `${item.id}_${optionKey || 'default'}`;

    const rest = restaurants.find((r) => r.id === item.restaurantId);

    setCart((prev) => {
      const existingIndex = prev.findIndex((ci) => ci.id === customCartItemId);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1,
        };
        return updated;
      } else {
        return [
          ...prev,
          {
            id: customCartItemId,
            menuItem: item,
            restaurantId: item.restaurantId,
            restaurantName: rest ? rest.name : 'Restaurant',
            quantity: 1,
            selectedOptions,
            itemTotal: calculatedUnitPrice,
            specialInstructions,
          },
        ];
      }
    });

    showToast(`Added "${item.name}" to cart`);
  };

  const updateQuantity = (cartItemId: string, delta: number) => {
    setCart((prev) => {
      return prev
        .map((item) => {
          if (item.id === cartItemId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((i) => i.id !== cartItemId));
    showToast('Item removed from cart');
  };

  const clearCart = () => {
    setCart([]);
  };

  const applyCoupon = (code: string) => {
    const found = coupons.find((c) => c.code.toUpperCase() === code.toUpperCase().trim() && c.isActive !== false);
    if (!found) {
      return { success: false, message: 'Invalid or expired coupon code' };
    }
    if (itemTotal < found.minOrderValue) {
      return { success: false, message: `Minimum order value of ₹${found.minOrderValue} required for this coupon.` };
    }
    setAppliedCoupon(found);
    showToast(`Coupon ${found.code} applied!`);
    return { success: true, message: `Coupon ${found.code} applied successfully!` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast('Coupon removed');
  };

  const addNewAddress = (newAddr: Omit<Address, 'id'>) => {
    const created: Address = {
      ...newAddr,
      id: `addr-${Date.now()}`,
    };
    setUser((prev) => ({
      ...prev,
      savedAddresses: [created, ...prev.savedAddresses],
    }));
    setSelectedAddress(created);
    showToast('New address saved successfully');
  };

  const placeOrder = (paymentMethod: 'COD' | 'UPI' | 'Card' | 'NetBanking'): Order => {
    const currentRest = cartRestaurant || restaurants[0];
    const orderNum = `ZIP-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber: orderNum,
      createdAt: 'Just now',
      restaurant: {
        id: currentRest.id,
        name: currentRest.name,
        image: currentRest.image,
        area: currentRest.area,
        address: currentRest.address,
        phone: currentRest.phone || '+91 80 4123 7890',
      },
      items: [...cart],
      itemTotal,
      deliveryFee,
      platformFee,
      taxes: taxesTotal,
      discount: discountTotal,
      tip: tipAmount,
      grandTotal,
      appliedCoupon: appliedCoupon ? appliedCoupon.code : undefined,
      deliveryAddress: selectedAddress,
      paymentMethod,
      paymentStatus: paymentMethod === 'COD' ? 'Cash On Delivery' : 'Paid',
      stage: 'placed',
      kitchenStatus: 'pending',
      prepTimeMinutes: 20,
      estimatedDeliveryTime: '20-25 mins',
      deliveryPartner: activeRider,
    };

    setOrderHistory((prev) => [newOrder, ...prev]);
    setActiveOrder(newOrder);
    setCart([]);

    // Update restaurant order count & coupon redemption
    setRestaurants(prev => prev.map(r => {
      if (r.id === currentRest.id) {
        return {
          ...r,
          totalOrdersCount: (r.totalOrdersCount || 0) + 1,
          totalEarnings: (r.totalEarnings || 0) + (grandTotal * 0.85)
        };
      }
      return r;
    }));

    if (appliedCoupon) {
      setCoupons(prev => prev.map(c => c.code === appliedCoupon.code ? { ...c, redemptionCount: (c.redemptionCount || 0) + 1 } : c));
    }

    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FF6B00', '#FFA940', '#10B981', '#3B82F6'],
      });
    } catch {}

    setAndroidScreen('order-tracking');
    return newOrder;
  };

  const advanceOrderStage = (orderId: string, nextStage?: OrderStage) => {
    setOrderHistory((prev) =>
      prev.map((ord) => {
        if (ord.id === orderId) {
          let updatedStage: OrderStage = nextStage || 'placed';
          if (!nextStage) {
            if (ord.stage === 'placed') updatedStage = 'preparing';
            else if (ord.stage === 'preparing') updatedStage = 'out_for_delivery';
            else if (ord.stage === 'out_for_delivery') updatedStage = 'delivered';
          }

          const updatedOrder: Order = {
            ...ord,
            stage: updatedStage,
          };

          if (updatedStage === 'delivered') {
            try {
              confetti({
                particleCount: 100,
                spread: 100,
                origin: { y: 0.5 },
                colors: ['#10B981', '#FF6B00', '#F59E0B'],
              });
            } catch {}
            setTimeout(() => {
              setRatingModalOrder(updatedOrder);
            }, 1200);
          }

          if (activeOrder?.id === orderId) {
            setActiveOrder(updatedOrder);
          }
          return updatedOrder;
        }
        return ord;
      })
    );
  };

  // Restaurant Partner Actions
  const toggleRestaurantOpenStatus = (restaurantId: string) => {
    setRestaurants(prev => prev.map(r => {
      if (r.id === restaurantId) {
        const nextStatus = !r.isOpen;
        showToast(`${r.name} is now ${nextStatus ? '🟢 OPEN (Receiving orders)' : '🔴 CLOSED (Offline)'}`);
        return { ...r, isOpen: nextStatus };
      }
      return r;
    }));
  };

  const addMenuItem = (restaurantId: string, itemData: Omit<MenuItem, 'id' | 'restaurantId' | 'rating' | 'ratingCount'>) => {
    const newItem: MenuItem = {
      ...itemData,
      id: `item-${Date.now()}`,
      restaurantId,
      rating: 5.0,
      ratingCount: 1,
      isAvailable: true,
    };

    setRestaurants(prev => prev.map(r => {
      if (r.id === restaurantId) {
        return {
          ...r,
          menu: [newItem, ...r.menu]
        };
      }
      return r;
    }));

    showToast(`Added "${newItem.name}" to menu!`);
  };

  const updateMenuItem = (restaurantId: string, updatedItem: MenuItem) => {
    setRestaurants(prev => prev.map(r => {
      if (r.id === restaurantId) {
        return {
          ...r,
          menu: r.menu.map(m => m.id === updatedItem.id ? updatedItem : m)
        };
      }
      return r;
    }));
    showToast(`Updated "${updatedItem.name}"`);
  };

  const deleteMenuItem = (restaurantId: string, itemId: string) => {
    setRestaurants(prev => prev.map(r => {
      if (r.id === restaurantId) {
        return {
          ...r,
          menu: r.menu.filter(m => m.id !== itemId)
        };
      }
      return r;
    }));
    showToast('Menu item removed');
  };

  const toggleMenuItemAvailability = (restaurantId: string, itemId: string) => {
    setRestaurants(prev => prev.map(r => {
      if (r.id === restaurantId) {
        return {
          ...r,
          menu: r.menu.map(m => {
            if (m.id === itemId) {
              const next = m.isAvailable === false ? true : false;
              showToast(`"${m.name}" marked ${next ? 'In Stock' : 'Out of Stock'}`);
              return { ...m, isAvailable: next };
            }
            return m;
          })
        };
      }
      return r;
    }));
  };

  const updateRestaurantDetails = (restaurantId: string, updates: Partial<Restaurant>) => {
    setRestaurants(prev => prev.map(r => r.id === restaurantId ? { ...r, ...updates } : r));
    showToast('Restaurant details updated successfully');
  };

  const acceptPartnerOrder = (orderId: string, prepTimeMins = 20) => {
    setOrderHistory(prev => prev.map(ord => {
      if (ord.id === orderId) {
        const updated: Order = {
          ...ord,
          stage: 'preparing',
          kitchenStatus: 'cooking',
          prepTimeMinutes: prepTimeMins,
          estimatedDeliveryTime: `${prepTimeMins + 10} mins`,
        };
        if (activeOrder?.id === orderId) setActiveOrder(updated);
        return updated;
      }
      return ord;
    }));
    showToast(`Order accepted! Cooking started (${prepTimeMins}m prep time).`);
  };

  const rejectPartnerOrder = (orderId: string, reason: string) => {
    setOrderHistory(prev => prev.map(ord => {
      if (ord.id === orderId) {
        const updated: Order = {
          ...ord,
          stage: 'cancelled',
          kitchenStatus: 'rejected',
          rejectionReason: reason,
        };
        if (activeOrder?.id === orderId) setActiveOrder(updated);
        return updated;
      }
      return ord;
    }));
    showToast(`Order rejected: ${reason}`);
  };

  const markOrderReadyForPickup = (orderId: string) => {
    setOrderHistory(prev => prev.map(ord => {
      if (ord.id === orderId) {
        const updated: Order = {
          ...ord,
          kitchenStatus: 'ready_for_pickup',
          stage: 'preparing',
        };
        if (activeOrder?.id === orderId) setActiveOrder(updated);
        return updated;
      }
      return ord;
    }));
    showToast('Order marked Ready for Pickup! Rider notified.');
  };

  // Rider Actions
  const acceptDeliveryRun = (orderId: string) => {
    setOrderHistory(prev => prev.map(ord => {
      if (ord.id === orderId) {
        const updated: Order = {
          ...ord,
          stage: 'preparing',
          deliveryPartner: activeRider
        };
        if (activeOrder?.id === orderId) setActiveOrder(updated);
        return updated;
      }
      return ord;
    }));
    showToast('Delivery request accepted! Route active.');
  };

  const markRiderArrivedAtStore = (orderId: string) => {
    showToast('Arrived at restaurant kitchen. Pickup package.');
  };

  const markRiderPickedUp = (orderId: string) => {
    setOrderHistory(prev => prev.map(ord => {
      if (ord.id === orderId) {
        const updated: Order = {
          ...ord,
          stage: 'out_for_delivery',
          estimatedDeliveryTime: '10-15 mins'
        };
        if (activeOrder?.id === orderId) setActiveOrder(updated);
        return updated;
      }
      return ord;
    }));
    showToast('Package picked up! Delivering to customer.');
  };

  const markRiderDelivered = (orderId: string) => {
    setOrderHistory(prev => prev.map(ord => {
      if (ord.id === orderId) {
        const updated: Order = {
          ...ord,
          stage: 'delivered',
          paymentStatus: 'Paid'
        };
        if (activeOrder?.id === orderId) setActiveOrder(updated);
        return updated;
      }
      return ord;
    }));

    // Update rider wallet (+₹45 delivery fee + tip)
    setRiderWallet(prev => ({
      todayEarnings: prev.todayEarnings + 55,
      todayTrips: prev.todayTrips + 1,
      tips: prev.tips + 20,
      cashCollected: prev.cashCollected,
    }));

    try {
      confetti({
        particleCount: 100,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#10B981', '#3B82F6', '#F59E0B'],
      });
    } catch {}

    showToast('Order delivered successfully! +₹55 added to wallet.');
  };

  // Admin Actions
  const addCoupon = (newCoupon: Coupon) => {
    setCoupons(prev => [newCoupon, ...prev]);
    showToast(`Promo Code "${newCoupon.code}" created!`);
  };

  const toggleCouponStatus = (code: string) => {
    setCoupons(prev => prev.map(c => {
      if (c.code === code) {
        const next = !c.isActive;
        showToast(`Coupon ${code} is now ${next ? 'Active' : 'Disabled'}`);
        return { ...c, isActive: next };
      }
      return c;
    }));
  };

  const deleteCoupon = (code: string) => {
    setCoupons(prev => prev.filter(c => c.code !== code));
    showToast(`Coupon ${code} deleted`);
  };

  const onboardNewRestaurant = (newRestData: Omit<Restaurant, 'id'>) => {
    const created: Restaurant = {
      ...newRestData,
      id: `rest-${Date.now()}`,
      isOpen: true,
      commissionRate: 15,
      totalOrdersCount: 0,
      totalEarnings: 0,
    };
    setRestaurants(prev => [created, ...prev]);
    showToast(`"${created.name}" onboarded successfully to Zipto!`);
    return created;
  };

  const updateCommissionRate = (restaurantId: string, rate: number) => {
    setRestaurants(prev => prev.map(r => r.id === restaurantId ? { ...r, commissionRate: rate } : r));
    showToast(`Commission rate updated to ${rate}%`);
  };

  const submitRating = (orderId: string, foodRating: number, partnerRating: number, tags: string[]) => {
    setOrderHistory((prev) =>
      prev.map((ord) => {
        if (ord.id === orderId) {
          return {
            ...ord,
            hasRatedFood: true,
            hasRatedPartner: true,
            foodRating,
            partnerRating,
            feedbackTags: tags,
          };
        }
        return ord;
      })
    );
    setRatingModalOrder(null);
    showToast('Thank you! Your feedback helps us improve.');
  };

  return (
    <AppContext.Provider
      value={{
        viewMode,
        setViewMode,
        androidScreen,
        setAndroidScreen,
        selectedRestaurant,
        setSelectedRestaurant,
        customizingItem,
        setCustomizingItem,
        activeOrder,
        setActiveOrder,

        restaurants,
        setRestaurants,
        partnerRestaurantId,
        setPartnerRestaurantId,
        currentPartnerRestaurant,

        toggleRestaurantOpenStatus,
        addMenuItem,
        updateMenuItem,
        deleteMenuItem,
        toggleMenuItemAvailability,
        updateRestaurantDetails,
        acceptPartnerOrder,
        rejectPartnerOrder,
        markOrderReadyForPickup,

        isRiderOnline,
        setIsRiderOnline,
        activeRider,
        riderWallet,
        acceptDeliveryRun,
        markRiderArrivedAtStore,
        markRiderPickedUp,
        markRiderDelivered,

        coupons,
        addCoupon,
        toggleCouponStatus,
        deleteCoupon,
        onboardNewRestaurant,
        updateCommissionRate,

        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        isPureVegOnly,
        setIsPureVegOnly,
        sortBy,
        setSortBy,

        cart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartRestaurant,

        appliedCoupon,
        applyCoupon,
        removeCoupon,
        tipAmount,
        setTipAmount,
        deliveryFee,
        platformFee,
        itemTotal,
        discountTotal,
        taxesTotal,
        grandTotal,

        user,
        setUser,
        selectedAddress,
        setSelectedAddress,
        addNewAddress,

        orderHistory,
        placeOrder,
        advanceOrderStage,
        submitRating,

        toastMessage,
        showToast,
        ratingModalOrder,
        setRatingModalOrder,
        isAuthModalOpen,
        setIsAuthModalOpen,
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

