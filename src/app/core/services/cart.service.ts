import { Injectable, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable, take, map } from 'rxjs';
import { CartState, Product } from '../models/cart.model';
import * as CartActions from '../../core/store/cart/cart.actions';
import * as CartSelectors from '../../core/store/cart/cart.selectors';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly CART_KEY = 'shopping_cart';
  private store = inject(Store);

  public cartState$: Observable<CartState> = this.store.select(CartSelectors.selectCartState);

  constructor() {
    this.loadCartFromStorage();
    
    // Persist cart to storage on every change
    this.store.select(CartSelectors.selectCart).subscribe(cart => {
      if (cart.items.length > 0 || localStorage.getItem(this.CART_KEY)) {
        localStorage.setItem(this.CART_KEY, JSON.stringify(cart));
      }
    });
  }

  addToCart(product: Product, quantity: number = 1): void {
    this.store.dispatch(CartActions.addToCart({ product, quantity }));
  }

  removeFromCart(itemId: string): void {
    this.store.dispatch(CartActions.removeFromCart({ itemId }));
  }

  updateQuantity(itemId: string, quantity: number): void {
    this.store.dispatch(CartActions.updateQuantity({ itemId, quantity }));
  }

  clearCart(): void {
    this.store.dispatch(CartActions.clearCart());
  }

  openCart(): void {
    this.store.dispatch(CartActions.openCart());
  }

  closeCart(): void {
    this.store.dispatch(CartActions.closeCart());
  }

  toggleCart(): void {
    this.store.dispatch(CartActions.toggleCart());
  }

  isInCart(productId: number): boolean {
    let result = false;
    this.store.select(CartSelectors.selectCartItems)
      .pipe(take(1))
      .subscribe(items => {
        result = items.some(item => item.product.id === productId);
      });
    return result;
  }

  getItemQuantity(productId: number): number {
    let result = 0;
    this.store.select(CartSelectors.selectCartItems)
      .pipe(take(1))
      .subscribe(items => {
        const item = items.find(item => item.product.id === productId);
        result = item ? item.quantity : 0;
      });
    return result;
  }

  private loadCartFromStorage(): void {
    const cartStr = localStorage.getItem(this.CART_KEY);
    if (cartStr) {
      try {
        const cart = JSON.parse(cartStr);
        if (cart && cart.items) {
          this.store.dispatch(CartActions.restoreCart({ cart }));
        }
      } catch (error) {
        console.error('Failed to load cart from storage:', error);
      }
    }
  }
}

