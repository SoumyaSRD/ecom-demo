import { createAction, props } from '@ngrx/store';
import { Product } from '../../models/product.model';
import {
  ADD_TO_CART,
  REMOVE_FROM_CART,
  UPDATE_QUANTITY,
  DECREASE_QUANTITY,
  CLEAR_CART,
  RESTORE_CART,
  TOGGLE_CART,
  CLOSE_CART,
  OPEN_CART
} from './cart.action-type';

export const addToCart = createAction(
  ADD_TO_CART,
  props<{ product: Product; quantity: number }>()
);

export const removeFromCart = createAction(
  REMOVE_FROM_CART,
  props<{ itemId: string }>()
);

export const updateQuantity = createAction(
  UPDATE_QUANTITY,
  props<{ itemId: string; quantity: number }>()
);

export const decreaseQuantity = createAction(
  DECREASE_QUANTITY,
  props<{ productId: number }>()
);

export const clearCart = createAction(CLEAR_CART);

export const restoreCart = createAction(
  RESTORE_CART,
  props<{ cart: any }>()
);

export const toggleCart = createAction(TOGGLE_CART);

export const closeCart = createAction(CLOSE_CART);

export const openCart = createAction(OPEN_CART);

