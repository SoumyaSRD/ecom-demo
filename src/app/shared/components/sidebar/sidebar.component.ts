import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { Store } from '@ngrx/store';
import * as SidebarActions from '../../../store/sidebar/sidebar.actions';
import * as SidebarSelectors from '../../../store/sidebar/sidebar.selectors';
import * as AuthSelectors from '../../../store/auth/auth.selectors';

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
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent implements OnInit, OnDestroy {
  private store = inject(Store);
  private router = inject(Router);

  isCollapsed = false;
  isLoggedIn = false;

  private destroy$ = new Subject<void>();

  mainMenuItems: MenuItem[] = [
    { label: 'Products', icon: 'bi bi-shop', route: '/products' }
  ];

  userMenuItems: MenuItem[] = [
    { label: 'Orders', icon: 'bi bi-bag', route: '/orders', requiresAuth: true },
    { label: 'Profile', icon: 'bi bi-person', route: '/user/profile', requiresAuth: true }
  ];

  ngOnInit(): void {
    this.store.select(AuthSelectors.selectIsAuthenticated)
      .pipe(takeUntil(this.destroy$))
      .subscribe(isLoggedIn => {
        this.isLoggedIn = isLoggedIn;
      });

    this.store.select(SidebarSelectors.selectIsSidebarOpen)
      .pipe(takeUntil(this.destroy$))
      .subscribe(isOpen => {
        this.isCollapsed = !isOpen;
      });
  }

  toggleSidebar(): void {
    this.store.dispatch(SidebarActions.toggleSidebar());
  }

  getVisibleUserMenuItems(): MenuItem[] {
    return this.userMenuItems.filter(item => !item.requiresAuth || this.isLoggedIn);
  }

  onMenuClick(item: MenuItem): void {
    if (item.action) {
      item.action();
    } else if (item.route) {
      this.router.navigate([item.route]);
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
