export const CATEGORIES = [
  { id: 'all',         label: 'All',          icon: '✦' },
  { id: 'electronics', label: 'Electronics',  icon: '💻' },
  { id: 'fashion',     label: 'Fashion',      icon: '👗' },
  { id: 'home',        label: 'Home',         icon: '🏠' },
  { id: 'sports',      label: 'Sports',       icon: '⚽' },
  { id: 'vehicles',    label: 'Vehicles',     icon: '🚗' },
  { id: 'books',       label: 'Books',        icon: '📚' },
  { id: 'gaming',      label: 'Gaming',       icon: '🎮' },
  { id: 'music',       label: 'Music',        icon: '🎸' },
  { id: 'art',         label: 'Art',          icon: '🎨' },
  { id: 'babies',      label: 'Baby & Kids',  icon: '🧸' },
  { id: 'tools',       label: 'Tools',        icon: '🔧' },
];

export const CONDITIONS = [
  { id: 'new',       label: 'Brand New',  color: '#34d399' },
  { id: 'excellent', label: 'Excellent',  color: '#60a5fa' },
  { id: 'good',      label: 'Good',       color: '#716BC9' },
  { id: 'fair',      label: 'Fair',       color: '#fbbf24' },
  { id: 'for-parts', label: 'For Parts',  color: '#E01A4F' },
];

export const MOCK_USERS = [
  { id: 'u1', name: 'Alejandra Moreno', handle: '@ale.moreno', avatar: 'https://i.pravatar.cc/150?img=47', verified: true,  rating: 4.9, sales: 127, location: 'Panama City' },
  { id: 'u2', name: 'Ricardo Vargas',   handle: '@ricard.v',   avatar: 'https://i.pravatar.cc/150?img=33', verified: false, rating: 4.6, sales: 43,  location: 'Colón' },
  { id: 'u3', name: 'Michelle Muñoz',   handle: '@mich_nb',    avatar: 'https://i.pravatar.cc/150?img=29', verified: true,  rating: 4.8, sales: 89,  location: 'David, Chiriquí' },
  { id: 'u4', name: 'Mario Salas',      handle: '@mario.s',    avatar: 'https://i.pravatar.cc/150?img=12', verified: false, rating: 4.3, sales: 21,  location: 'La Chorrera' },
  { id: 'u5', name: 'Lhia Palacios',       handle: '@lhia.pal',  avatar: 'https://i.pravatar.cc/150?img=23', verified: true,  rating: 4.7, sales: 55,  location: 'Arraiján' },
  { id: 'u6', name: 'Carlos Tejada',    handle: '@carl.tej',   avatar: 'https://i.pravatar.cc/150?img=8',  verified: false, rating: 4.1, sales: 12,  location: 'Chitré' },
];

