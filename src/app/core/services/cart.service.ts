import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Cart, CartItem, CartState, Product } from '../models/cart.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly CART_KEY = 'shopping_cart';

  private cartStateSubject = new BehaviorSubject<CartState>({
    cart: this.getInitialCart(),
    isOpen: false,
    loading: false,
    error: null
  });

  public cartState$ = this.cartStateSubject.asObservable();

  constructor() {
    this.loadCartFromStorage();
  }

  addToCart(product: Product, quantity: number = 1): void {
    const currentState = this.cartStateSubject.value;
    const existingItemIndex = currentState.cart.items.findIndex(
      item => item.product.id === product.id
    );

    let updatedItems: CartItem[];
    
    if (existingItemIndex >= 0) {
      updatedItems = [...currentState.cart.items];
      updatedItems[existingItemIndex].quantity += quantity;
    } else {
      const newItem: CartItem = {
        id: this.generateCartItemId(),
        product,
        quantity,
        addedAt: new Date()
      };
      updatedItems = [...currentState.cart.items, newItem];
    }

    const updatedCart = this.calculateCartTotals(updatedItems);
    
    this.cartStateSubject.next({
      ...currentState,
      cart: updatedCart
    });
    
    this.saveCartToStorage(updatedCart);
  }

  removeFromCart(itemId: string): void {
    const currentState = this.cartStateSubject.value;
    const updatedItems = currentState.cart.items.filter(item => item.id !== itemId);
    const updatedCart = this.calculateCartTotals(updatedItems);
    
    this.cartStateSubject.next({
      ...currentState,
      cart: updatedCart
    });
    
    this.saveCartToStorage(updatedCart);
  }

  updateQuantity(itemId: string, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(itemId);
      return;
    }

    const currentState = this.cartStateSubject.value;
    const updatedItems = currentState.cart.items.map(item =>
      item.id === itemId ? { ...item, quantity } : item
    );
    
    const updatedCart = this.calculateCartTotals(updatedItems);
    
    this.cartStateSubject.next({
      ...currentState,
      cart: updatedCart
    });
    
    this.saveCartToStorage(updatedCart);
  }

  clearCart(): void {
    const emptyCart = this.getInitialCart();
    const currentState = this.cartStateSubject.value;
    
    this.cartStateSubject.next({
      ...currentState,
      cart: emptyCart
    });
    
    this.saveCartToStorage(emptyCart);
  }

  openCart(): void {
    const currentState = this.cartStateSubject.value;
    this.cartStateSubject.next({
      ...currentState,
      isOpen: true
    });
  }

  closeCart(): void {
    const currentState = this.cartStateSubject.value;
    this.cartStateSubject.next({
      ...currentState,
      isOpen: false
    });
  }

  toggleCart(): void {
    const currentState = this.cartStateSubject.value;
    this.cartStateSubject.next({
      ...currentState,
      isOpen: !currentState.isOpen
    });
  }

  getCartItemCount(): number {
    return this.cartStateSubject.value.cart.itemCount;
  }

  getCartTotal(): number {
    return this.cartStateSubject.value.cart.total;
  }

  isInCart(productId: number): boolean {
    return this.cartStateSubject.value.cart.items.some(
      item => item.product.id === productId
    );
  }

  getItemQuantity(productId: number): number {
    const item = this.cartStateSubject.value.cart.items.find(
      item => item.product.id === productId
    );
    return item?.quantity || 0;
  }

  private getInitialCart(): Cart {
    return {
      items: [],
      total: 0,
      itemCount: 0
    };
  }

  private calculateCartTotals(items: CartItem[]): Cart {
    const total = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    
    return {
      items,
      total,
      itemCount
    };
  }

  private generateCartItemId(): string {
    return `cart_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private saveCartToStorage(cart: Cart): void {
    localStorage.setItem(this.CART_KEY, JSON.stringify(cart));
  }

  private loadCartFromStorage(): void {
    const cartStr = localStorage.getItem(this.CART_KEY);
    if (cartStr) {
      try {
        const cart = JSON.parse(cartStr);
        // Validate cart structure: check for essential product properties
        const isValid = cart.items && Array.isArray(cart.items) && cart.items.every((item: any) => 
          item.product && 
          (item.product.id !== undefined) && 
          (item.product.title || item.product.name) &&
          (item.product.price !== undefined)
        );

        if (!isValid) {
          console.warn('Invalid cart data found in storage. Clearing cart.');
          this.clearCart();
          return;
        }

        const currentState = this.cartStateSubject.value;
        this.cartStateSubject.next({
          ...currentState,
          cart
        });
      } catch (error) {
        console.error('Failed to load cart from storage:', error);
        this.clearCart();
      }
    }
  }
}
