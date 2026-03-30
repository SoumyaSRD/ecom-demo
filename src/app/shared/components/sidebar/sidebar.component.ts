import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';
import { SidebarService } from '../../../services/sidebar.service';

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
  private sidebarService = inject(SidebarService);
  private authService = inject(AuthService);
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
    this.authService.isLoggedIn$
      .pipe(takeUntil(this.destroy$))
      .subscribe(isLoggedIn => {
        this.isLoggedIn = isLoggedIn;
      });

    this.sidebarService.isOpen$
      .pipe(takeUntil(this.destroy$))
      .subscribe(isOpen => {
        this.isCollapsed = !isOpen;
      });
  }

  toggleSidebar(): void {
    this.sidebarService.toggle();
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
