import { Component, inject, computed, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { toSignal } from '@angular/core/rxjs-interop';

import * as SidebarActions from '../../../core/store/sidebar/sidebar.actions';
import * as SidebarSelectors from '../../../core/store/sidebar/sidebar.selectors';
import * as AuthSelectors from '../../../core/store/auth/auth.selectors';

interface MenuItem {
  label: string;
  icon: string;
  route?: string;
  action?: () => void;
  requiresAuth?: boolean;
}

@Component({
  selector: 'app-sidebar',
  standalone: false,
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SidebarComponent {
  private readonly store = inject(Store);
  private readonly router = inject(Router);

  // --- Store State (Signals) ---
  readonly isLoggedIn = toSignal(this.store.select(AuthSelectors.selectIsAuthenticated), { initialValue: false });
  readonly isSidebarOpen = toSignal(this.store.select(SidebarSelectors.selectIsSidebarOpen), { initialValue: true });
  
  // Derived state
  readonly isCollapsed = computed(() => !this.isSidebarOpen());

  readonly mainMenuItems: MenuItem[] = [
    { label: 'Products', icon: 'bi bi-shop', route: '/products' }
  ];

  readonly userMenuItems: MenuItem[] = [
    { label: 'Orders', icon: 'bi bi-bag', route: '/orders', requiresAuth: true },
    { label: 'Profile', icon: 'bi bi-person', route: '/user/profile', requiresAuth: true }
  ];

  // Computed signal for visible items
  readonly visibleUserMenuItems = computed(() => 
    this.userMenuItems.filter(item => !item.requiresAuth || this.isLoggedIn())
  );

  toggleSidebar(): void {
    this.store.dispatch(SidebarActions.toggleSidebar());
  }

  onMenuClick(item: MenuItem): void {
    if (item.action) {
      item.action();
    } else if (item.route) {
      this.router.navigate([item.route]);
    }
  }
}

