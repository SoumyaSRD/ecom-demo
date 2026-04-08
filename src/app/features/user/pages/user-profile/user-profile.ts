import { Component, inject, ChangeDetectionStrategy, signal, computed, effect } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { toSignal } from '@angular/core/rxjs-interop';
import { User } from '../../../../core/models/auth.model';
import { Order } from '../../../../core/models/order.model';
import * as AuthSelectors from '../../../../core/store/auth/auth.selectors';
import * as AuthActions from '../../../../core/store/auth/auth.actions';
import * as OrderActions from '../../../../features/order/store/order.actions';
import * as OrderSelectors from '../../../../features/order/store/order.selectors';

@Component({
  selector: 'app-user-profile',
  standalone: false,
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UserProfileComponent {
  private readonly store = inject(Store);
  private readonly router = inject(Router);

  // --- Store State (Signals) ---
  readonly currentUser = toSignal(this.store.select(AuthSelectors.selectCurrentUser));
  readonly allOrders = toSignal(this.store.select(OrderSelectors.selectAllOrders), { initialValue: [] });
  readonly loading = toSignal(this.store.select(OrderSelectors.selectOrderLoading), { initialValue: false });
  readonly error = toSignal(this.store.select(OrderSelectors.selectOrderError));

  // --- Local UI State (Signals) ---
  readonly isEditing = signal(false);
  readonly currentYear = new Date().getFullYear();
  editedUser: Partial<User> = {};

  // --- Computed State ---
  readonly recentOrders = computed(() => 
    [...this.allOrders()]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 3)
  );

  readonly totalSpent = computed(() => 
    this.allOrders().reduce((total, order) => total + order.totalAmount, 0)
  );

  readonly completedOrdersCount = computed(() => 
    this.allOrders().filter(o => o.status === 'delivered').length
  );

  constructor() {
    this.store.dispatch(OrderActions.loadOrders());
    
    // Sync editedUser when currentUser changes
    effect(() => {
      const user = this.currentUser();
      if (user) {
        this.editedUser = { ...user };
      }
    });
  }

  onEditProfile(): void {
    this.isEditing.set(true);
  }

  onCancelEdit(): void {
    this.isEditing.set(false);
    // Reset editedUser to current user
    const user = this.currentUser();
    if (user) {
      this.editedUser = { ...user };
    }
  }

  onSaveProfile(): void {
    console.log('Save profile:', this.editedUser);
    this.isEditing.set(false);
  }

  onLogout(): void {
    this.store.dispatch(AuthActions.logout());
  }

  onViewOrder(orderId: string): void {
    this.router.navigate(['/orders', orderId]);
  }

  loadUserData(): void {
    this.store.dispatch(OrderActions.loadOrders());
  }
}

