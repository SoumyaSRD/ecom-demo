import { createAction, props } from '@ngrx/store';
import { Product } from '../../models/product.model';
import { WishlistActionTypes } from './wishlist.action-type';

export const addToWishlist = createAction(
  WishlistActionTypes.ADD_TO_WISHLIST,
  props<{ product: Product }>()
);

export const removeFromWishlist = createAction(
  WishlistActionTypes.REMOVE_FROM_WISHLIST,
  props<{ productId: number }>()
);

export const restoreWishlist = createAction(
  WishlistActionTypes.RESTORE_WISHLIST,
  props<{ items: Product[] }>()
);
