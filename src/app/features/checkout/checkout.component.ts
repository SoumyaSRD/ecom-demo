import { Component, inject, ChangeDetectionStrategy, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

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
  private readonly fb = inject(FormBuilder);

  // --- Store State (Signals) ---
  readonly isLoggedIn = toSignal(this.store.select(AuthSelectors.selectIsAuthenticated), { initialValue: false });
  readonly cartItems = toSignal(this.store.select(CartSelectors.selectCartItems), { initialValue: [] });
  readonly cartTotal = toSignal(this.store.select(CartSelectors.selectCartTotal), { initialValue: 0 });
  
  // Local UI State
  readonly currentStep = signal(1); // 1: Shipping, 2: Payment, 3: Review
  readonly isProcessing = signal(false);

  // Form Groups
  readonly shippingForm: FormGroup = this.fb.group({
    street: ['', [Validators.required, Validators.minLength(5)]],
    city: ['', Validators.required],
    state: ['', Validators.required],
    zipCode: ['', [Validators.required, Validators.pattern(/^\d{5}(-\d{4})?$/)]],
    country: ['USA', Validators.required]
  });

  readonly paymentForm: FormGroup = this.fb.group({
    cardName: ['', Validators.required],
    cardNumber: ['', [Validators.required, Validators.pattern(/^\d{16}$/)]],
    expiryDate: ['', [Validators.required, Validators.pattern(/^(0[1-9]|1[0-2])\/\d{2}$/)]],
    cvv: ['', [Validators.required, Validators.pattern(/^\d{3,4}$/)]]
  });

  nextStep(): void {
    if (this.currentStep() === 1 && this.shippingForm.valid) {
      this.currentStep.set(2);
    } else if (this.currentStep() === 2 && this.paymentForm.valid) {
      this.currentStep.set(3);
    }
  }

  prevStep(): void {
    if (this.currentStep() > 1) {
      this.currentStep.update(s => s - 1);
    }
  }

  onProceedToCheckout(): void {
    if (!this.isLoggedIn()) {
      this.modalService.open({
        id: 'login-modal',
        data: { message: 'Please login to proceed with checkout' }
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

    if (this.shippingForm.valid && this.paymentForm.valid) {
      this.processOrder();
    }
  }

  private processOrder(): void {
    this.isProcessing.set(true);

    const shippingAddress = this.shippingForm.value;
    const paymentMethod = 'credit-card'; // Simulating payment method

    this.orderService.createOrder(this.cartItems(), shippingAddress, paymentMethod)
      .subscribe({
        next: (order) => {
          this.isProcessing.set(false);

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
          this.isProcessing.set(false);
          this.modalService.open({
            id: 'error-modal',
            data: { message: 'Failed to process order. Please try again.' }
          });
        }
      });
  }
}

