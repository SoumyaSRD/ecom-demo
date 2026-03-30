import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, Subject, takeUntil } from 'rxjs';
import { User } from '../../../core/models/auth.model';
import { AuthService } from '../../../core/services/auth.service';
import { CartService } from '../../../core/services/cart.service';
import { CartState } from '../../../core/models/cart.model';
import { ModalService } from '../../services/modal.service';


@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit, OnDestroy {
  isLoggedIn = false;
  currentUser: User | null = null;
  showDropdown = false;
  cartState$: Observable<CartState>;

  private destroy$ = new Subject<void>();

  constructor(
    private authService: AuthService,
    private cartService: CartService,
    private modalService: ModalService,
    private router: Router
  ) {
    this.cartState$ = this.cartService.cartState$;
  }

  ngOnInit(): void {
    this.authService.isLoggedIn$
      .pipe(takeUntil(this.destroy$))
      .subscribe(isLoggedIn => {
        this.isLoggedIn = isLoggedIn;
        if (isLoggedIn) {
          this.currentUser = this.authService.getCurrentUser();
        } else {
          this.currentUser = null;
        }
      });

    this.authService.authState$
      .pipe(takeUntil(this.destroy$))
      .subscribe(state => {
        if (state.isAuthenticated) {
          this.currentUser = state.user;
        }
      });
  }

  toggleDropdown(): void {
    this.showDropdown = !this.showDropdown;
  }

  closeDropdown(): void {
    this.showDropdown = false;
  }

  onLoginClick(): void {
    this.closeDropdown();
    this.modalService.open({
      id: 'login-modal',
      data: {}
    });
  }

  onLogoutClick(): void {
    this.closeDropdown();
    this.authService.logout();
  }

  navigateToProfile(): void {
    this.closeDropdown();
    this.router.navigate(['/user/profile']);
  }

  toggleCart(): void {
    this.cartService.toggleCart();
  }

  updateQuantity(itemId: string, currentQuantity: number, delta: number): void {
    this.cartService.updateQuantity(itemId, currentQuantity + delta);
  }

  removeFromCart(itemId: string): void {
    this.cartService.removeFromCart(itemId);
  }

  navigateToCheckout(): void {
    this.closeDropdown();
    this.cartService.closeCart();
    this.router.navigate(['/checkout']);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
