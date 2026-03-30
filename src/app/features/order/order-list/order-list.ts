import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { Order } from '../../../core/models/order.model';
import { OrderService } from '../../../core/services/order.service';

@Component({
  selector: 'app-order-list',
  standalone: false,
  templateUrl: './order-list.html',
  styleUrl: './order-list.css',
})
export class OrderListComponent implements OnInit, OnDestroy {
  private orderService = inject(OrderService);
  private router = inject(Router);

  orders: Order[] = [];
  filteredOrders: Order[] = [];
  loading = false;
  error: string | null = null;

  // Filter & Search states
  searchQuery = '';
  statusFilter: Order['status'] | 'all' = 'all';
  sortBy: 'date-desc' | 'date-asc' | 'total-desc' | 'total-asc' = 'date-desc';

  private destroy$ = new Subject<void>();

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.loading = true;
    this.error = null;

    this.orderService.getOrders()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (orders: Order[]) => {
          this.orders = orders;
          this.applyFilters();
          this.loading = false;
        },
        error: (err: any) => {
          this.error = 'Failed to load orders. Please try again.';
          this.loading = false;
        }
      });
  }

  applyFilters(): void {
    let result = [...this.orders];

    // Search by Order ID or Product Name
    if (this.searchQuery) {
      const query = this.searchQuery.toLowerCase();
      result = result.filter(order => 
        order.id.toLowerCase().includes(query) || 
        order.items.some(item => item.productName.toLowerCase().includes(query))
      );
    }

    // Filter by Status
    if (this.statusFilter !== 'all') {
      result = result.filter(order => order.status === this.statusFilter);
    }

    // Sort
    result.sort((a, b) => {
      switch (this.sortBy) {
        case 'date-desc':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'date-asc':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case 'total-desc':
          return b.totalAmount - a.totalAmount;
        case 'total-asc':
          return a.totalAmount - b.totalAmount;
        default:
          return 0;
      }
    });

    this.filteredOrders = result;
  }

  onSearchChange(query: string): void {
    this.searchQuery = query;
    this.applyFilters();
  }

  onStatusChange(status: any): void {
    this.statusFilter = status;
    this.applyFilters();
  }

  onSortChange(sort: any): void {
    this.sortBy = sort;
    this.applyFilters();
  }

  getStatusClass(status: Order['status']): string {
    return `status-${status}`;
  }

  getStatusText(status: Order['status']): string {
    return status.charAt(0).toUpperCase() + status.slice(1);
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  viewOrderDetails(orderId: string): void {
    this.router.navigate(['/orders', orderId]);
  }

  trackOrder(orderId: string): void {
    console.log('Track order:', orderId);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