export const MOCK_PRODUCTS = [
  // ── PREMIUM ─────────────────────────────────────────────────────
  {
    id: 'p1', title: 'MacBook Pro 14" M3 Pro',
    description: 'MacBook Pro in excellent condition. Original charger, 8 months of use. Battery at 97%. Perfect for creative work.',
    price: 1350, currency: 'USD', category: 'electronics', condition: 'excellent',
    location: 'Marbella, Panama City', lat: 8.9936, lng: -79.5197,
    images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80','https://images.unsplash.com/photo-1611186871525-9b3a571e1df7?w=800&q=80'],
    seller: 'u1', tags: ['apple','laptop'], views: 234, favorites: 18, createdAt: '2025-04-20', available: true,
  },
  {
    id: 'p2', title: 'Sony A7 IV Camera Body',
    description: 'Mirrorless body, 5,000 shutter count. Extra battery and strap included.',
    price: 2200, currency: 'USD', category: 'electronics', condition: 'excellent',
    location: 'El Cangrejo, Panama City', lat: 8.9824, lng: -79.5228,
    images: ['https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80'],
    seller: 'u3', tags: ['sony','camera'], views: 189, favorites: 31, createdAt: '2025-04-22', available: true,
  },
  {
    id: 'p3', title: 'Herman Miller Aeron Chair',
    description: 'Size B ergonomic chair. Adjustable lumbar. Perfect WFH setup.',
    price: 680, currency: 'USD', category: 'home', condition: 'good',
    location: 'Costa del Este, Panama City', lat: 9.0076, lng: -79.4746,
    images: ['https://images.unsplash.com/photo-1592078615290-033ee584e267?w=800&q=80'],
    seller: 'u2', tags: ['chair','office'], views: 112, favorites: 9, createdAt: '2025-04-18', available: true,
  },
  {
    id: 'p4', title: 'iPhone 15 Pro Max 256GB',
    description: 'Natural Titanium, full box. Battery at 94%. Zero damage.',
    price: 1050, currency: 'USD', category: 'electronics', condition: 'good',
    location: 'Punta Pacífica, Panama City', lat: 8.9908, lng: -79.5079,
    images: ['https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&q=80'],
    seller: 'u1', tags: ['apple','iphone'], views: 445, favorites: 52, createdAt: '2025-04-25', available: true,
  },
  {
    id: 'p5', title: 'Trek Marlin 7 Mountain Bike',
    description: 'Size M, hydraulic brakes, front suspension. Perfect mechanical condition.',
    price: 450, currency: 'USD', category: 'sports', condition: 'good',
    location: 'Betania, Panama City', lat: 8.9712, lng: -79.5334,
    images: ['https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800&q=80'],
    seller: 'u4', tags: ['bike','mtb'], views: 78, favorites: 7, createdAt: '2025-04-19', available: true,
  },
  {
    id: 'p6', title: 'Design Books Collection × 12',
    description: 'Pentagram, Taschen, and more. All in excellent condition.',
    price: 95, currency: 'USD', category: 'books', condition: 'excellent',
    location: 'San Francisco, Panama City', lat: 8.9977, lng: -79.5196,
    images: ['https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80'],
    seller: 'u3', tags: ['design','books'], views: 43, favorites: 12, createdAt: '2025-04-21', available: true,
  },
  {
    id: 'p7', title: 'LG UltraWide 34" Monitor',
    description: 'WQHD curved, USB-C 60W. Spectacular colors, no dead pixels.',
    price: 420, currency: 'USD', category: 'electronics', condition: 'good',
    location: 'Obarrio, Panama City', lat: 8.9861, lng: -79.5248,
    images: ['https://images.unsplash.com/photo-1527443224154-c4a573d5f5e0?w=800&q=80'],
    seller: 'u2', tags: ['monitor','lg'], views: 167, favorites: 24, createdAt: '2025-04-23', available: true,
  },
  {
    id: 'p8', title: 'Fender Player Stratocaster',
    description: 'Polar White, Alnico V pickups. Includes semi-rigid case.',
    price: 580, currency: 'USD', category: 'music', condition: 'excellent',
    location: 'Río Abajo, Panama City', lat: 9.0013, lng: -79.5022,
    images: ['https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=800&q=80'],
    seller: 'u1', tags: ['fender','guitar'], views: 201, favorites: 33, createdAt: '2025-04-24', available: true,
  },
  {
    id: 'p9', title: 'PlayStation 5 Disc Edition',
    description: '2 controllers, all cables, 3 games. Barely used.',
    price: 480, currency: 'USD', category: 'gaming', condition: 'excellent',
    location: 'Albrook, Panama City', lat: 8.9934, lng: -79.5560,
    images: ['https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800&q=80'],
    seller: 'u3', tags: ['ps5','gaming'], views: 312, favorites: 44, createdAt: '2025-04-26', available: true,
  },
  {
    id: 'p10', title: 'Vintage Leather Jacket — Size M',
    description: 'Genuine leather, 90s style, brown color. Incredibly soft.',
    price: 175, currency: 'USD', category: 'fashion', condition: 'good',
    location: 'Casco Viejo, Panama City', lat: 8.9514, lng: -79.5354,
    images: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80'],
    seller: 'u4', tags: ['leather','jacket'], views: 89, favorites: 15, createdAt: '2025-04-27', available: true,
  },
  {
    id: 'p11', title: 'DJI Mini 3 Pro Drone',
    description: 'RC controller, 2 batteries, carrying case. Only 3 flights.',
    price: 720, currency: 'USD', category: 'electronics', condition: 'new',
    location: 'Clayton, Panama City', lat: 8.9880, lng: -79.5640,
    images: ['https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&q=80'],
    seller: 'u2', tags: ['dji','drone'], views: 276, favorites: 38, createdAt: '2025-04-28', available: true,
  },
  {
    id: 'p12', title: 'Rolex Submariner 116610LN',
    description: 'Full set, box and papers 2021. No service needed.',
    price: 11500, currency: 'USD', category: 'fashion', condition: 'excellent',
    location: 'Punta Pacífica, Panama City', lat: 8.9900, lng: -79.5070,
    images: ['https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&q=80'],
    seller: 'u1', tags: ['rolex','watch','luxury'], views: 534, favorites: 71, createdAt: '2025-04-29', available: true,
  },

  // ── LOW-COST DEALS ──────────────────────────────────────────────
  {
    id: 'p13', title: 'Wireless Earbuds — JLab',
    description: 'JLab Go Air Pop. 32h battery life, great sound for the price. Minor box damage.',
    price: 18, currency: 'USD', category: 'electronics', condition: 'new',
    location: 'Chorrera, Panama Oeste', lat: 8.8767, lng: -79.7832,
    images: ['https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80'],
    seller: 'u5', tags: ['earbuds','audio'], views: 55, favorites: 6, createdAt: '2025-04-28', available: true,
  },
  {
    id: 'p14', title: 'IKEA Desk Lamp',
    description: 'White RANARP lamp. Works perfectly. Selling because we moved.',
    price: 9, currency: 'USD', category: 'home', condition: 'good',
    location: 'Arraiján, Panama Oeste', lat: 8.9332, lng: -79.6832,
    images: ['https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80'],
    seller: 'u5', tags: ['lamp','ikea','home'], views: 22, favorites: 2, createdAt: '2025-04-25', available: true,
  },
  {
    id: 'p15', title: 'Blender — Oster 5-speed',
    description: 'Used maybe 10 times. All functions work. Includes all cups.',
    price: 22, currency: 'USD', category: 'home', condition: 'excellent',
    location: 'San Miguelito, Panama City', lat: 9.0333, lng: -79.4833,
    images: ['https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=800&q=80'],
    seller: 'u6', tags: ['blender','kitchen'], views: 40, favorites: 4, createdAt: '2025-04-22', available: true,
  },
  {
    id: 'p16', title: 'Kids Backpack — Spiderman',
    description: 'Almost new. My kid outgrew it fast. Perfect condition.',
    price: 8, currency: 'USD', category: 'babies', condition: 'excellent',
    location: 'Tocumen, Panama City', lat: 9.0618, lng: -79.3839,
    images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80'],
    seller: 'u4', tags: ['kids','backpack'], views: 18, favorites: 3, createdAt: '2025-04-27', available: true,
  },
  {
    id: 'p17', title: 'Gaming Chair — X Rocker',
    description: 'Built-in speakers, good condition. Some minor wear on armrests.',
    price: 55, currency: 'USD', category: 'gaming', condition: 'fair',
    location: 'Vista Alegre, Panama City', lat: 9.0120, lng: -79.5010,
    images: ['https://images.unsplash.com/photo-1616627451515-cbc80e5ece6a?w=800&q=80'],
    seller: 'u6', tags: ['gaming','chair'], views: 67, favorites: 8, createdAt: '2025-04-26', available: true,
  },
  {
    id: 'p18', title: 'Yoga Mat + Blocks Set',
    description: 'Non-slip mat 6mm thick + 2 cork blocks. Barely used.',
    price: 15, currency: 'USD', category: 'sports', condition: 'excellent',
    location: 'El Valle, Coclé', lat: 8.6000, lng: -80.1333,
    images: ['https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80'],
    seller: 'u3', tags: ['yoga','fitness'], views: 33, favorites: 5, createdAt: '2025-04-24', available: true,
  },
  {
    id: 'p19', title: 'Samsung Galaxy A14 — 64GB',
    description: 'Good daily driver. Cracked back cover but screen is perfect.',
    price: 65, currency: 'USD', category: 'electronics', condition: 'fair',
    location: 'Colón City, Colón', lat: 9.3588, lng: -79.9008,
    images: ['https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&q=80'],
    seller: 'u2', tags: ['samsung','android'], views: 88, favorites: 11, createdAt: '2025-04-23', available: true,
  },
  {
    id: 'p20', title: 'Wooden Coffee Table',
    description: 'Solid wood, good condition. 100×50cm. Pick up only.',
    price: 40, currency: 'USD', category: 'home', condition: 'good',
    location: 'David, Chiriquí', lat: 8.4278, lng: -82.4376,
    images: ['https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80'],
    seller: 'u3', tags: ['table','furniture'], views: 29, favorites: 4, createdAt: '2025-04-20', available: true,
  },
  {
    id: 'p21', title: 'Nike Running Shoes — US 10',
    description: 'Nike Air Zoom Pegasus 40. Worn 3 times. Like new.',
    price: 60, currency: 'USD', category: 'sports', condition: 'excellent',
    location: 'El Dorado, Panama City', lat: 9.0049, lng: -79.5283,
    images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80'],
    seller: 'u1', tags: ['nike','shoes','running'], views: 142, favorites: 19, createdAt: '2025-04-27', available: true,
  },
  {
    id: 'p22', title: 'Nintendo Switch Lite — Yellow',
    description: 'Excellent condition, includes charger and 2 games.',
    price: 165, currency: 'USD', category: 'gaming', condition: 'excellent',
    location: 'Marbella, Panama City', lat: 8.9950, lng: -79.5180,
    images: ['https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=800&q=80'],
    seller: 'u5', tags: ['nintendo','switch'], views: 211, favorites: 29, createdAt: '2025-04-26', available: true,
  },
  {
    id: 'p23', title: 'Electric Kettle — 1.7L',
    description: 'Fast boil, auto shut-off. Used 6 months, perfect condition.',
    price: 12, currency: 'USD', category: 'home', condition: 'good',
    location: 'Chitré, Herrera', lat: 7.9638, lng: -80.4275,
    images: ['https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&q=80'],
    seller: 'u6', tags: ['kitchen','kettle'], views: 14, favorites: 1, createdAt: '2025-04-21', available: true,
  },
  {
    id: 'p24', title: 'Levi\'s 501 Jeans — W32 L32',
    description: 'Classic straight fit, dark wash. Worn about 5 times.',
    price: 28, currency: 'USD', category: 'fashion', condition: 'excellent',
    location: 'Casco Viejo, Panama City', lat: 8.9520, lng: -79.5340,
    images: ['https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80'],
    seller: 'u4', tags: ['levis','jeans','fashion'], views: 76, favorites: 9, createdAt: '2025-04-25', available: true,
  },
  {
    id: 'p25', title: 'Drill Set — Black & Decker',
    description: '18V cordless drill + 20 bits. Battery holds full charge.',
    price: 35, currency: 'USD', category: 'tools', condition: 'good',
    location: 'Arraiján, Panama Oeste', lat: 8.9340, lng: -79.6840,
    images: ['https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=800&q=80'],
    seller: 'u5', tags: ['drill','tools','diy'], views: 48, favorites: 6, createdAt: '2025-04-22', available: true,
  },
  {
    id: 'p26', title: 'Bluetooth Speaker — JBL Clip 4',
    description: 'Waterproof, 10h battery. Minor scratch on clip but works perfectly.',
    price: 32, currency: 'USD', category: 'electronics', condition: 'good',
    location: 'Coronado, Panama Oeste', lat: 8.5467, lng: -79.9003,
    images: ['https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80'],
    seller: 'u6', tags: ['jbl','speaker','bluetooth'], views: 93, favorites: 13, createdAt: '2025-04-24', available: true,
  },
  {
    id: 'p27', title: 'Baby Stroller — Graco',
    description: 'Lightweight umbrella stroller. Easy fold. Barely used 4 months.',
    price: 45, currency: 'USD', category: 'babies', condition: 'excellent',
    location: 'San Miguelito, Panama City', lat: 9.0340, lng: -79.4840,
    images: ['https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800&q=80'],
    seller: 'u4', tags: ['baby','stroller','kids'], views: 37, favorites: 5, createdAt: '2025-04-23', available: true,
  },
  {
    id: 'p28', title: 'Skateboard — Complete Setup',
    description: '8" deck, good bearings, new wheels. Great for beginners.',
    price: 30, currency: 'USD', category: 'sports', condition: 'good',
    location: 'Casco Viejo, Panama City', lat: 8.9510, lng: -79.5360,
    images: ['https://images.unsplash.com/photo-1547447134-cd3f5c716030?w=800&q=80'],
    seller: 'u2', tags: ['skateboard','skate'], views: 61, favorites: 8, createdAt: '2025-04-26', available: true,
  },
  {
    id: 'p29', title: 'Kindle Paperwhite Gen 11',
    description: '8GB, waterproof. Includes case. Great for reading at the beach.',
    price: 70, currency: 'USD', category: 'electronics', condition: 'excellent',
    location: 'Santa Clara, Coclé', lat: 8.4500, lng: -80.0333,
    images: ['https://images.unsplash.com/photo-1510736769521-207ed373f1f9?w=800&q=80'],
    seller: 'u3', tags: ['kindle','ebook','reading'], views: 54, favorites: 7, createdAt: '2025-04-25', available: true,
  },
  {
    id: 'p30', title: 'Ceramic Plant Pots — Set of 4',
    description: 'Various sizes, beautiful matte finish. Moving sale.',
    price: 14, currency: 'USD', category: 'home', condition: 'excellent',
    location: 'El Cangrejo, Panama City', lat: 8.9830, lng: -79.5220,
    images: ['https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&q=80'],
    seller: 'u5', tags: ['plants','home','decor'], views: 19, favorites: 3, createdAt: '2025-04-27', available: true,
  },
  {
    id: 'p31', title: 'Acoustic Guitar — Yamaha F310',
    description: 'Beginner/intermediate steel-string. Good action, no cracks.',
    price: 75, currency: 'USD', category: 'music', condition: 'good',
    location: 'David, Chiriquí', lat: 8.4290, lng: -82.4360,
    images: ['https://images.unsplash.com/photo-1525201548942-d8732f6617a0?w=800&q=80'],
    seller: 'u6', tags: ['guitar','acoustic','music'], views: 82, favorites: 11, createdAt: '2025-04-24', available: true,
  },
  {
    id: 'p32', title: 'Graphic Wacom Tablet — Small',
    description: 'Intuos S. Works perfectly, pen included. Drivers available on Wacom site.',
    price: 38, currency: 'USD', category: 'electronics', condition: 'good',
    location: 'Vista Hermosa, Panama City', lat: 9.0090, lng: -79.5130,
    images: ['https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&q=80'],
    seller: 'u3', tags: ['wacom','drawing','design'], views: 44, favorites: 7, createdAt: '2025-04-23', available: true,
  },
];

