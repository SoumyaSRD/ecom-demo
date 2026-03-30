import { Component, EventEmitter, Input, Output, inject, OnInit, OnDestroy } from '@angular/core';
import { Subject, takeUntil, take, map } from 'rxjs';
import { Product } from '../../../../core/models/product.model';
import { CartService } from '../../../../core/services/cart.service';

@Component({
  selector: 'app-product-card',
  standalone: false,
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css']
})
export class ProductCardComponent implements OnInit, OnDestroy {
  @Input({ required: true }) product!: Product;
  @Input() showAddToCart: boolean = true;
  @Input() compact: boolean = false;
  @Output() addToCart = new EventEmitter<Product>();

  private cartService = inject(CartService);
  private destroy$ = new Subject<void>();

  isInCart = false;
  quantityInCart = 0;

  ngOnInit(): void {
    this.cartService.cartState$
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        this.updateCartStatus();
      });
  }

  onAddToCart(): void {
    this.cartService.addToCart(this.product);
  }

  onRemoveFromCart(): void {
    this.cartService.cartState$.pipe(
      take(1),
      map(state => state.cart.items.find(i => i.product.id === this.product.id))
    ).subscribe(item => {
      if (item) {
        this.cartService.removeFromCart(item.id);
      }
    });
  }

  onGoToCart(): void {
    this.cartService.openCart();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  updateCartStatus(): void {
    this.isInCart = this.cartService.isInCart(this.product.id);
    this.quantityInCart = this.cartService.getItemQuantity(this.product.id);
  }

  getStars(rating: number): string[] {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    return [
      ...Array(fullStars).fill('full'),
      ...(hasHalfStar ? ['half'] : []),
      ...Array(emptyStars).fill('empty')
    ];
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}