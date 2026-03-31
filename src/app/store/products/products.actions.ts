import { createAction, props } from '@ngrx/store';
import { Product, ProductFilter } from '../../core/models/product.model';

export const loadProducts = createAction('[Products] Load Products');

export const loadProductsSuccess = createAction(
  '[Products] Load Products Success',
  props<{ products: Product[] }>()
);

export const loadProductsFailure = createAction(
  '[Products] Load Products Failure',
  props<{ error: string }>()
);

export const setFilter = createAction(
  '[Products] Set Filter',
  props<{ filter: ProductFilter }>()
);

export const clearFilter = createAction('[Products] Clear Filter');
