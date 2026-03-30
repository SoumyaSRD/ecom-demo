import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { ProductService } from '../../../../core/services/product.service';
import { CartService } from '../../../../core/services/cart.service';
import { Product } from '../../../../core/models/product.model';

@Component({
  selector: 'app-product-list',
  standalone: false,
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent implements OnInit, OnDestroy {
  private productService = inject(ProductService);
  private cartService = inject(CartService);

  products$ = this.productService.productState$;

  private destroy$ = new Subject<void>();
  lastAddedProduct: string = '';

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.loadProducts().pipe(
      takeUntil(this.destroy$)
    ).subscribe();
  }

  onSearch(searchTerm: string): void {
    this.productService.updateFilter({ search: searchTerm });
  }

  onFilterChange(filter: any): void {
    this.productService.updateFilter(filter);
  }

  onAddToCart(product: any): void {
    this.cartService.addToCart(product);
    this.lastAddedProduct = product.name;

    setTimeout(() => {
      this.lastAddedProduct = '';
    }, 3000);
  }

  onRetry(): void {
    this.loadProducts();
  }

  clearFilter(): void {
    this.productService.clearFilter();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
