import { Component, inject, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { switchMap, of, map } from 'rxjs';
import { ProductService } from '../../../../core/services/product.service';
import { CartService } from '../../../../core/services/cart.service';

@Component({
  selector: 'app-product-detail',
  standalone: false,
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly productService = inject(ProductService);
  private readonly cartService = inject(CartService);

  // --- Signals from Observables ---
  readonly product = toSignal(
    this.route.paramMap.pipe(
      switchMap(params => {
        const id = params.get('id');
        return id ? this.productService.getProductById(+id) : of(null);
      })
    )
  );

  readonly cartState = toSignal(this.cartService.cartState$);

  // --- Local UI State (Signals) ---
  readonly quantity = signal(1);
  readonly selectedImageOverride = signal<string | null>(null);

  // --- Computed State ---
  readonly selectedImage = computed(() => 
    this.selectedImageOverride() || this.product()?.thumbnail || ''
  );

  readonly isInCart = computed(() => {
    const p = this.product();
    const items = this.cartState()?.cart?.items || [];
    return p ? items.some(item => item.product.id === p.id) : false;
  });

  readonly quantityInCart = computed(() => {
    const p = this.product();
    const items = this.cartState()?.cart?.items || [];
    const item = p ? items.find(item => item.product.id === p.id) : null;
    return item ? item.quantity : 0;
  });

  readonly loading = computed(() => !this.product() && !this.error());
  readonly error = signal<string | null>(null);

  selectImage(image: string): void {
    this.selectedImageOverride.set(image);
  }

  increaseQuantity(): void {
    const p = this.product();
    if (p && this.quantity() < p.stock) {
      this.quantity.update(q => q + 1);
    }
  }

  decreaseQuantity(): void {
    if (this.quantity() > 1) {
      this.quantity.update(q => q - 1);
    }
  }

  onAddToCart(): void {
    const p = this.product();
    if (p) {
      this.cartService.addToCart(p, this.quantity());
    }
  }

  onRemoveFromCart(): void {
    const p = this.product();
    if (p) {
      const items = this.cartState()?.cart?.items || [];
      const item = items.find(i => i.product.id === p.id);
      if (item) {
        this.cartService.removeFromCart(item.id);
      }
    }
  }

  onGoToCart(): void {
    this.cartService.openCart();
  }

  goBack(): void {
    this.router.navigate(['/products']);
  }
}
