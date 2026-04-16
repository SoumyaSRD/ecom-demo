import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { tap, withLatestFrom, map } from 'rxjs/operators';
import * as WishlistActions from './wishlist.actions';
import * as WishlistSelectors from './wishlist.selectors';

@Injectable()
export class WishlistEffects {
  private actions$ = inject(Actions);
  private store = inject(Store);
  private readonly WISHLIST_KEY = 'shopping_wishlist';

  persistWishlist$ = createEffect(() =>
    this.actions$.pipe(
      ofType(WishlistActions.addToWishlist, WishlistActions.removeFromWishlist),
      withLatestFrom(this.store.select(WishlistSelectors.selectWishlistItems)),
      tap(([action, items]) => {
        localStorage.setItem(this.WISHLIST_KEY, JSON.stringify(items));
      })
    ),
    { dispatch: false }
  );

  initWishlist$ = createEffect(() =>
    this.actions$.pipe(
      ofType('@ngrx/effects/init'),
      map(() => {
        const str = localStorage.getItem(this.WISHLIST_KEY);
        if (str) {
          try {
            const items = JSON.parse(str);
            if (Array.isArray(items)) {
              return WishlistActions.restoreWishlist({ items });
            }
          } catch (e) {
            console.error('Failed to parse wishlist', e);
          }
        }
        return { type: 'noop' };
      })
    )
  );
}
