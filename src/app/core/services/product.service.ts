import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable, of, tap, catchError, map } from 'rxjs';
import { ProductApiService } from './product-api.service';
import { Product, ProductFilter, ProductState, Review } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private productApi = inject(ProductApiService);

  private productStateSubject = new BehaviorSubject<ProductState>({
    products: [],
    filteredProducts: [],
    loading: false,
    error: null,
    filter: {}
  });

  public productState$ = this.productStateSubject.asObservable();

  loadProducts(filter?: ProductFilter): Observable<boolean> {
    this.setLoadingState(true);
    
    return this.productApi.getProducts(filter).pipe(
      tap(products => {
        this.updateProductsState(products, filter);
      }),
      map(() => true),
      catchError(error => {
        this.handleError(error);
        return of(false);
      })
    );
  }

  getProductById(id: number): Observable<Product | null> {
    return this.productApi.getProductById(id).pipe(
      map(product => product || null),
      catchError(error => {
        console.error('Failed to fetch product:', error);
        return of(null);
      })
    );
  }

  submitReview(productId: number, review: Review): Observable<Review> {
    return this.productApi.submitReview(productId, review);
  }

  getCategories(): Observable<string[]> {
    return this.productApi.getCategories().pipe(
      catchError(error => {
        console.error('Failed to fetch categories:', error);
        return of([]);
      })
    );
  }

  searchProducts(query: string): Observable<Product[]> {
    if (!query.trim()) {
      return of(this.productStateSubject.value.products);
    }
    
    return this.productApi.searchProducts(query).pipe(
      catchError(error => {
        console.error('Failed to search products:', error);
        return of([]);
      })
    );
  }

  updateFilter(filter: Partial<ProductFilter>): void {
    const currentState = this.productStateSubject.value;
    const newFilter = { ...currentState.filter, ...filter };

    // If search or category changed, we should probably fetch from API
    if (filter.search !== undefined || filter.category !== undefined) {
      this.loadProducts(newFilter).subscribe();
    } else {
      const filteredProducts = this.applyFilters(currentState.products, newFilter);
      this.productStateSubject.next({
        ...currentState,
        filter: newFilter,
        filteredProducts
      });
    }
  }

  clearFilter(): void {
    this.loadProducts({}).subscribe();
  }

  getProductsByCategory(category: string): Observable<Product[]> {
    return this.productApi.getProducts({ category }).pipe(
      catchError(error => {
        console.error('Failed to fetch products by category:', error);
        return of([]);
      })
    );
  }

  private updateProductsState(products: Product[], filter?: ProductFilter): void {
    const currentState = this.productStateSubject.value;
    const newFilter = filter || currentState.filter;
    const filteredProducts = this.applyFilters(products, newFilter);
    
    this.productStateSubject.next({
      products,
      filteredProducts,
      loading: false,
      error: null,
      filter: newFilter
    });
  }

  private applyFilters(products: Product[], filter: ProductFilter): Product[] {
    return products.filter(product => {
      const name = product.name || product.title || '';
      
      if (filter.search) {
        const searchLower = filter.search.toLowerCase();
        if (!name.toLowerCase().includes(searchLower) &&
            !product.description.toLowerCase().includes(searchLower)) {
          return false;
        }
      }
      
      if (filter.category && product.category !== filter.category) {
        return false;
      }
      
      if (filter.minPrice !== undefined && product.price < filter.minPrice) {
        return false;
      }
      
      if (filter.maxPrice !== undefined && product.price > filter.maxPrice) {
        return false;
      }
      
      return true;
    });
  }

  private setLoadingState(loading: boolean): void {
    const currentState = this.productStateSubject.value;
    this.productStateSubject.next({
      ...currentState,
      loading,
      error: loading ? null : currentState.error
    });
  }

  private handleError(error: any): void {
    const currentState = this.productStateSubject.value;
    this.productStateSubject.next({
      ...currentState,
      loading: false,
      error: error.message || 'Failed to load products'
    });
  }
}
