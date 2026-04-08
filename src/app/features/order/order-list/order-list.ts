import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { toSignal } from '@angular/core/rxjs-interop';

import { Order } from '../../../core/models/order.model';
import * as OrderSelectors from '../store/order.selectors';
import * as OrderActions from '../store/order.actions';

@Component({
  selector: 'app-order-list',
  standalone: true, // Modern standard
  imports: [CommonModule, FormsModule],
  templateUrl: './order-list.html',
  styleUrl: './order-list.css',
})
export class OrderListComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly router = inject(Router);

  // --- Store State (converted to Signals) ---
  readonly loading = toSignal(this.store.select(OrderSelectors.selectOrderLoading), { initialValue: false });
  readonly error = toSignal(this.store.select(OrderSelectors.selectOrderError));
  readonly allOrders = toSignal(this.store.select(OrderSelectors.selectAllOrders), { initialValue: [] });

  // --- Local UI State (Signals) ---
  readonly searchQuery = signal('');
  readonly statusFilter = signal<Order['status'] | 'all'>('all');
  readonly sortBy = signal<'date-desc' | 'date-asc' | 'total-desc' | 'total-asc'>('date-desc');

  // --- Computed State (Automatic Filtering) ---
  // This replaces combineLatest, applyFilters(), and manual subscriptions.
  readonly filteredOrders = computed(() => {
    const orders = this.allOrders();
    const query = this.searchQuery().toLowerCase();
    const status = this.statusFilter();
    const sort = this.sortBy();

    let result = [...orders];

    // 1. Search Filter
    if (query) {
      result = result.filter(order =>
        order.id.toLowerCase().includes(query) ||
        order.items.some(item => item.productName.toLowerCase().includes(query))
      );
    }

    // 2. Status Filter
    if (status !== 'all') {
      result = result.filter(order => order.status === status);
    }

    // 3. Sorting
    result.sort((a, b) => {
      switch (sort) {
        case 'date-desc': return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'date-asc': return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case 'total-desc': return b.totalAmount - a.totalAmount;
        case 'total-asc': return a.totalAmount - b.totalAmount;
        default: return 0;
      }
    });

    return result;
  });

  ngOnInit(): void {
    this.store.dispatch(OrderActions.loadOrders());
  }

  // --- Event Handlers ---
  onSearchChange(query: string): void {
    this.searchQuery.set(query);
  }

  onStatusChange(status: Order['status'] | 'all'): void {
    this.statusFilter.set(status);
  }

  onSortChange(sort: any): void {
    this.sortBy.set(sort);
  }

  // --- Utilities ---
  getStatusClass(status: Order['status']): string {
    return `status-${status}`;
  }

  viewOrderDetails(orderId: string): void {
    this.router.navigate(['/orders', orderId]);
  }

  trackOrder(orderId: string): void {
    console.log('Track order:', orderId);
  }

  onRetry(): void {
    this.store.dispatch(OrderActions.loadOrders());
  }
}
