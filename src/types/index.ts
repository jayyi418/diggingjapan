// 카테고리
export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
}

// 상품 이미지
export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  isPrimary: boolean;
}

// 상품
export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice?: number;
  categoryId: string;
  category?: Category;
  images: ProductImage[];
  stock: number;
  isActive: boolean;
  rating: number;
  createdAt: string;
  updatedAt: string;
}

// 장바구니 아이템
export interface CartItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
}

// 위시리스트 아이템
export interface WishlistItem {
  id: string;
  productId: string;
  product: Product;
}

// 유저
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

// 주문 상태
export type OrderStatus = 'pending' | 'paid' | 'shipping' | 'delivered' | 'cancelled';

// 주문
export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  status: OrderStatus;
  totalAmount: number;
  shippingAddress: string;
  createdAt: string;
}

// 주문 아이템
export interface OrderItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  price: number;
}
