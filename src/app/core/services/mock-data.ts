import { Category, Product } from '../models/product.model';

export const MOCK_CATEGORIES: Category[] = [
  { id: 1, name: 'Mobiles', slug: 'mobiles', icon: '📱', subCategories: ['Smartphones', 'Feature Phones', 'Accessories'] },
  { id: 2, name: 'Laptops', slug: 'laptops', icon: '💻', subCategories: ['Gaming Laptops', 'Ultrabooks', 'Workstations'] },
  { id: 3, name: 'TVs', slug: 'tvs', icon: '📺', subCategories: ['Smart TVs', 'OLED', 'QLED', 'Android TV'] },
  { id: 4, name: 'Audio', slug: 'audio', icon: '🎧', subCategories: ['Headphones', 'Earbuds', 'Speakers', 'Soundbars'] },
  { id: 5, name: 'Fashion', slug: 'fashion', icon: '👕', subCategories: ['Men', 'Women', 'Kids', 'Footwear'] },
  { id: 6, name: 'Home & Kitchen', slug: 'home', icon: '🏠', subCategories: ['Furniture', 'Appliances', 'Decor', 'Kitchen'] },
  { id: 7, name: 'Books', slug: 'books', icon: '📚', subCategories: ['Fiction', 'Non-Fiction', 'Self Help', 'Technology'] },
  { id: 8, name: 'Sports', slug: 'sports', icon: '⚽', subCategories: ['Cricket', 'Football', 'Fitness', 'Cycling'] },
  { id: 9, name: 'Beauty', slug: 'beauty', icon: '💄', subCategories: ['Skincare', 'Haircare', 'Makeup', 'Fragrances'] },
  { id: 10, name: 'Toys', slug: 'toys', icon: '🧸', subCategories: ['Action Figures', 'Board Games', 'Educational', 'Baby'] },
];

