import { createAction, props } from '@ngrx/store';
import { Product } from '../../core/models/product.model';

export const addToCart = createAction(
  '[Cart] Add Item',
  props<{ product: Product; quantity: number }>()
);

export const removeFromCart = createAction(
  '[Cart] Remove Item',
  props<{ itemId: string }>()
);

export const updateQuantity = createAction(
  '[Cart] Update Quantity',
  props<{ itemId: string; quantity: number }>()
);

export const decreaseQuantity = createAction(
  '[Cart] Decrease Quantity',
  props<{ productId: number }>()
);

export const clearCart = createAction('[Cart] Clear');

export const restoreCart = createAction(
  '[Cart] Restore',
  props<{ cart: any }>()
);

export const toggleCart = createAction('[Cart] Toggle');

export const closeCart = createAction('[Cart] Close');

export const openCart = createAction('[Cart] Open');
