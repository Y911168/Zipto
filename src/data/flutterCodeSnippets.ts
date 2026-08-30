export interface CodeSnippet {
  id: string;
  title: string;
  category: 'Step 1: Architecture & Home' | 'Step 2.1: Restaurant & Food Details' | 'Step 2.2: Cart & Checkout' | 'Step 2.3: Order Tracking' | 'Step 3: Companion Website' | 'Models & State';
  filename: string;
  language: 'dart' | 'typescript' | 'html';
  description: string;
  code: string;
}

export const FLUTTER_CODE_SNIPPETS: CodeSnippet[] = [
  {
    id: 'folder-structure',
    title: 'Project Architecture & Folder Structure',
    category: 'Step 1: Architecture & Home',
    filename: 'lib/folder_structure.md',
    language: 'dart',
    description: 'Clean scalable Flutter clean architecture structure for Zipto Android App',
    code: `zipto_app/
├── android/
├── ios/
├── lib/
│   ├── main.dart                      # App entry point & Theme setup
│   ├── config/
│   │   ├── routes.dart                # App routing configuration
│   │   ├── theme.dart                 # Colors, typography, shapes
│   │   └── constants.dart             # API base URL & assets
│   ├── models/
│   │   ├── restaurant_model.dart      # Restaurant schema
│   │   ├── menu_item_model.dart       # Food item & customization schema
│   │   ├── cart_item_model.dart       # Cart state schema
│   │   ├── order_model.dart           # Order timeline schema
│   │   └── address_model.dart         # Delivery addresses
│   ├── providers/
│   │   ├── auth_provider.dart         # User auth & profile state
│   │   ├── cart_provider.dart         # Cart total, items & discount
│   │   ├── location_provider.dart     # Selected delivery address
│   │   └── order_provider.dart        # Real-time order progress stream
│   ├── screens/
│   │   ├── auth/
│   │   │   ├── login_screen.dart
│   │   │   └── otp_verify_screen.dart
│   │   ├── home/
│   │   │   ├── home_screen.dart       # Main Dashboard with Search & Categories
│   │   │   └── widgets/
│   │   │       ├── category_card.dart
│   │   │       ├── restaurant_card.dart
│   │   │       └── promo_banner_slider.dart
│   │   ├── restaurant/
│   │   │   ├── restaurant_detail_screen.dart
│   │   │   └── widgets/
│   │   │       ├── food_item_tile.dart
│   │   │       └── customization_sheet.dart
│   │   ├── cart/
│   │   │   ├── cart_screen.dart
│   │   │   └── checkout_screen.dart
│   │   ├── tracking/
│   │   │   ├── order_tracking_screen.dart
│   │   │   └── widgets/
│   │   │       ├── timeline_step.dart
│   │   │       └── rider_info_card.dart
│   │   └── profile/
│   │       └── profile_screen.dart
│   └── widgets/
│       ├── custom_button.dart
│       ├── search_bar_field.dart
│       └── veg_nonveg_badge.dart
└── pubspec.yaml                       # Dependencies (provider, google_fonts, cached_network_image, flutter_rating_bar, lottie)`,
  },
  {
    id: 'home-screen',
    title: '1. Home Screen (Flutter Dart Code)',
    category: 'Step 1: Architecture & Home',
    filename: 'lib/screens/home/home_screen.dart',
    language: 'dart',
    description: 'Complete Home Screen with location header, search bar, categories, offer carousels, and restaurant listing cards.',
    code: `import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

class ZiptoHomeScreen extends StatefulWidget {
  const ZiptoHomeScreen({Key? key}) : super(key: key);

  @override
  State<ZiptoHomeScreen> createState() => _ZiptoHomeScreenState();
}

class _ZiptoHomeScreenState extends State<ZiptoHomeScreen> {
  String selectedCategory = 'All';
  bool isPureVegOnly = false;
  final TextEditingController _searchController = TextEditingController();

  final List<Map<String, dynamic>> categories = [
    {'name': 'All', 'icon': Icons.restaurant_menu},
    {'name': 'Biryani', 'icon': Icons.rice_bowl},
    {'name': 'Pizza', 'icon': Icons.local_pizza},
    {'name': 'Burgers', 'icon': Icons.lunch_dining},
    {'name': 'Thali', 'icon': Icons.dinner_dining},
    {'name': 'Desserts', 'icon': Icons.cake},
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF9FAFB),
      appBar: PreferredSize(
        preferredSize: const Size.fromHeight(70),
        child: AppBar(
          backgroundColor: Colors.white,
          elevation: 0.5,
          titleSpacing: 16,
          title: Row(
            children: [
              Container(
                padding: const EdgeInsets.all(8),
                decoration: BoxDecoration(
                  color: const Color(0xFFFF6B00).withOpacity(0.12),
                  borderRadius: BorderRadius.circular(10),
                ),
                child: const Icon(Icons.location_on, color: Color(0xFFFF6B00), size: 22),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: const [
                    Row(
                      children: [
                        Text(
                          'Indiranagar, Bengaluru',
                          style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: Colors.black87),
                        ),
                        Icon(Icons.keyboard_arrow_down, size: 20, color: Colors.black54),
                      ],
                    ),
                    Text(
                      'Flat 402, Block B, Royal Palms Residency',
                      style: TextStyle(fontSize: 12, color: Colors.black54),
                      overflow: TextOverflow.ellipsis,
                    ),
                  ],
                ),
              ),
            ],
          ),
          actions: [
            IconButton(
              icon: const Icon(Icons.notifications_none_outlined, color: Colors.black87),
              onPressed: () {},
            ),
          ],
        ),
      ),
      body: SingleChildScrollView(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Search Bar
            Padding(
              padding: const EdgeInsets.all(16.0),
              child: Container(
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(14),
                  boxShadow: [
                    BoxShadow(color: Colors.black.withOpacity(0.04), blurRadius: 10, offset: const Offset(0, 2))
                  ],
                ),
                child: TextField(
                  controller: _searchController,
                  decoration: InputDecoration(
                    hintText: 'Search "Biryani", "Pizza", "Burgers"...',
                    hintStyle: TextStyle(color: Colors.grey.shade400, fontSize: 14),
                    prefixIcon: const Icon(Icons.search, color: Color(0xFFFF6B00)),
                    suffixIcon: const Icon(Icons.tune, color: Colors.grey),
                    border: InputBorder.none,
                    contentPadding: const EdgeInsets.symmetric(vertical: 14),
                  ),
                ),
              ),
            ),

            // Promo Banner Carousel
            SizedBox(
              height: 140,
              child: ListView(
                scrollDirection: Axis.horizontal,
                padding: const EdgeInsets.symmetric(horizontal: 16),
                children: [
                  _buildPromoCard('50% OFF up to ₹100', 'Use code ZIPTO50 on local spots', const Color(0xFFFF6B00)),
                  _buildPromoCard('⚡ Under 20 Mins Delivery', 'Hot & fresh right from the pan', const Color(0xFF10B981)),
                ],
              ),
            ),

            const SizedBox(height: 20),

            // Categories Section
            const Padding(
              padding: EdgeInsets.symmetric(horizontal: 16),
              child: Text(
                'What are you craving today?',
                style: TextStyle(fontSize: 18, fontWeight: FontWeight.w800, color: Colors.black87),
              ),
            ),
            const SizedBox(height: 12),
            SizedBox(
              height: 95,
              child: ListView.builder(
                scrollDirection: Axis.horizontal,
                padding: const EdgeInsets.symmetric(horizontal: 12),
                itemCount: categories.length,
                itemBuilder: (context, index) {
                  final cat = categories[index];
                  final isSelected = selectedCategory == cat['name'];
                  return GestureDetector(
                    onTap: () => setState(() => selectedCategory = cat['name'] as String),
                    child: Container(
                      margin: const EdgeInsets.symmetric(horizontal: 6),
                      child: Column(
                        children: [
                          Container(
                            width: 60,
                            height: 60,
                            decoration: BoxDecoration(
                              color: isSelected ? const Color(0xFFFF6B00) : Colors.white,
                              borderRadius: BorderRadius.circular(16),
                              boxShadow: [
                                BoxShadow(color: Colors.black.withOpacity(0.05), blurRadius: 6, offset: const Offset(0, 2))
                              ],
                            ),
                            child: Icon(
                              cat['icon'] as IconData,
                              color: isSelected ? Colors.white : const Color(0xFFFF6B00),
                              size: 28,
                            ),
                          ),
                          const SizedBox(height: 6),
                          Text(
                            cat['name'] as String,
                            style: TextStyle(
                              fontSize: 12,
                              fontWeight: isSelected ? FontWeight.bold : FontWeight.w500,
                              color: isSelected ? const Color(0xFFFF6B00) : Colors.black87,
                            ),
                          ),
                        ],
                      ),
                    ),
                  );
                },
              ),
            ),

            const SizedBox(height: 20),

            // Restaurant Listings Header & Veg Filter
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  const Text(
                    'Featured Local Restaurants',
                    style: TextStyle(fontSize: 18, fontWeight: FontWeight.w800, color: Colors.black87),
                  ),
                  FilterChip(
                    label: const Text('Pure Veg', style: TextStyle(fontSize: 12)),
                    selected: isPureVegOnly,
                    selectedColor: Colors.green.shade100,
                    checkmarkColor: Colors.green,
                    onSelected: (val) => setState(() => isPureVegOnly = val),
                  ),
                ],
              ),
            ),

            const SizedBox(height: 12),

            // Restaurant Cards List
            ListView.builder(
              shrinkWrap: true,
              physics: const NeverScrollableScrollPhysics(),
              padding: const EdgeInsets.symmetric(horizontal: 16),
              itemCount: 4,
              itemBuilder: (context, index) {
                return _buildRestaurantCard(
                  name: 'Royal Dum Biryani & Kebabs',
                  cuisine: 'Hyderabadi Biryani • Mughlai • Kebabs',
                  rating: 4.6,
                  deliveryTime: '20-25 mins',
                  distance: '1.8 km',
                  offer: '50% OFF up to ₹100',
                  costForTwo: '₹450 for two',
                );
              },
            ),
            const SizedBox(height: 80),
          ],
        ),
      ),
    );
  }

  Widget _buildPromoCard(String title, String subtitle, Color color) {
    return Container(
      width: 280,
      margin: const EdgeInsets.only(right: 12),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: color,
        borderRadius: BorderRadius.circular(16),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Text(title, style: const TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.bold)),
          const SizedBox(height: 4),
          Text(subtitle, style: TextStyle(color: Colors.white.withOpacity(0.9), fontSize: 12)),
        ],
      ),
    );
  }

  Widget _buildRestaurantCard({
    required String name,
    required String cuisine,
    required double rating,
    required String deliveryTime,
    required String distance,
    required String offer,
    required String costForTwo,
  }) {
    return Container(
      margin: const EdgeInsets.only(bottom: 18),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(16),
        boxShadow: [
          BoxShadow(color: Colors.black.withOpacity(0.04), blurRadius: 10, offset: const Offset(0, 2))
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Stack(
            children: [
              ClipRRect(
                borderRadius: const BorderRadius.vertical(top: Radius.circular(16)),
                child: Container(
                  height: 160,
                  width: double.infinity,
                  color: Colors.grey.shade300,
                  child: const Center(child: Icon(Icons.restaurant, size: 48, color: Colors.white70)),
                ),
              ),
              Positioned(
                bottom: 12,
                left: 12,
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                  decoration: BoxDecoration(
                    color: const Color(0xFFFF6B00),
                    borderRadius: BorderRadius.circular(6),
                  ),
                  child: Text(
                    offer,
                    style: const TextStyle(color: Colors.white, fontSize: 12, fontWeight: FontWeight.bold),
                  ),
                ),
              ),
            ],
          ),
          Padding(
            padding: const EdgeInsets.all(14),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Expanded(
                      child: Text(
                        name,
                        style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
                        overflow: TextOverflow.ellipsis,
                      ),
                    ),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                      decoration: BoxDecoration(
                        color: Colors.green.shade700,
                        borderRadius: BorderRadius.circular(6),
                      ),
                      child: Row(
                        children: [
                          Text('\$rating', style: const TextStyle(color: Colors.white, fontSize: 12, fontWeight: FontWeight.bold)),
                          const SizedBox(width: 2),
                          const Icon(Icons.star, color: Colors.white, size: 12),
                        ],
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 4),
                Text(cuisine, style: TextStyle(color: Colors.grey.shade600, fontSize: 13)),
                const Divider(height: 20),
                Row(
                  children: [
                    Icon(Icons.timer_outlined, size: 16, color: Colors.grey.shade600),
                    const SizedBox(width: 4),
                    Text(deliveryTime, style: TextStyle(color: Colors.grey.shade700, fontSize: 12, fontWeight: FontWeight.w500)),
                    const SizedBox(width: 12),
                    Icon(Icons.location_on_outlined, size: 16, color: Colors.grey.shade600),
                    const SizedBox(width: 4),
                    Text(distance, style: TextStyle(color: Colors.grey.shade700, fontSize: 12, fontWeight: FontWeight.w500)),
                    const Spacer(),
                    Text(costForTwo, style: TextStyle(color: Colors.grey.shade700, fontSize: 12, fontWeight: FontWeight.w500)),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}`,
  },
  {
    id: 'restaurant-detail-screen',
    title: '2.1 Restaurant Menu & Customization Details (Flutter)',
    category: 'Step 2.1: Restaurant & Food Details',
    filename: 'lib/screens/restaurant/restaurant_detail_screen.dart',
    language: 'dart',
    description: 'Menu item list with veg/non-veg tags, customizable options bottom sheet modal, and persistent bottom cart summary.',
    code: `import 'package:flutter/material.dart';

class RestaurantDetailScreen extends StatelessWidget {
  const RestaurantDetailScreen({Key? key}) : super(key: key);

  void _showCustomizationSheet(BuildContext context, String title, int price) {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (context) {
        return Container(
          decoration: const BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
          ),
          padding: const EdgeInsets.all(20),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Expanded(
                    child: Text(
                      title,
                      style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
                    ),
                  ),
                  IconButton(
                    icon: const Icon(Icons.close),
                    onPressed: () => Navigator.pop(context),
                  ),
                ],
              ),
              const Text('Customize your portion & add-ons', style: TextStyle(color: Colors.grey, fontSize: 13)),
              const Divider(height: 24),
              const Text('Portion Size', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 15)),
              RadioListTile(
                value: 1,
                groupValue: 1,
                onChanged: (v) {},
                title: const Text('Regular (Serves 1)'),
                secondary: const Text('Free'),
                activeColor: const Color(0xFFFF6B00),
              ),
              RadioListTile(
                value: 2,
                groupValue: 1,
                onChanged: (v) {},
                title: const Text('Jumbo Pack (Serves 2 + Extra Egg)'),
                secondary: const Text('+ ₹140'),
                activeColor: const Color(0xFFFF6B00),
              ),
              const SizedBox(height: 12),
              const Text('Add-ons', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 15)),
              CheckboxListTile(
                value: true,
                onChanged: (v) {},
                title: const Text('Mint Raita (150ml)'),
                secondary: const Text('+ ₹30'),
                activeColor: const Color(0xFFFF6B00),
              ),
              const SizedBox(height: 16),
              ElevatedButton(
                style: ElevatedButton.styleFrom(
                  backgroundColor: const Color(0xFFFF6B00),
                  minimumSize: const Size(double.infinity, 50),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                ),
                onPressed: () {
                  Navigator.pop(context);
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(content: Text('Added to Cart!')),
                  );
                },
                child: Text('Add to Cart • ₹\${price + 30}', style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
              ),
            ],
          ),
        );
      },
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: CustomScrollView(
        slivers: [
          SliverAppBar(
            expandedHeight: 200,
            pinned: true,
            flexibleSpace: const FlexibleSpaceBar(
              title: Text('Royal Dum Biryani', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
              background: ColoredBox(color: Color(0xFF1E293B)),
            ),
          ),
          SliverToBoxAdapter(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text('Recommended Bestsellers', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
                  const SizedBox(height: 12),
                  _buildMenuItemTile(
                    context,
                    'Hyderabadi Chicken Dum Biryani',
                    'Slow cooked basmati rice with marinated chicken & secret spices.',
                    289,
                    'non-veg',
                  ),
                  _buildMenuItemTile(
                    context,
                    'Royal Paneer Tikka Biryani',
                    'Smoky tandoor-roasted cottage cheese with saffron rice.',
                    249,
                    'veg',
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
      bottomNavigationBar: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: Colors.white,
          boxShadow: [BoxShadow(color: Colors.black12, blurRadius: 8)],
        ),
        child: ElevatedButton(
          style: ElevatedButton.styleFrom(
            backgroundColor: const Color(0xFFFF6B00),
            padding: const EdgeInsets.symmetric(vertical: 14),
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
          ),
          onPressed: () {},
          child: const Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text('  2 Items | ₹538', style: TextStyle(fontWeight: FontWeight.bold)),
              Text('View Cart →  ', style: TextStyle(fontWeight: FontWeight.bold)),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildMenuItemTile(BuildContext context, String name, String desc, int price, String type) {
    return Container(
      margin: const EdgeInsets.only(bottom: 16),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: Colors.grey.shade200),
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Icon(
                  Icons.circle,
                  size: 14,
                  color: type == 'veg' ? Colors.green : Colors.red,
                ),
                const SizedBox(height: 4),
                Text(name, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 15)),
                const SizedBox(height: 4),
                Text('₹\$price', style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 14)),
                const SizedBox(height: 6),
                Text(desc, style: TextStyle(color: Colors.grey.shade600, fontSize: 12), maxLines: 2),
              ],
            ),
          ),
          const SizedBox(width: 12),
          ElevatedButton(
            style: ElevatedButton.styleFrom(
              backgroundColor: Colors.orange.shade50,
              foregroundColor: const Color(0xFFFF6B00),
              elevation: 0,
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
            ),
            onPressed: () => _showCustomizationSheet(context, name, price),
            child: const Text('ADD +', style: TextStyle(fontWeight: FontWeight.bold)),
          ),
        ],
      ),
    );
  }
}`,
  },
  {
    id: 'cart-checkout-screen',
    title: '2.2 Cart & Checkout Workflow (Flutter)',
    category: 'Step 2.2: Cart & Checkout',
    filename: 'lib/screens/cart/checkout_screen.dart',
    language: 'dart',
    description: 'Cart summary, address selection, delivery tip, coupon promo code, payment mode selector & order place trigger.',
    code: `import 'package:flutter/material.dart';

class ZiptoCheckoutScreen extends StatefulWidget {
  const ZiptoCheckoutScreen({Key? key}) : super(key: key);

  @override
  State<ZiptoCheckoutScreen> createState() => _ZiptoCheckoutScreenState();
}

class _ZiptoCheckoutScreenState extends State<ZiptoCheckoutScreen> {
  String selectedPayment = 'UPI';
  int tipAmount = 20;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF9FAFB),
      appBar: AppBar(
        title: const Text('Checkout & Payment', style: TextStyle(fontWeight: FontWeight.bold, color: Colors.black)),
        backgroundColor: Colors.white,
        elevation: 0.5,
        iconTheme: const IconThemeData(color: Colors.black),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Delivery Address Box
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(14),
                boxShadow: [BoxShadow(color: Colors.black.withOpacity(0.04), blurRadius: 8)],
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      const Row(
                        children: [
                          Icon(Icons.home, color: Color(0xFFFF6B00)),
                          SizedBox(width: 8),
                          Text('Delivering to Home', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
                        ],
                      ),
                      TextButton(onPressed: () {}, child: const Text('CHANGE')),
                    ],
                  ),
                  const Text('Flat 402, Block B, Royal Palms Residency, 12th Main, Indiranagar, Bengaluru - 560038',
                      style: TextStyle(color: Colors.black87, fontSize: 13)),
                ],
              ),
            ),
            const SizedBox(height: 16),

            // Payment Selection
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(14),
                boxShadow: [BoxShadow(color: Colors.black.withOpacity(0.04), blurRadius: 8)],
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text('Select Payment Method', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
                  const SizedBox(height: 12),
                  RadioListTile(
                    value: 'UPI',
                    groupValue: selectedPayment,
                    onChanged: (val) => setState(() => selectedPayment = val.toString()),
                    title: const Text('UPI (Google Pay / PhonePe / Paytm)'),
                    secondary: const Icon(Icons.account_balance_wallet, color: Colors.purple),
                    activeColor: const Color(0xFFFF6B00),
                  ),
                  RadioListTile(
                    value: 'COD',
                    groupValue: selectedPayment,
                    onChanged: (val) => setState(() => selectedPayment = val.toString()),
                    title: const Text('Cash on Delivery (COD)'),
                    secondary: const Icon(Icons.money, color: Colors.green),
                    activeColor: const Color(0xFFFF6B00),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 16),

            // Bill Summary
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(14),
              ),
              child: Column(
                children: [
                  _billRow('Item Total', '₹538'),
                  _billRow('Delivery Fee', '₹35'),
                  _billRow('Platform Fee', '₹5'),
                  _billRow('Coupon Discount (ZIPTO50)', '- ₹100', isDiscount: true),
                  const Divider(height: 24),
                  _billRow('Total Payable', '₹478', isTotal: true),
                ],
              ),
            ),
            const SizedBox(height: 24),

            ElevatedButton(
              style: ElevatedButton.styleFrom(
                backgroundColor: const Color(0xFFFF6B00),
                minimumSize: const Size(double.infinity, 54),
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
              ),
              onPressed: () {
                // Navigate to Order Status & Tracking Screen
              },
              child: const Text('Place Order • ₹478', style: TextStyle(fontSize: 17, fontWeight: FontWeight.bold)),
            ),
          ],
        ),
      ),
    );
  }

  Widget _billRow(String title, String val, {bool isDiscount = false, bool isTotal = false}) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 4),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(title, style: TextStyle(fontSize: isTotal ? 16 : 14, fontWeight: isTotal ? FontWeight.bold : FontWeight.normal)),
          Text(val,
              style: TextStyle(
                fontSize: isTotal ? 16 : 14,
                fontWeight: isTotal ? FontWeight.bold : FontWeight.w600,
                color: isDiscount ? Colors.green : Colors.black87,
              )),
        ],
      ),
    );
  }
}`,
  },
  {
    id: 'order-tracking-screen',
    title: '2.3 Order Status & Tracking Screen (Flutter)',
    category: 'Step 2.3: Order Tracking',
    filename: 'lib/screens/tracking/order_tracking_screen.dart',
    language: 'dart',
    description: 'Step-by-step progress timeline (Order Placed -> Preparing -> Out for Delivery -> Delivered) with Delivery Partner info card.',
    code: `import 'package:flutter/material.dart';

class OrderTrackingScreen extends StatelessWidget {
  final int currentStep; // 0: Placed, 1: Preparing, 2: Out for delivery, 3: Delivered

  const OrderTrackingScreen({Key? key, this.currentStep = 2}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF9FAFB),
      appBar: AppBar(
        title: const Text('Track Order #ZIP-9042', style: TextStyle(fontWeight: FontWeight.bold, color: Colors.black)),
        backgroundColor: Colors.white,
        elevation: 0.5,
        iconTheme: const IconThemeData(color: Colors.black),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16),
        child: Column(
          children: [
            // ETA Countdown Card
            Container(
              padding: const EdgeInsets.all(18),
              decoration: BoxDecoration(
                gradient: const LinearGradient(colors: [Color(0xFFFF6B00), Color(0xFFFF8E3C)]),
                borderRadius: BorderRadius.circular(16),
              ),
              child: const Row(
                children: [
                  Icon(Icons.moped, color: Colors.white, size: 40),
                  SizedBox(width: 14),
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text('Estimated Delivery Time', style: TextStyle(color: Colors.white70, fontSize: 12)),
                      Text('Arriving in 16 Mins', style: TextStyle(color: Colors.white, fontSize: 20, fontWeight: FontWeight.bold)),
                    ],
                  ),
                ],
              ),
            ),
            const SizedBox(height: 20),

            // Step Progress Timeline
            Container(
              padding: const EdgeInsets.all(18),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(16),
                boxShadow: [BoxShadow(color: Colors.black.withOpacity(0.04), blurRadius: 10)],
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text('Live Order Status', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
                  const SizedBox(height: 16),
                  _buildTimelineStep(0, 'Order Placed', 'Your order was received and confirmed by restaurant', isDone: currentStep >= 0, isCurrent: currentStep == 0),
                  _buildTimelineStep(1, 'Preparing Food', 'Chef is cooking your hot and fresh meal', isDone: currentStep >= 1, isCurrent: currentStep == 1),
                  _buildTimelineStep(2, 'Out for Delivery', 'Vikram is on his way on his electric scooter', isDone: currentStep >= 2, isCurrent: currentStep == 2),
                  _buildTimelineStep(3, 'Order Delivered', 'Enjoy your meal! Please rate your experience', isDone: currentStep >= 3, isCurrent: currentStep == 3, isLast: true),
                ],
              ),
            ),
            const SizedBox(height: 20),

            // Delivery Partner Profile Card
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(16),
                boxShadow: [BoxShadow(color: Colors.black.withOpacity(0.04), blurRadius: 10)],
              ),
              child: Row(
                children: [
                  const CircleAvatar(
                    radius: 28,
                    backgroundColor: Color(0xFFFF6B00),
                    child: Icon(Icons.person, color: Colors.white, size: 30),
                  ),
                  const SizedBox(width: 14),
                  const Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text('Vikram Singh', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
                        Text('★ 4.9 (3,420 Deliveries)', style: TextStyle(color: Colors.grey, fontSize: 12)),
                        Text('Vehicle: KA 03 EQ 4819', style: TextStyle(color: Colors.black87, fontSize: 12)),
                      ],
                    ),
                  ),
                  IconButton(
                    icon: const Icon(Icons.call, color: Color(0xFFFF6B00)),
                    onPressed: () {},
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildTimelineStep(int stepIndex, String title, String subtitle, {required bool isDone, required bool isCurrent, bool isLast = false}) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Column(
          children: [
            Container(
              width: 24,
              height: 24,
              decoration: BoxDecoration(
                color: isDone ? const Color(0xFFFF6B00) : Colors.grey.shade300,
                shape: BoxShape.circle,
              ),
              child: Center(
                child: isDone
                    ? const Icon(Icons.check, size: 14, color: Colors.white)
                    : Container(width: 8, height: 8, decoration: const BoxDecoration(color: Colors.white, shape: BoxShape.circle)),
              ),
            ),
            if (!isLast)
              Container(
                width: 2,
                height: 40,
                color: isDone ? const Color(0xFFFF6B00) : Colors.grey.shade300,
              ),
          ],
        ),
        const SizedBox(width: 14),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                title,
                style: TextStyle(
                  fontWeight: FontWeight.bold,
                  fontSize: 14,
                  color: isCurrent ? const Color(0xFFFF6B00) : Colors.black87,
                ),
              ),
              const SizedBox(height: 2),
              Text(subtitle, style: TextStyle(color: Colors.grey.shade600, fontSize: 12)),
              const SizedBox(height: 18),
            ],
          ),
        ),
      ],
    );
  }
}`,
  },
  {
    id: 'companion-website',
    title: '3. Companion Professional Website (HTML / Landing UI)',
    category: 'Step 3: Companion Website',
    filename: 'web/index.html',
    language: 'html',
    description: 'Modern landing page with hero search, restaurant grid, local delivery highlights, app download APK QR and customer login.',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ZIPTO - Local Food Delivery in 15-25 Mins</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet">
</head>
<body class="font-['Plus_Jakarta_Sans'] bg-stone-50 text-stone-900">
  <!-- Navbar -->
  <nav class="bg-white border-b border-stone-200 sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center font-bold text-white text-xl shadow-lg shadow-amber-500/20">Z</div>
        <span class="text-2xl font-black tracking-tight text-stone-900">ZIPTO<span class="text-amber-500">.</span></span>
      </div>
      <div class="hidden md:flex items-center gap-8 text-sm font-semibold text-stone-600">
        <a href="#restaurants" class="hover:text-amber-600 transition">Restaurants</a>
        <a href="#how-it-works" class="hover:text-amber-600 transition">How it Works</a>
        <a href="#download" class="hover:text-amber-600 transition">Download App</a>
        <a href="#partner" class="hover:text-amber-600 transition">Partner With Us</a>
      </div>
      <div class="flex items-center gap-4">
        <button class="px-5 py-2.5 text-sm font-bold bg-amber-500 hover:bg-amber-600 text-white rounded-xl shadow-md transition">Get the App</button>
      </div>
    </div>
  </nav>

  <!-- Hero Section -->
  <section class="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-12 items-center">
    <div>
      <div class="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-50 text-amber-700 text-xs font-bold rounded-full mb-6 border border-amber-200">
        ⚡ Super-Fast Local Delivery in 15-25 Mins
      </div>
      <h1 class="text-4xl sm:text-6xl font-extrabold text-stone-900 leading-tight">
        Hot & Fresh Food from your <span class="text-amber-500">Favorite Local Spots.</span>
      </h1>
      <p class="mt-5 text-lg text-stone-600 max-w-xl">
        Order handpicked biryanis, authentic wood-fired pizzas, gourmet smash burgers, and sweet treats right to your door with live GPS tracking.
      </p>
      <div class="mt-8 flex flex-col sm:flex-row gap-3">
        <input type="text" placeholder="Enter your delivery location..." class="px-5 py-4 bg-white border border-stone-300 rounded-xl shadow-sm focus:outline-none focus:border-amber-500 flex-1 text-sm">
        <button class="px-8 py-4 bg-stone-900 hover:bg-black text-white font-bold rounded-xl shadow-lg transition">Find Food</button>
      </div>
    </div>
    <div class="relative">
      <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800" alt="Delicious Food" class="rounded-3xl shadow-2xl border-4 border-white object-cover h-[420px] w-full">
    </div>
  </section>
</body>
</html>`,
  },
];
