import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { Store } from '@ngrx/store';
import { combineLatest, map, Observable } from 'rxjs';
import * as ProductActions from '../../../../store/products/products.actions';
import * as ProductSelectors from '../../../../store/products/products.selectors';
import * as CartActions from '../../../../store/cart/cart.actions';
import { Product } from '../../../../core/models/product.model';

@Component({
  selector: 'app-product-list',
  standalone: false,
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent implements OnInit {
  private store = inject(Store);

  products$: Observable<Product[]> = this.store.select(ProductSelectors.selectFilteredProducts);
  loading$: Observable<boolean> = this.store.select(ProductSelectors.selectProductsLoading);
  filter$: Observable<any> = this.store.select(ProductSelectors.selectProductFilter);

  // View state mapping to match the original template's expectation of productState$
  vm$ = combineLatest({
    filteredProducts: this.products$,
    loading: this.loading$,
    filter: this.filter$
  });

  lastAddedProduct: string = '';

  ngOnInit(): void {
    this.store.dispatch(ProductActions.loadProducts());
  }

  onSearch(searchTerm: string): void {
    this.store.dispatch(ProductActions.setFilter({ filter: { search: searchTerm } }));
  }

  onFilterChange(filter: any): void {
    this.store.dispatch(ProductActions.setFilter({ filter }));
  }

  onAddToCart(product: Product): void {
    this.store.dispatch(CartActions.addToCart({ product, quantity: 1 }));
    this.lastAddedProduct = product.title || product.name || '';

    setTimeout(() => {
      this.lastAddedProduct = '';
    }, 3000);
  }

  onRetry(): void {
    this.store.dispatch(ProductActions.loadProducts());
  }

  clearFilter(): void {
    this.store.dispatch(ProductActions.clearFilter());
  }
}
