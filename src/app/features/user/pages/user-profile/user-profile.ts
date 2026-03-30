import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { AuthService } from '../../../../core/services/auth.service';
import { OrderService } from '../../../../core/services/order.service';
import { CartService } from '../../../../core/services/cart.service';
import { User } from '../../../../core/models/auth.model';
import { Order } from '../../../../core/models/order.model';

@Component({
  selector: 'app-user-profile',
  standalone: false,
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css',
})
export class UserProfileComponent implements OnInit, OnDestroy {
  private authService = inject(AuthService);
  private orderService = inject(OrderService);
  private cartService = inject(CartService);
  private router = inject(Router);

  currentUser: User | null = null;
  userOrders: Order[] = [];
  loading = false;
  error: string | null = null;
  isEditing = false;
  editedUser: Partial<User> = {};
  currentYear = new Date().getFullYear();

  private destroy$ = new Subject<void>();

  ngOnInit(): void {
    this.loadUserData();
  }

  loadUserData(): void {
    this.loading = true;
    this.error = null;

    // Get current user from auth service
    this.currentUser = this.authService.getCurrentUser();

    if (this.currentUser) {
      this.editedUser = { ...this.currentUser };
      this.loadUserOrders();
    } else {
      this.error = 'User not found. Please login again.';
      this.loading = false;
    }
  }

  private loadUserOrders(): void {
    this.orderService.getOrders()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (orders) => {
          this.userOrders = orders;
          this.loading = false;
        },
        error: (err) => {
          console.error('Failed to load orders:', err);
          this.error = 'Failed to load user data';
          this.loading = false;
        }
      });
  }

  onEditProfile(): void {
    this.isEditing = true;
    this.editedUser = { ...this.currentUser };
  }

  onCancelEdit(): void {
    this.isEditing = false;
    this.editedUser = { ...this.currentUser };
  }

  onSaveProfile(): void {
    if (!this.currentUser) return;

    // In a real app, this would call an API to update user profile
    // For now, we'll just update the local state
    const updatedUser = { ...this.currentUser, ...this.editedUser };

    // Update localStorage
    localStorage.setItem('user_data', JSON.stringify(updatedUser));

    // Update current user
    this.currentUser = updatedUser;
    this.isEditing = false;

    // Show success message
    this.showSuccessMessage('Profile updated successfully!');
  }

  onLogout(): void {
    this.authService.logout();
  }

  onViewOrder(orderId: string): void {
    this.router.navigate(['/orders', orderId]);
  }

  getTotalOrders(): number {
    return this.userOrders.length;
  }

  getTotalSpent(): number {
    return this.userOrders.reduce((total, order) => total + order.totalAmount, 0);
  }

  getRecentOrders(): Order[] {
    return this.userOrders
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 3);
  }

  private showSuccessMessage(message: string): void {
    // Simple success message - in real app would use toast/notification service
    console.log(message);
    // TODO: Implement toast notification
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
