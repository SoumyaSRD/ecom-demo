import { createFeatureSelector, createSelector } from '@ngrx/store';
import { CartState } from '../../core/models/cart.model';

export const selectCartState = createFeatureSelector<CartState>('cart');

export const selectCart = createSelector(
  selectCartState,
  (state: CartState) => state.cart
);

export const selectCartItems = createSelector(
  selectCart,
  (cart) => cart.items
);

export const selectCartTotal = createSelector(
  selectCart,
  (cart) => cart.total
);

export const selectCartItemCount = createSelector(
  selectCart,
  (cart) => cart.itemCount
);

export const selectIsCartOpen = createSelector(
  selectCartState,
  (state: CartState) => state.isOpen
);
