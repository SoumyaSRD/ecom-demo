import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ProductState } from '../../../core/models/product.model';

export const selectProductState = createFeatureSelector<ProductState>('products');

export const selectAllProducts = createSelector(
  selectProductState,
  (state: ProductState) => state.products
);

export const selectProductsLoading = createSelector(
  selectProductState,
  (state: ProductState) => state.loading
);

export const selectProductFilter = createSelector(
  selectProductState,
  (state: ProductState) => state.filter
);

export const selectFilteredProducts = createSelector(
  selectAllProducts,
  selectProductFilter,
  (products, filter) => {
    return products.filter(product => {
      const matchesSearch = !filter.search || 
        product.title.toLowerCase().includes(filter.search.toLowerCase()) ||
        (product.name && product.name.toLowerCase().includes(filter.search.toLowerCase()));
      
      const matchesCategory = !filter.category || filter.category === 'all' || 
        product.category === filter.category;
      
      const matchesMinPrice = !filter.minPrice || product.price >= filter.minPrice;
      const matchesMaxPrice = !filter.maxPrice || product.price <= filter.maxPrice;

      return matchesSearch && matchesCategory && matchesMinPrice && matchesMaxPrice;
    });
  }
);

