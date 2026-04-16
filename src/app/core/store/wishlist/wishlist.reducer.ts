import { createReducer, on } from '@ngrx/store';
import { Product } from '../../models/product.model';
import * as WishlistActions from './wishlist.actions';

export interface WishlistState {
  items: Product[];
}

export const initialState: WishlistState = {
  items: []
};

export const wishlistReducer = createReducer(
  initialState,
  on(WishlistActions.addToWishlist, (state, { product }) => {
    const exists = state.items.some(item => item.id === product.id);
    if (exists) return state;
    return { ...state, items: [...state.items, product] };
  }),
  on(WishlistActions.removeFromWishlist, (state, { productId }) => ({
    ...state,
    items: state.items.filter(item => item.id !== productId)
  })),
  on(WishlistActions.restoreWishlist, (state, { items }) => ({
    ...state,
    items: [...items]
  }))
);
