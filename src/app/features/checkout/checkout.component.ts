import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { Store } from '@ngrx/store';
import { OrderService } from '../../core/services/order.service';
import { CartItem } from '../../core/models/cart.model';
import { ModalService } from '../../shared/services/modal.service';
import * as AuthSelectors from '../../store/auth/auth.selectors';
import * as CartSelectors from '../../store/cart/cart.selectors';
import * as CartActions from '../../store/cart/cart.actions';
import * as AuthActions from '../../store/auth/auth.actions';

@Component({
  selector: 'app-checkout',
  standalone: false,
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css'
})
export class CheckoutComponent implements OnInit, OnDestroy {
  private store = inject(Store);
  private orderService = inject(OrderService);
  private modalService = inject(ModalService);
  private router = inject(Router);

  isLoggedIn = false;
  cartItems: CartItem[] = [];
  cartTotal = 0;
  isProcessing = false;

  private destroy$ = new Subject<void>();

  ngOnInit(): void {
    this.store.select(AuthSelectors.selectIsAuthenticated)
      .pipe(takeUntil(this.destroy$))
      .subscribe(isLoggedIn => {
        this.isLoggedIn = isLoggedIn;
      });

    this.store.select(CartSelectors.selectCartState)
      .pipe(takeUntil(this.destroy$))
      .subscribe(state => {
        this.cartItems = state.cart.items;
        this.cartTotal = state.cart.total;
      });
  }

  onProceedToCheckout(): void {
    if (!this.isLoggedIn) {
      this.modalService.open({
        id: 'login-modal',
        data: { message: 'Please login to proceed with checkout' }
      }, (result) => {
        if (result?.success) {
          // Auth effects usually handle navigation, but here we might already be on checkout
        }
      });

      return;
    }

    if (this.cartItems.length === 0) {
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

    this.orderService.createOrder(this.cartItems, shippingAddress, 'credit-card')
      .pipe(takeUntil(this.destroy$))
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

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
