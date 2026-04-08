import { Component, inject, input, OnInit, computed } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { toSignal } from '@angular/core/rxjs-interop';

import { Order } from '../../../core/models/order.model';
import * as OrderSelectors from '../store/order.selectors';
import * as OrderActions from '../store/order.actions';

@Component({
  selector: 'app-order-detail',
  standalone: true, // Standard for modern Angular
  imports: [CommonModule],
  templateUrl: './order-detail.html',
  styleUrl: './order-detail.css'
})
export class OrderDetailComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly router = inject(Router);

  // --- Route State ---
  // If 'withComponentInputBinding()' is enabled in app.config.ts, 
  // Angular automatically maps the :id param to this input.
  readonly id = input.required<string>();

  // --- Store State (Signals) ---
  readonly order = toSignal(this.store.select(OrderSelectors.selectSelectedOrder));
  readonly loading = toSignal(this.store.select(OrderSelectors.selectOrderLoading), { initialValue: false });
  readonly error = toSignal(this.store.select(OrderSelectors.selectOrderError));

  // --- Lifecycle ---
  ngOnInit(): void {
    // We dispatch the load action once. 
    // If the ID changes (e.g., navigating from one order to another), 
    // the input signal 'id' updates, and you could use an effect() if needed.
    this.store.dispatch(OrderActions.loadOrderById({ id: this.id() }));
  }

  // --- UI Helpers ---
  getStatusClass(status: Order['status']): string {
    return `status-${status}`;
  }

  backToOrders(): void {
    this.router.navigate(['/orders']);
  }
}
