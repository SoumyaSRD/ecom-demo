import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { tap, withLatestFrom, map, filter } from 'rxjs/operators';
import * as CartActions from './cart.actions';
import * as CartSelectors from './cart.selectors';

@Injectable()
export class CartEffects {
  private actions$ = inject(Actions);
  private store = inject(Store);
  private readonly CART_KEY = 'shopping_cart';

  // Effect to persist cart changes to localStorage
  persistCart$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CartActions.addToCart, CartActions.removeFromCart, CartActions.updateQuantity, CartActions.decreaseQuantity, CartActions.clearCart, CartActions.restoreCart),
      withLatestFrom(this.store.select(CartSelectors.selectCart)),
      tap(([action, cart]) => {
        localStorage.setItem(this.CART_KEY, JSON.stringify(cart));
      })
    ),
    { dispatch: false }
  );

  // Effect to load cart from storage on app init
  // We use a custom init action or just a tap on a generic init
  initCart$ = createEffect(() =>
    this.actions$.pipe(
      ofType('@ngrx/effects/init'),
      map(() => {
        const cartStr = localStorage.getItem(this.CART_KEY);
        if (cartStr) {
          try {
            const cart = JSON.parse(cartStr);
            if (cart && cart.items) {
              return CartActions.restoreCart({ cart });
            }
          } catch (e) {
            console.error('Failed to parse cart from storage', e);
          }
        }
        return { type: 'noop' };
      })
    )
  );
}
