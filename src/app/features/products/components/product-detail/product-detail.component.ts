import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, takeUntil, switchMap, of, take, map } from 'rxjs';
import { Product } from '../../../../core/models/product.model';
import { ProductService } from '../../../../core/services/product.service';
import { CartService } from '../../../../core/services/cart.service';
import { CartItem } from '../../../../core/models/cart.model';

@Component({
  selector: 'app-product-detail',
  standalone: false,
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productService = inject(ProductService);
  private cartService = inject(CartService);

  product: Product | null = null;
  loading = true;
  error: string | null = null;
  quantity = 1;
  selectedImage: string = '';
  isInCart = false;
  quantityInCart = 0;

  private destroy$ = new Subject<void>();

  ngOnInit(): void {
    this.route.paramMap.pipe(
      takeUntil(this.destroy$),
      switchMap(params => {
        const id = params.get('id');
        if (id) {
          this.loading = true;
          return this.productService.getProductById(+id);
        }
        return of(null);
      })
    ).subscribe({
      next: (product) => {
        this.product = product;
        if (product) {
          this.selectedImage = product.thumbnail;
          this.updateCartStatus();
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load product details. Please try again later.';
        this.loading = false;
      }
    });

    this.cartService.cartState$
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        this.updateCartStatus();
      });
  }

  updateCartStatus(): void {
    if (this.product) {
      this.isInCart = this.cartService.isInCart(this.product.id);
      this.quantityInCart = this.cartService.getItemQuantity(this.product.id);
    }
  }

  selectImage(image: string): void {
    this.selectedImage = image;
  }

  increaseQuantity(): void {
    if (this.product && this.quantity < this.product.stock) {
      this.quantity++;
    }
  }

  decreaseQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  onAddToCart(): void {
    if (this.product) {
      this.cartService.addToCart(this.product, this.quantity);
    }
  }

  onRemoveFromCart(): void {
    if (this.product) {
      this.cartService.cartState$.pipe(
        take(1),
        map(state => state.cart.items.find((i: CartItem) => i.product.id === this.product!.id))
      ).subscribe((item: CartItem | undefined) => {
        if (item) {
          this.cartService.removeFromCart(item.id);
        }
      });
    }
  }

  onGoToCart(): void {
    this.cartService.openCart();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  goBack(): void {
    this.router.navigate(['/products']);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
