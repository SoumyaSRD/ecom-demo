import { createReducer, on } from '@ngrx/store';
import { ProductState } from '../../../core/models/product.model';
import * as ProductActions from './products.actions';

export const initialState: ProductState = {
  products: [],
  filteredProducts: [],
  loading: false,
  error: null,
  filter: {}
};

export const productsReducer = createReducer(
  initialState,
  on(ProductActions.loadProducts, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(ProductActions.loadProductsSuccess, (state, { products }) => ({
    ...state,
    products,
    filteredProducts: products, // Initial load shows all
    loading: false,
    error: null
  })),
  on(ProductActions.loadProductsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),
  on(ProductActions.setFilter, (state, { filter }) => ({
    ...state,
    filter: { ...state.filter, ...filter }
  })),
  on(ProductActions.clearFilter, (state) => ({
    ...state,
    filter: {}
  }))
);

