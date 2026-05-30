export interface Product {
  id: number;
  name: string;
  price: number;
  rating: number;
  ratingCount: number;
  color: string;
  discount: number;
  inStock: boolean;
  imageURL: string;
  images?: string[];
  category: string;
  subCategory?: string;
  brand: string;
  description: string;
  highlights?: string[];
  specifications?: { key: string; value: string }[];
  isFeatured?: boolean;
  isDealOfDay?: boolean;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  icon: string;
  subCategories?: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Address {
  id: number;
  name: string;
  phone: string;
  pincode: string;
  addressLine: string;
  city: string;
  state: string;
  isDefault: boolean;
}

export interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  addresses?: Address[];
}

export interface Order {
  id: string;
  items: CartItem[];
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: Date;
  deliveryAddress?: Address;
  paymentMethod?: string;
}
