import { createAction, props } from '@ngrx/store';
import { Product, ProductFilter } from '../../../core/models/product.model';
import {
  LOAD_PRODUCTS,
  LOAD_PRODUCTS_SUCCESS,
  LOAD_PRODUCTS_FAILURE,
  SET_FILTER,
  CLEAR_FILTER
} from './products.action-type';

export const loadProducts = createAction(LOAD_PRODUCTS);

export const loadProductsSuccess = createAction(
  LOAD_PRODUCTS_SUCCESS,
  props<{ products: Product[] }>()
);

export const loadProductsFailure = createAction(
  LOAD_PRODUCTS_FAILURE,
  props<{ error: string }>()
);

export const setFilter = createAction(
  SET_FILTER,
  props<{ filter: ProductFilter }>()
);

export const clearFilter = createAction(CLEAR_FILTER);

