import { Product } from './product.model';

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  addedAt: Date;
  // Fallbacks for display
  title?: string;
  thumbnail?: string;
}

export interface Cart {
  items: CartItem[];
  total: number;
  itemCount: number;
}

export interface CartState {
  cart: Cart;
  isOpen: boolean;
  loading: boolean;
  error: string | null;
}

export type { Product };
