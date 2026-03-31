import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Subject, takeUntil, Observable, map } from 'rxjs';
import { Store } from '@ngrx/store';
import { User } from '../../../../core/models/auth.model';
import { Order } from '../../../../core/models/order.model';
import * as AuthSelectors from '../../../../store/auth/auth.selectors';
import * as OrderActions from '../../../../store/order/order.actions';
import * as OrderSelectors from '../../../../store/order/order.selectors';

@Component({
  selector: 'app-user-profile',
  standalone: false,
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css',
})
export class UserProfileComponent implements OnInit, OnDestroy {
  private store = inject(Store);
  private router = inject(Router);

  currentUser$: Observable<User | null> = this.store.select(AuthSelectors.selectCurrentUser);
  userOrders$: Observable<Order[]> = this.store.select(OrderSelectors.selectAllOrders);
  loading$: Observable<boolean> = this.store.select(OrderSelectors.selectOrderLoading);
  error$: Observable<string | null> = this.store.select(OrderSelectors.selectOrderError);

  isEditing = false;
  editedUser: Partial<User> = {};
  currentYear = new Date().getFullYear();

  private destroy$ = new Subject<void>();

  ngOnInit(): void {
    this.store.dispatch(OrderActions.loadOrders());
    this.currentUser$.pipe(takeUntil(this.destroy$)).subscribe(user => {
      if (user) {
        this.editedUser = { ...user };
      }
    });
  }

  onEditProfile(): void {
    this.isEditing = true;
  }

  onCancelEdit(): void {
    this.isEditing = false;
  }

  onSaveProfile(): void {
    // In a real app, dispatch an action like UserActions.updateProfile({ user: this.editedUser })
    console.log('Save profile:', this.editedUser);
    this.isEditing = false;
  }

  onLogout(): void {
    // Dispatch logout action (handled in auth store)
    // this.store.dispatch(AuthActions.logout());
  }

  onViewOrder(orderId: string): void {
    this.router.navigate(['/orders', orderId]);
  }

  getRecentOrders(orders: Order[]): Order[] {
    return [...orders]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 3);
  }

  getTotalSpent(orders: Order[]): number {
    return orders.reduce((total, order) => total + order.totalAmount, 0);
  }

  getCompletedOrdersCount(orders: Order[]): number {
    return orders.filter(o => o.status === 'delivered').length;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadUserData() {
    this.store.dispatch(OrderActions.loadOrders());
  }
}
