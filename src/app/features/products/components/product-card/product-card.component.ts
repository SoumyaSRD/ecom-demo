import { Component, EventEmitter, Input, Output, inject, OnInit, OnDestroy } from '@angular/core';
import { Subject, takeUntil, map, Observable } from 'rxjs';
import { Store } from '@ngrx/store';
import { Product } from '../../../../core/models/product.model';
import * as CartActions from '../../../../core/store/cart/cart.actions';
import * as CartSelectors from '../../../../core/store/cart/cart.selectors';
import * as WishlistActions from '../../../../core/store/wishlist/wishlist.actions';
import * as WishlistSelectors from '../../../../core/store/wishlist/wishlist.selectors';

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

  private store = inject(Store);
  private destroy$ = new Subject<void>();

  isInCart = false;
  quantityInCart = 0;
  isInWishlist = false;

  ngOnInit(): void {
    this.store.select(CartSelectors.selectCartItems)
      .pipe(takeUntil(this.destroy$))
      .subscribe(items => {
        const item = items.find(i => i.product.id === this.product.id);
        this.isInCart = !!item;
        this.quantityInCart = item ? item.quantity : 0;
      });

    this.store.select(WishlistSelectors.isInWishlist(this.product.id))
      .pipe(takeUntil(this.destroy$))
      .subscribe(inWishlist => {
        this.isInWishlist = inWishlist;
      });
  }

  onAddToCart(): void {
    this.store.dispatch(CartActions.addToCart({ product: this.product, quantity: 1 }));
  }

  onRemoveFromCart(): void {
    this.store.dispatch(CartActions.decreaseQuantity({ productId: this.product.id }));
  }

  onGoToCart(): void {
    this.store.dispatch(CartActions.openCart());
  }

  onToggleWishlist(event: Event): void {
    event.stopPropagation();
    if (this.isInWishlist) {
      this.store.dispatch(WishlistActions.removeFromWishlist({ productId: this.product.id }));
    } else {
      this.store.dispatch(WishlistActions.addToWishlist({ product: this.product }));
    }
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