export const ANNOUNCEMENT_SLIDES = [
  {
    id: 's1',
    type: 'premium',
    productId: 'p12',
    headline: 'Premium listing',
    sub: 'Rolex Submariner — Full set · Panama City',
    price: '$11,500',
    image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&q=80',
    cta: 'View now',
    accent: '#716BC9',
  },
  {
    id: 's2',
    type: 'deal',
    productId: 'p21',
    headline: '🔥 Hot deal',
    sub: 'Nike Air Zoom Pegasus 40 — Like new',
    price: '$60',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80',
    cta: 'Grab it',
    accent: '#E01A4F',
  },
  {
    id: 's3',
    type: 'premium',
    productId: 'p11',
    headline: 'Featured today',
    sub: 'DJI Mini 3 Pro — Only 3 flights · Clayton',
    price: '$720',
    image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&q=80',
    cta: 'See listing',
    accent: '#8686B8',
  },
  {
    id: 's4',
    type: 'deal',
    productId: 'p22',
    headline: '💜 Low-cost find',
    sub: 'Nintendo Switch Lite Yellow — Excellent',
    price: '$165',
    image: 'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=800&q=80',
    cta: 'Check it',
    accent: '#8B416F',
  },
];

export const getProductById  = (id) => MOCK_PRODUCTS.find(p => p.id === id);
export const getSellerById   = (id) => MOCK_USERS.find(u => u.id === id);
export const getRelated      = (product) => MOCK_PRODUCTS.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4);
export const getFeatured     = () => MOCK_PRODUCTS.filter(p => p.favorites > 10).sort((a, b) => b.favorites - a.favorites).slice(0, 8);
export const getTrending     = () => MOCK_PRODUCTS.sort((a, b) => b.views - a.views).slice(0, 6);
export const getLowCost      = () => MOCK_PRODUCTS.filter(p => p.price <= 50).sort((a, b) => a.price - b.price);

export const formatPrice = (price, currency = 'USD') =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency, minimumFractionDigits: 0 }).format(price);

// Haversine distance in km
export function distanceKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180) * Math.cos(lat2*Math.PI/180) * Math.sin(dLng/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}