export const MOCK_PRODUCTS: Product[] = [
  // ===================== MOBILES =====================
  {
    id: 1, name: 'iPhone 14 Pro Max', price: 134900, rating: 4.5, ratingCount: 12840,
    color: 'Space Black', discount: 8, inStock: true,
    imageURL: 'https://m.media-amazon.com/images/I/61Brhn4WBIL._SX679_.jpg',
    category: 'Mobiles', brand: 'Apple',
    description: 'The iPhone 14 Pro Max features the Dynamic Island, a 48MP camera, and the powerful A16 Bionic chip.',
    highlights: ['A16 Bionic chip', '48MP ProRAW camera', 'Dynamic Island', '6.7" Super Retina XDR ProMotion'],
    specifications: [{ key: 'RAM', value: '6 GB' }, { key: 'Storage', value: '128 GB' }, { key: 'Battery', value: '4323 mAh' }, { key: 'Display', value: '6.7" OLED 120Hz' }, { key: 'OS', value: 'iOS 16' }],
    isFeatured: true, isDealOfDay: true
  },
  {
    id: 2, name: 'Samsung Galaxy S23 Ultra', price: 124999, rating: 4.4, ratingCount: 8921,
    color: 'Phantom Black', discount: 10, inStock: true,
    imageURL: 'https://m.media-amazon.com/images/I/61Q42RN9+9L._SX679_.jpg',
    category: 'Mobiles', brand: 'Samsung',
    description: 'Galaxy S23 Ultra with built-in S Pen, 200MP camera and 5000mAh battery.',
    highlights: ['200MP main camera', 'Built-in S Pen', 'Snapdragon 8 Gen 2', '5000 mAh battery'],
    specifications: [{ key: 'RAM', value: '12 GB' }, { key: 'Storage', value: '256 GB' }, { key: 'Battery', value: '5000 mAh' }, { key: 'Display', value: '6.8" Dynamic AMOLED' }],
    isFeatured: true, isDealOfDay: true
  },
  {
    id: 3, name: 'OnePlus 11 5G', price: 61999, rating: 4.3, ratingCount: 7234,
    color: 'Titan Black', discount: 15, inStock: true,
    imageURL: 'https://m.media-amazon.com/images/I/414+xRBltFL._SY300_SX300_QL70_FMwebp_.jpg',
    category: 'Mobiles', brand: 'OnePlus',
    description: 'OnePlus 11 with Snapdragon 8 Gen 2, Hasselblad cameras and 100W SUPERVOOC charging.',
    highlights: ['Snapdragon 8 Gen 2', '50MP Hasselblad camera', '100W SUPERVOOC charging', '6.7" 120Hz AMOLED'],
    specifications: [{ key: 'RAM', value: '16 GB' }, { key: 'Storage', value: '256 GB' }, { key: 'Battery', value: '5000 mAh' }, { key: 'Display', value: '6.7" AMOLED 120Hz' }],
    isFeatured: false, isDealOfDay: true
  },
  {
    id: 4, name: 'Google Pixel 7 Pro', price: 66999, rating: 4.4, ratingCount: 4512,
    color: 'Obsidian', discount: 12, inStock: true,
    imageURL: 'https://m.media-amazon.com/images/I/51OFxuD1GgL._AC_UL320_.jpg',
    category: 'Mobiles', brand: 'Google',
    description: 'Google Pixel 7 Pro with Google Tensor G2, advanced computational photography.',
    highlights: ['Google Tensor G2 chip', '50MP main camera', '5x optical zoom', 'LTPO OLED display'],
    specifications: [{ key: 'RAM', value: '12 GB' }, { key: 'Storage', value: '128 GB' }, { key: 'Battery', value: '5000 mAh' }, { key: 'Display', value: '6.7" LTPO OLED' }],
    isFeatured: true, isDealOfDay: false
  },
  {
    id: 5, name: 'Redmi Note 12 Pro+', price: 29999, rating: 4.2, ratingCount: 19823,
    color: 'Stardust Purple', discount: 18, inStock: true,
    imageURL: 'https://m.media-amazon.com/images/I/71Swqqe7XAL._AC_UL320_.jpg',
    category: 'Mobiles', brand: 'Xiaomi',
    description: 'Redmi Note 12 Pro+ with 200MP camera and 120W HyperCharge.',
    highlights: ['200MP main camera', '120W HyperCharge', 'Dimensity 1080', '6.67" AMOLED 120Hz'],
    specifications: [{ key: 'RAM', value: '8 GB' }, { key: 'Storage', value: '128 GB' }, { key: 'Battery', value: '5000 mAh' }, { key: 'Display', value: '6.67" AMOLED 120Hz' }],
    isFeatured: false, isDealOfDay: true
  },
  {
    id: 6, name: 'Samsung Galaxy A54 5G', price: 38999, rating: 4.1, ratingCount: 11240,
    color: 'Awesome Lime', discount: 20, inStock: true,
    imageURL: 'https://m.media-amazon.com/images/I/616ZzloUDIL._AC_UL320_.jpg',
    category: 'Mobiles', brand: 'Samsung',
    description: 'Samsung Galaxy A54 5G with 50MP OIS camera and IP67 water resistance.',
    highlights: ['50MP OIS camera', 'IP67 water resistance', '5G connectivity', '6.4" Super AMOLED'],
    specifications: [{ key: 'RAM', value: '8 GB' }, { key: 'Storage', value: '128 GB' }, { key: 'Battery', value: '5000 mAh' }, { key: 'Display', value: '6.4" Super AMOLED 120Hz' }],
    isFeatured: false, isDealOfDay: false
  },
  {
    id: 7, name: 'iPhone 13', price: 69900, rating: 4.5, ratingCount: 22341,
    color: 'Midnight', discount: 22, inStock: true,
    imageURL: 'https://m.media-amazon.com/images/I/41SNWp8kYDL._AC_UL320_.jpg',
    category: 'Mobiles', brand: 'Apple',
    description: 'iPhone 13 with A15 Bionic chip, dual-camera system, and Ceramic Shield.',
    highlights: ['A15 Bionic chip', 'Dual 12MP camera system', 'Cinematic mode video', 'All-day battery life'],
    specifications: [{ key: 'RAM', value: '4 GB' }, { key: 'Storage', value: '128 GB' }, { key: 'Battery', value: '3227 mAh' }, { key: 'Display', value: '6.1" Super Retina XDR' }],
    isFeatured: true, isDealOfDay: false
  },
  {
    id: 8, name: 'Realme 11 Pro 5G', price: 24999, rating: 4.0, ratingCount: 8741,
    color: 'Sunrise Beige', discount: 20, inStock: true,
    imageURL: 'https://m.media-amazon.com/images/I/61+H1b8lfLL._AC_UL320_.jpg',
    category: 'Mobiles', brand: 'Realme',
    description: 'Realme 11 Pro 5G with 100MP camera and 67W SUPERVOOC charging.',
    highlights: ['100MP Sony IMX890 camera', '67W SUPERVOOC charging', 'Dimensity 7050', '6.7" curved AMOLED'],
    specifications: [{ key: 'RAM', value: '8 GB' }, { key: 'Storage', value: '128 GB' }, { key: 'Battery', value: '5000 mAh' }, { key: 'Display', value: '6.7" AMOLED 100Hz' }],
    isFeatured: false, isDealOfDay: false
  },
  {
    id: 9, name: 'Motorola Edge 40', price: 26999, rating: 4.1, ratingCount: 5634,
    color: 'Nebula Blue', discount: 18, inStock: true,
    imageURL: 'https://m.media-amazon.com/images/I/51u1b1jvGDL._AC_UL320_.jpg',
    category: 'Mobiles', brand: 'Motorola',
    description: 'Motorola Edge 40 with IP68 water resistance and 68W TurboPower charging.',
    highlights: ['Dimensity 8020', 'IP68 water resistance', '68W TurboPower charging', '6.55" pOLED 144Hz'],
    specifications: [{ key: 'RAM', value: '8 GB' }, { key: 'Storage', value: '256 GB' }, { key: 'Battery', value: '4400 mAh' }, { key: 'Display', value: '6.55" pOLED 144Hz' }],
    isFeatured: false, isDealOfDay: false
  },
  {
    id: 10, name: 'Nokia G42 5G', price: 15499, rating: 3.9, ratingCount: 3421,
    color: 'So Purple', discount: 10, inStock: true,
    imageURL: 'https://m.media-amazon.com/images/I/81bc8mA3nKL._AC_UL320_.jpg',
    category: 'Mobiles', brand: 'Nokia',
    description: 'Nokia G42 5G with 3-year warranty and easy repair design.',
    highlights: ['5G connectivity', '3-year OS update guarantee', '50MP main camera', 'Easy repair design'],
    specifications: [{ key: 'RAM', value: '6 GB' }, { key: 'Storage', value: '128 GB' }, { key: 'Battery', value: '5000 mAh' }, { key: 'Display', value: '6.56" LCD 90Hz' }],
    isFeatured: false, isDealOfDay: false
  },

  // ===================== LAPTOPS =====================
  {
    id: 11, name: 'MacBook Air M2', price: 114900, rating: 4.7, ratingCount: 8341,
    color: 'Midnight', discount: 5, inStock: true,
    imageURL: 'https://placehold.co/400x300/1c1c1e/ffffff?text=MacBook+Air+M2',
    category: 'Laptops', brand: 'Apple',
    description: 'MacBook Air with M2 chip, 13.6" Liquid Retina display, and 18-hour battery.',
    highlights: ['Apple M2 chip', '13.6" Liquid Retina display', '18-hour battery life', 'MagSafe 2 charging'],
    specifications: [{ key: 'Processor', value: 'Apple M2' }, { key: 'RAM', value: '8 GB' }, { key: 'Storage', value: '256 GB SSD' }, { key: 'Display', value: '13.6" 2560x1664' }],
    isFeatured: true, isDealOfDay: false
  },
  {
    id: 12, name: 'Dell XPS 15', price: 159990, rating: 4.6, ratingCount: 3241,
    color: 'Platinum Silver', discount: 8, inStock: true,
    imageURL: 'https://placehold.co/400x300/2c3e50/ffffff?text=Dell+XPS+15',
    category: 'Laptops', brand: 'Dell',
    description: 'Dell XPS 15 with Intel Core i7, 15.6" OLED display and NVIDIA GeForce RTX.',
    highlights: ['Intel Core i7-13700H', 'NVIDIA RTX 4060', '15.6" 3.5K OLED touch', '86Whr battery'],
    specifications: [{ key: 'Processor', value: 'Intel Core i7-13700H' }, { key: 'RAM', value: '16 GB DDR5' }, { key: 'Storage', value: '512 GB NVMe SSD' }, { key: 'GPU', value: 'NVIDIA RTX 4060 8GB' }],
    isFeatured: true, isDealOfDay: false
  },
  {
    id: 13, name: 'HP Pavilion 15', price: 67990, rating: 4.2, ratingCount: 9823,
    color: 'Natural Silver', discount: 12, inStock: true,
    imageURL: 'https://placehold.co/400x300/34495e/ffffff?text=HP+Pavilion+15',
    category: 'Laptops', brand: 'HP',
    description: 'HP Pavilion 15 with AMD Ryzen 5, Full HD IPS display and backlit keyboard.',
    highlights: ['AMD Ryzen 5 7530U', 'Full HD IPS display', 'Backlit keyboard', 'Fast charge 50% in 45 min'],
    specifications: [{ key: 'Processor', value: 'AMD Ryzen 5 7530U' }, { key: 'RAM', value: '16 GB DDR4' }, { key: 'Storage', value: '512 GB SSD' }, { key: 'Display', value: '15.6" FHD IPS' }],
    isFeatured: false, isDealOfDay: true
  },
  {
    id: 14, name: 'Lenovo IdeaPad Slim 5', price: 49990, rating: 4.3, ratingCount: 12450,
    color: 'Storm Grey', discount: 15, inStock: true,
    imageURL: 'https://placehold.co/400x300/7f8c8d/ffffff?text=Lenovo+IdeaPad',
    category: 'Laptops', brand: 'Lenovo',
    description: 'Lenovo IdeaPad Slim 5 with AMD Ryzen 5, backlit keyboard and Alexa built-in.',
    highlights: ['AMD Ryzen 5 7530U', 'Alexa built-in', 'Anti-glare 2.8K OLED', 'TUV eye-safe certified'],
    specifications: [{ key: 'Processor', value: 'AMD Ryzen 5 7530U' }, { key: 'RAM', value: '16 GB' }, { key: 'Storage', value: '512 GB SSD' }, { key: 'Display', value: '14" 2.8K OLED 90Hz' }],
    isFeatured: false, isDealOfDay: false
  },
  {
    id: 15, name: 'Asus VivoBook 16', price: 44990, rating: 4.1, ratingCount: 6712,
    color: 'Transparent Silver', discount: 10, inStock: true,
    imageURL: 'https://placehold.co/400x300/95a5a6/333333?text=Asus+VivoBook',
    category: 'Laptops', brand: 'Asus',
    description: 'Asus VivoBook 16 with Intel Core i5, 16-inch FHD display and fingerprint sensor.',
    highlights: ['Intel Core i5-13500H', '16" FHD anti-glare display', 'Fingerprint sensor', 'Fast charging'],
    specifications: [{ key: 'Processor', value: 'Intel Core i5-13500H' }, { key: 'RAM', value: '8 GB DDR4' }, { key: 'Storage', value: '512 GB SSD' }, { key: 'Display', value: '16" FHD IPS' }],
    isFeatured: false, isDealOfDay: false
  },

  // ===================== TVs =====================
  {
    id: 16, name: 'Samsung 55" 4K QLED TV', price: 79990, rating: 4.5, ratingCount: 4231,
    color: 'Black', discount: 20, inStock: true,
    imageURL: 'https://placehold.co/500x320/1a1a2e/ffffff?text=Samsung+55%22+QLED',
    category: 'TVs', brand: 'Samsung',
    description: '55-inch 4K QLED TV with Quantum Dot technology and 100% Color Volume.',
    highlights: ['4K QLED display', 'Quantum Processor 4K', 'Alexa & Google Assistant', 'HDMI 2.1 ports'],
    specifications: [{ key: 'Screen Size', value: '55 inches' }, { key: 'Resolution', value: '4K Ultra HD' }, { key: 'HDR', value: 'Quantum HDR' }, { key: 'Smart TV', value: 'Tizen OS' }],
    isFeatured: true, isDealOfDay: false
  },
  {
    id: 17, name: 'LG 43" 4K Smart TV', price: 44990, rating: 4.3, ratingCount: 7823,
    color: 'Black', discount: 25, inStock: true,
    imageURL: 'https://placehold.co/500x320/16213e/ffffff?text=LG+43%22+Smart+TV',
    category: 'TVs', brand: 'LG',
    description: 'LG 43" 4K Smart TV with ThinQ AI, Google Assistant, and HDR10.',
    highlights: ['4K Ultra HD', 'ThinQ AI', 'Google Assistant built-in', 'HDR10, HLG, Filmmaker Mode'],
    specifications: [{ key: 'Screen Size', value: '43 inches' }, { key: 'Resolution', value: '4K Ultra HD' }, { key: 'Smart TV', value: 'webOS 6.0' }, { key: 'Refresh Rate', value: '60Hz' }],
    isFeatured: false, isDealOfDay: true
  },

  // ===================== AUDIO =====================
  {
    id: 18, name: 'Sony WH-1000XM5', price: 29990, rating: 4.7, ratingCount: 15234,
    color: 'Black', discount: 15, inStock: true,
    imageURL: 'https://placehold.co/350x350/2d2d2d/ffffff?text=Sony+WH-1000XM5',
    category: 'Audio', brand: 'Sony',
    description: 'Industry-leading noise cancelling headphones with 30-hour battery life.',
    highlights: ['Industry-best ANC', '30-hour battery', 'Speak-to-chat feature', 'Hi-Res Audio'],
    specifications: [{ key: 'Driver', value: '30mm' }, { key: 'Battery', value: '30 hours' }, { key: 'Connectivity', value: 'Bluetooth 5.2' }, { key: 'Weight', value: '250g' }],
    isFeatured: true, isDealOfDay: true
  },
  {
    id: 19, name: 'JBL Tune 770NC', price: 7999, rating: 4.2, ratingCount: 8934,
    color: 'Blue', discount: 30, inStock: true,
    imageURL: 'https://placehold.co/350x350/0066cc/ffffff?text=JBL+Tune+770NC',
    category: 'Audio', brand: 'JBL',
    description: 'JBL Tune 770NC with Adaptive Noise Cancelling and 70-hour battery.',
    highlights: ['Adaptive ANC', '70-hour battery', 'JBL Pure Bass Sound', 'Foldable design'],
    specifications: [{ key: 'Driver', value: '40mm' }, { key: 'Battery', value: '70 hours (ANC off)' }, { key: 'Connectivity', value: 'Bluetooth 5.3' }, { key: 'Weight', value: '221g' }],
    isFeatured: false, isDealOfDay: false
  },
  {
    id: 20, name: 'boAt Airdopes 141', price: 1299, rating: 4.0, ratingCount: 45832,
    color: 'Active Black', discount: 35, inStock: true,
    imageURL: 'https://placehold.co/350x350/cc3300/ffffff?text=boAt+Airdopes',
    category: 'Audio', brand: 'boAt',
    description: 'boAt Airdopes 141 TWS earbuds with 42-hour playtime and ENx Technology.',
    highlights: ['42-hour total playback', 'ENx noise isolation', 'Low latency gaming mode', 'IPX4 water resistant'],
    specifications: [{ key: 'Driver', value: '8mm' }, { key: 'Battery', value: '42 hours (case+buds)' }, { key: 'Connectivity', value: 'Bluetooth 5.1' }, { key: 'Weight', value: '4.9g per bud' }],
    isFeatured: false, isDealOfDay: true
  },

  // ===================== FASHION =====================
  {
    id: 21, name: "Levi's 511 Slim Fit Jeans", price: 2999, rating: 4.3, ratingCount: 23421,
    color: 'Dark Blue', discount: 30, inStock: true,
    imageURL: 'https://placehold.co/300x400/1a237e/ffffff?text=Levis+511+Jeans',
    category: 'Fashion', subCategory: 'Men', brand: "Levi's",
    description: "Levi's 511 Slim Fit Jeans made with stretch fabric for all-day comfort.",
    highlights: ['Slim fit through thigh and leg', 'Stretch denim fabric', 'Classic 5-pocket styling', 'Machine washable'],
    specifications: [{ key: 'Material', value: '99% Cotton, 1% Elastane' }, { key: 'Fit', value: 'Slim' }, { key: 'Closure', value: 'Zip fly with button' }],
    isFeatured: false, isDealOfDay: false
  },
  {
    id: 22, name: 'Nike Air Max 270', price: 9995, rating: 4.4, ratingCount: 12834,
    color: 'White/Black', discount: 20, inStock: true,
    imageURL: 'https://placehold.co/350x300/e0e0e0/333333?text=Nike+Air+Max+270',
    category: 'Fashion', subCategory: 'Footwear', brand: 'Nike',
    description: "Nike Air Max 270 with the brand's biggest heel Air unit yet.",
    highlights: ['270-unit heel Air cushioning', 'Mesh upper for breathability', 'Foam midsole', 'Rubber outsole'],
    specifications: [{ key: 'Material', value: 'Mesh, Foam, Rubber' }, { key: 'Closure', value: 'Lace-up' }, { key: 'Occasion', value: 'Casual, Sports' }],
    isFeatured: true, isDealOfDay: false
  },
  {
    id: 23, name: 'Fabindia Cotton Kurta', price: 2499, rating: 4.3, ratingCount: 9234,
    color: 'Indigo Blue', discount: 25, inStock: true,
    imageURL: 'https://placehold.co/300x400/283593/ffffff?text=Fabindia+Kurta',
    category: 'Fashion', subCategory: 'Women', brand: 'Fabindia',
    description: 'Fabindia pure cotton kurta with hand-block prints.',
    highlights: ['100% pure cotton', 'Hand-block printed', 'Regular fit', 'Machine washable'],
    specifications: [{ key: 'Material', value: '100% Cotton' }, { key: 'Fit', value: 'Regular' }, { key: 'Sleeve', value: '3/4 Sleeve' }],
    isFeatured: false, isDealOfDay: false
  },
  {
    id: 24, name: 'Allen Solly Men Casual Shirt', price: 1299, rating: 4.2, ratingCount: 18234,
    color: 'Light Blue', discount: 40, inStock: true,
    imageURL: 'https://placehold.co/300x400/bbdefb/333333?text=Allen+Solly+Shirt',
    category: 'Fashion', subCategory: 'Men', brand: 'Allen Solly',
    description: 'Allen Solly casual shirt in light breathable cotton fabric.',
    highlights: ['Premium cotton fabric', 'Regular fit', 'Chest pocket', 'Machine washable'],
    specifications: [{ key: 'Material', value: '100% Cotton' }, { key: 'Fit', value: 'Regular' }, { key: 'Collar', value: 'Spread' }],
    isFeatured: false, isDealOfDay: false
  },

  // ===================== HOME & KITCHEN =====================
  {
    id: 25, name: 'Philips HL7756 Mixer Grinder', price: 3999, rating: 4.4, ratingCount: 14523,
    color: 'White/Black', discount: 25, inStock: true,
    imageURL: 'https://placehold.co/350x300/eceff1/333333?text=Philips+Mixer',
    category: 'Home & Kitchen', brand: 'Philips',
    description: 'Philips 750W Mixer Grinder with 3 stainless steel jars and turbo boost.',
    highlights: ['750W motor', '3 stainless steel jars', 'Turbo boost function', 'Anti-drip feature'],
    specifications: [{ key: 'Power', value: '750 W' }, { key: 'Jars', value: '3 (1.5L, 1L, 0.4L)' }, { key: 'Speed', value: '3 speeds + pulse' }],
    isFeatured: false, isDealOfDay: false
  },
  {
    id: 26, name: 'Prestige Induction Cooktop', price: 2499, rating: 4.3, ratingCount: 21432,
    color: 'Black', discount: 20, inStock: true,
    imageURL: 'https://placehold.co/350x300/212121/ffffff?text=Prestige+Induction',
    category: 'Home & Kitchen', brand: 'Prestige',
    description: 'Prestige induction cooktop with 8 preset cooking functions.',
    highlights: ['2000W heating power', '8 preset functions', 'Anti-magnetic wall', 'Feather touch controls'],
    specifications: [{ key: 'Power', value: '2000 W' }, { key: 'Voltage', value: '220-240V' }, { key: 'Timer', value: '0-3 hrs' }],
    isFeatured: false, isDealOfDay: false
  },
  {
    id: 27, name: 'Philips Air Fryer HD9200', price: 6999, rating: 4.5, ratingCount: 9832,
    color: 'Black', discount: 15, inStock: true,
    imageURL: 'https://placehold.co/350x300/37474f/ffffff?text=Philips+Air+Fryer',
    category: 'Home & Kitchen', brand: 'Philips',
    description: 'Philips Digital Air Fryer with Rapid Air Technology for guilt-free frying.',
    highlights: ['Rapid Air Technology', 'Up to 90% less fat', '4.1L capacity', 'Digital touchscreen'],
    specifications: [{ key: 'Capacity', value: '4.1 L' }, { key: 'Power', value: '1400 W' }, { key: 'Temperature', value: '80-200°C' }],
    isFeatured: true, isDealOfDay: false
  },
  {
    id: 28, name: 'Amazon Echo Dot 5th Gen', price: 5499, rating: 4.6, ratingCount: 32451,
    color: 'Charcoal', discount: 20, inStock: true,
    imageURL: 'https://placehold.co/350x300/424242/ffffff?text=Echo+Dot+5th+Gen',
    category: 'Home & Kitchen', brand: 'Amazon',
    description: 'Echo Dot with improved audio quality, Alexa built-in and a new clock display.',
    highlights: ['Improved bass and clearer sound', 'LED clock display', 'Built-in Alexa', 'Smart home hub'],
    specifications: [{ key: 'Speaker', value: '1.73" front-firing' }, { key: 'Connectivity', value: 'Wi-Fi, Bluetooth' }, { key: 'Power', value: '15W adapter' }],
    isFeatured: false, isDealOfDay: true
  },

  // ===================== BOOKS =====================
  {
    id: 29, name: 'Atomic Habits', price: 399, rating: 4.8, ratingCount: 89432,
    color: 'Paperback', discount: 20, inStock: true,
    imageURL: 'https://placehold.co/250x350/ff6f00/ffffff?text=Atomic+Habits',
    category: 'Books', brand: 'Penguin Random House',
    description: 'James Clear\'s Atomic Habits — the #1 bestseller on building good habits.',
    highlights: ['#1 New York Times Bestseller', 'Practical framework for improvement', '5M+ copies sold', 'Translated in 50+ languages'],
    specifications: [{ key: 'Author', value: 'James Clear' }, { key: 'Pages', value: '320' }, { key: 'Publisher', value: 'Penguin' }, { key: 'Language', value: 'English' }],
    isFeatured: true, isDealOfDay: false
  },
  {
    id: 30, name: 'The Psychology of Money', price: 449, rating: 4.7, ratingCount: 67234,
    color: 'Paperback', discount: 15, inStock: true,
    imageURL: 'https://placehold.co/250x350/e65100/ffffff?text=Psychology+of+Money',
    category: 'Books', brand: 'Harper Collins',
    description: 'Morgan Housel explores the strange ways people think about money.',
    highlights: ['19 short stories', 'Financial wisdom made simple', 'WSJ bestseller', 'Accessible to everyone'],
    specifications: [{ key: 'Author', value: 'Morgan Housel' }, { key: 'Pages', value: '256' }, { key: 'Publisher', value: 'Harriman House' }],
    isFeatured: false, isDealOfDay: false
  },
  {
    id: 31, name: 'Zero to One', price: 349, rating: 4.6, ratingCount: 45123,
    color: 'Paperback', discount: 25, inStock: true,
    imageURL: 'https://placehold.co/250x350/4a148c/ffffff?text=Zero+to+One',
    category: 'Books', brand: 'Currency Press',
    description: 'Peter Thiel\'s notes on startups, or how to build the future.',
    highlights: ['By PayPal founder Peter Thiel', 'Must-read for entrepreneurs', 'Building monopolies', 'Contrarian thinking'],
    specifications: [{ key: 'Author', value: 'Peter Thiel' }, { key: 'Pages', value: '224' }, { key: 'Publisher', value: 'Currency' }],
    isFeatured: false, isDealOfDay: false
  },
  {
    id: 32, name: 'Rich Dad Poor Dad', price: 299, rating: 4.5, ratingCount: 112345,
    color: 'Paperback', discount: 30, inStock: true,
    imageURL: 'https://placehold.co/250x350/b71c1c/ffffff?text=Rich+Dad+Poor+Dad',
    category: 'Books', brand: 'Warner Business Books',
    description: 'Robert Kiyosaki\'s personal finance classic that has changed millions of lives.',
    highlights: ['25+ years on bestseller list', 'Financial literacy basics', '32M+ copies sold', 'Changed thinking about money'],
    specifications: [{ key: 'Author', value: 'Robert Kiyosaki' }, { key: 'Pages', value: '336' }, { key: 'Publisher', value: 'Plata Publishing' }],
    isFeatured: false, isDealOfDay: false
  }
];
