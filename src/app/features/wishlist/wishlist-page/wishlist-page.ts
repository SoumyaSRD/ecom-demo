import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { toSignal } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import * as WishlistSelectors from '../../../core/store/wishlist/wishlist.selectors';
import * as WishlistActions from '../../../core/store/wishlist/wishlist.actions';
import { ProductsModule } from '../../products/products.module';

@Component({
  selector: 'app-wishlist-page',
  standalone: false,
  templateUrl: './wishlist-page.html',
  styleUrl: './wishlist-page.css',
})
export class WishlistPageComponent {
  private readonly store = inject(Store);

  readonly wishlistItems = toSignal(this.store.select(WishlistSelectors.selectWishlistItems), { initialValue: [] });

  onRemoveFromWishlist(productId: number): void {
    this.store.dispatch(WishlistActions.removeFromWishlist({ productId }));
  }
}
