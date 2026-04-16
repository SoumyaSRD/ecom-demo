import { Component, inject, ChangeDetectionStrategy, signal, computed, effect } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { switchMap, of, map, tap } from 'rxjs';
import { ProductService } from '../../../../core/services/product.service';
import { CartService } from '../../../../core/services/cart.service';
import { AuthService } from '../../../../core/services/auth.service';
import { Review } from '../../../../core/models/product.model';
import { User } from '../../../../core/models/auth.model';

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
  private readonly authService = inject(AuthService);

  // --- Signals from Observables ---
  readonly product = toSignal(
    this.route.paramMap.pipe(
      switchMap(params => {
        const id = params.get('id');
        return id ? this.productService.getProductById(+id) : of(null);
      }),
      tap(p => {
        if (p?.reviews) this.localReviews.set(p.reviews);
      })
    )
  );

  readonly cartState = toSignal(this.cartService.cartState$);
  readonly user = toSignal<User | null>(this.authService.currentUser$, { initialValue: null });

  // --- Local UI State (Signals) ---
  readonly quantity = signal(1);
  readonly selectedImageOverride = signal<string | null>(null);
  readonly localReviews = signal<Review[]>([]);
  readonly newReviewRating = signal(5);
  readonly newReviewComment = signal('');
  readonly isSubmittingReview = signal(false);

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

  onSubmitReview(): void {
    const p = this.product();
    const u = this.user();
    if (!p || !u || !this.newReviewComment()) return;

    this.isSubmittingReview.set(true);
    const review: Review = {
      userId: u.id,
      username: u.username,
      rating: this.newReviewRating(),
      comment: this.newReviewComment(),
      date: new Date().toISOString()
    };

    this.productService.submitReview(p.id, review).subscribe({
      next: (savedReview) => {
        this.localReviews.update(reviews => [savedReview, ...reviews]);
        this.newReviewComment.set('');
        this.isSubmittingReview.set(false);
      },
      error: () => this.isSubmittingReview.set(false)
    });
  }

  goBack(): void {
    this.router.navigate(['/products']);
  }
}
