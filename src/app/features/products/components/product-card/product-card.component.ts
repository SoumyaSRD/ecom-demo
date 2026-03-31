import { Component, EventEmitter, Input, Output, inject, OnInit, OnDestroy } from '@angular/core';
import { Subject, takeUntil, map, Observable } from 'rxjs';
import { Store } from '@ngrx/store';
import { Product } from '../../../../core/models/product.model';
import * as CartActions from '../../../../store/cart/cart.actions';
import * as CartSelectors from '../../../../store/cart/cart.selectors';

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

  ngOnInit(): void {
    this.store.select(CartSelectors.selectCartItems)
      .pipe(takeUntil(this.destroy$))
      .subscribe(items => {
        const item = items.find(i => i.product.id === this.product.id);
        this.isInCart = !!item;
        this.quantityInCart = item ? item.quantity : 0;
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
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