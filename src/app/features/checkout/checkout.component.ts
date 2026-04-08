import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { toSignal } from '@angular/core/rxjs-interop';

import { OrderService } from '../../core/services/order.service';
import { ModalService } from '../../shared/services/modal.service';
import * as AuthSelectors from '../../core/store/auth/auth.selectors';
import * as CartSelectors from '../../core/store/cart/cart.selectors';
import * as CartActions from '../../core/store/cart/cart.actions';

@Component({
  selector: 'app-checkout',
  standalone: false,
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CheckoutComponent {
  private readonly store = inject(Store);
  private readonly orderService = inject(OrderService);
  private readonly modalService = inject(ModalService);
  private readonly router = inject(Router);

  // --- Store State (Signals) ---
  readonly isLoggedIn = toSignal(this.store.select(AuthSelectors.selectIsAuthenticated), { initialValue: false });
  readonly cartItems = toSignal(this.store.select(CartSelectors.selectCartItems), { initialValue: [] });
  readonly cartTotal = toSignal(this.store.select(CartSelectors.selectCartTotal), { initialValue: 0 });
  
  // Local UI State (using traditional properties for now as they're updated in subscriptions/callbacks)
  isProcessing = false;

  onProceedToCheckout(): void {
    if (!this.isLoggedIn()) {
      this.modalService.open({
        id: 'login-modal',
        data: { message: 'Please login to proceed with checkout' }
      }, (result) => {
        if (result?.success) {
          // Auth effects usually handle navigation
        }
      });

      return;
    }

    if (this.cartItems().length === 0) {
      this.modalService.open({
        id: 'error-modal',
        data: { message: 'Your cart is empty' }
      });
      return;
    }

    this.processOrder();
  }

  private processOrder(): void {
    this.isProcessing = true;

    const shippingAddress = {
      street: '123 Main St',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA'
    };

    this.orderService.createOrder(this.cartItems(), shippingAddress, 'credit-card')
      .subscribe({
        next: (order) => {
          this.isProcessing = false;

          // Clear cart after successful order
          this.store.dispatch(CartActions.clearCart());

          // Show success message
          this.modalService.open({
            id: 'success-modal',
            data: {
              message: `Order #${order.id} created successfully!`,
              orderId: order.id
            }
          }, () => {
            // Navigate to orders page
            this.router.navigate(['/orders']);
          });
        },
        error: (error) => {
          this.isProcessing = false;
          this.modalService.open({
            id: 'error-modal',
            data: { message: 'Failed to process order. Please try again.' }
          });
        }
      });
  }
}

