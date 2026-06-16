/**
 * LUXE STORE — Product & Content Data
 */

const PRODUCTS = [
  {
    id: 1,
    name: 'Wireless Noise-Canceling Headphones',
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    price: 299.99,
    originalPrice: 399.99,
    rating: 4.8,
    reviews: 234,
    badge: 'Best Seller',
    featured: true
  },
  {
    id: 2,
    name: 'Premium Leather Jacket',
    category: 'fashion',
    image: 'https://images.unsplash.com/photo-1551028718-00167b16eac5?w=400&h=400&fit=crop',
    price: 189.99,
    originalPrice: 249.99,
    rating: 4.6,
    reviews: 156,
    badge: 'New',
    featured: true
  },
  {
    id: 3,
    name: 'Minimalist Oak Desk',
    category: 'furniture',
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=400&h=400&fit=crop',
    price: 449.99,
    originalPrice: 599.99,
    rating: 4.9,
    reviews: 89,
    badge: 'Sale',
    featured: true
  },
  {
    id: 4,
    name: 'Organic Skincare Set',
    category: 'beauty',
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=400&fit=crop',
    price: 79.99,
    originalPrice: 99.99,
    rating: 4.7,
    reviews: 312,
    badge: null,
    featured: false
  },
  {
    id: 5,
    name: 'Professional Running Shoes',
    category: 'sports',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    price: 129.99,
    originalPrice: 159.99,
    rating: 4.5,
    reviews: 445,
    badge: 'Hot',
    featured: true
  },
  {
    id: 6,
    name: 'Designer Sunglasses',
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1572635196233-14b5fbd11543?w=400&h=400&fit=crop',
    price: 159.99,
    originalPrice: 199.99,
    rating: 4.4,
    reviews: 178,
    badge: null,
    featured: false
  },
  {
    id: 7,
    name: 'Smart Watch Pro',
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    price: 349.99,
    originalPrice: 429.99,
    rating: 4.8,
    reviews: 567,
    badge: 'Best Seller',
    featured: true
  },
  {
    id: 8,
    name: 'Silk Evening Dress',
    category: 'fashion',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop',
    price: 229.99,
    originalPrice: 299.99,
    rating: 4.9,
    reviews: 92,
    badge: 'New',
    featured: false
  },
  {
    id: 9,
    name: 'Velvet Accent Chair',
    category: 'furniture',
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop',
    price: 329.99,
    originalPrice: 399.99,
    rating: 4.6,
    reviews: 67,
    badge: null,
    featured: false
  },
  {
    id: 10,
    name: 'Luxury Perfume Collection',
    category: 'beauty',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=400&fit=crop',
    price: 119.99,
    originalPrice: 149.99,
    rating: 4.7,
    reviews: 203,
    badge: 'Sale',
    featured: true
  },
  {
    id: 11,
    name: 'Yoga Mat Premium',
    category: 'sports',
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop',
    price: 49.99,
    originalPrice: 69.99,
    rating: 4.3,
    reviews: 289,
    badge: null,
    featured: false
  },
  {
    id: 12,
    name: 'Leather Crossbody Bag',
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d1284d?w=400&h=400&fit=crop',
    price: 199.99,
    originalPrice: 259.99,
    rating: 4.8,
    reviews: 134,
    badge: 'Hot',
    featured: true
  },
  {
    id: 13,
    name: '4K Ultra HD Monitor',
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=400&fit=crop',
    price: 549.99,
    originalPrice: 699.99,
    rating: 4.7,
    reviews: 198,
    badge: null,
    featured: false
  },
  {
    id: 14,
    name: 'Cashmere Sweater',
    category: 'fashion',
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=400&fit=crop',
    price: 149.99,
    originalPrice: 189.99,
    rating: 4.5,
    reviews: 76,
    badge: 'Sale',
    featured: false
  },
  {
    id: 15,
    name: 'Modern Bookshelf',
    category: 'furniture',
    image: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=400&h=400&fit=crop',
    price: 279.99,
    originalPrice: 349.99,
    rating: 4.4,
    reviews: 45,
    badge: null,
    featured: false
  },
  {
    id: 16,
    name: 'Fitness Tracker Band',
    category: 'sports',
    image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=400&fit=crop',
    price: 89.99,
    originalPrice: 119.99,
    rating: 4.2,
    reviews: 356,
    badge: 'New',
    featured: false
  },
  {
    id: 17,
    name: 'Gold Hoop Earrings',
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop',
    price: 69.99,
    originalPrice: 89.99,
    rating: 4.6,
    reviews: 167,
    badge: null,
    featured: false
  },
  {
    id: 18,
    name: 'Anti-Aging Serum',
    category: 'beauty',
    image: 'https://images.unsplash.com/photo-1620916565821-00b393bf9d96?w=400&h=400&fit=crop',
    price: 59.99,
    originalPrice: 79.99,
    rating: 4.8,
    reviews: 421,
    badge: 'Best Seller',
    featured: false
  }
];

const CATEGORIES = [
  { id: 'all', label: 'All Products', icon: '⊞' },
  { id: 'electronics', label: 'Electronics', icon: '⚡' },
  { id: 'fashion', label: 'Fashion', icon: '✦' },
  { id: 'furniture', label: 'Furniture', icon: '⌂' },
  { id: 'beauty', label: 'Beauty', icon: '✿' },
  { id: 'sports', label: 'Sports', icon: '◎' },
  { id: 'accessories', label: 'Accessories', icon: '◈' }
];

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop',
    rating: 5,
    text: 'Absolutely love the quality and attention to detail. Every product feels premium and the shopping experience is seamless.',
    role: 'Verified Buyer'
  },
  {
    id: 2,
    name: 'James Chen',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop',
    rating: 5,
    text: 'Fast shipping, beautiful packaging, and products that exceed expectations. Luxe Store has become my go-to for luxury items.',
    role: 'Premium Member'
  },
  {
    id: 3,
    name: 'Emma Rodriguez',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop',
    rating: 4,
    text: 'The curated collection is impressive. I found unique pieces I couldn\'t find anywhere else. Customer service is top-notch.',
    role: 'Verified Buyer'
  },
  {
    id: 4,
    name: 'Michael Thompson',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop',
    rating: 5,
    text: 'From browsing to checkout, everything feels polished and professional. The dark mode is a nice touch too!',
    role: 'Verified Buyer'
  },
  {
    id: 5,
    name: 'Lisa Park',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop',
    rating: 5,
    text: 'The flash sales are incredible! I\'ve saved so much on designer items. Highly recommend signing up for the newsletter.',
    role: 'Premium Member'
  }
];

const SEARCH_SUGGESTIONS = [
  'Headphones', 'Leather Jacket', 'Smart Watch', 'Skincare',
  'Running Shoes', 'Sunglasses', 'Desk', 'Perfume', 'Yoga Mat', 'Handbag'
];
