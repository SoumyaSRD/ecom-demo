import { Component, inject, signal, computed } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs/operators';

import { ModalService } from '../../services/modal.service';
import * as AuthSelectors from '../../../core/store/auth/auth.selectors';
import * as AuthActions from '../../../core/store/auth/auth.actions';
import * as CartSelectors from '../../../core/store/cart/cart.selectors';
import * as CartActions from '../../../core/store/cart/cart.actions';
import * as WishlistSelectors from '../../../core/store/wishlist/wishlist.selectors';

@Component({
  selector: 'app-header',
  standalone: true, // Updated to Standalone
  imports: [CommonModule, RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  private readonly store = inject(Store);
  private readonly router = inject(Router);
  private readonly modalService = inject(ModalService);

  // --- UI State (Local) ---
  readonly showDropdown = signal(false);

  // --- Store State (Signals) ---
  // toSignal automatically unsubscribes when the component is destroyed.
  readonly isLoggedIn = toSignal(this.store.select(AuthSelectors.selectIsAuthenticated), { initialValue: false });
  readonly currentUser = toSignal(this.store.select(AuthSelectors.selectCurrentUser));
  readonly isAdmin = computed(() => this.currentUser()?.role === 'ADMIN');

  readonly cartItems = toSignal(this.store.select(CartSelectors.selectCartItems), { initialValue: [] });
  readonly cartCount = toSignal(this.store.select(CartSelectors.selectCartItemCount), { initialValue: 0 });
  readonly cartTotal = toSignal(this.store.select(CartSelectors.selectCartTotal), { initialValue: 0 });
  readonly isCartOpen = toSignal(this.store.select(CartSelectors.selectIsCartOpen), { initialValue: false });

  readonly wishlistCount = toSignal(
    this.store.select(WishlistSelectors.selectWishlistItems).pipe(map(items => items.length)),
    { initialValue: 0 }
  );

  // --- Actions ---
  toggleDropdown(): void {
    this.showDropdown.update(v => !v);
  }

  closeDropdown(): void {
    this.showDropdown.set(false);
  }

  onLoginClick(): void {
    this.closeDropdown();
    this.modalService.open({ id: 'login-modal', data: {} });
  }

  onLogoutClick(): void {
    this.closeDropdown();
    this.store.dispatch(AuthActions.logout());
  }

  navigateToProfile(): void {
    this.closeDropdown();
    this.router.navigate(['/user/profile']);
  }

  toggleCart(): void {
    this.store.dispatch(CartActions.toggleCart());
  }

  updateQuantity(itemId: string, currentQuantity: number, delta: number): void {
    const newQuantity = currentQuantity + delta;
    if (newQuantity > 0) {
      this.store.dispatch(CartActions.updateQuantity({ itemId, quantity: newQuantity }));
    }
  }

  removeFromCart(itemId: string): void {
    this.store.dispatch(CartActions.removeFromCart({ itemId }));
  }

  navigateToCheckout(): void {
    this.closeDropdown();
    this.store.dispatch(CartActions.closeCart());
    this.router.navigate(['/checkout']);
  }
}
