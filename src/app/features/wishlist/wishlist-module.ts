import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { WishlistRoutingModule } from './wishlist-routing-module';
import { WishlistPageComponent } from './wishlist-page/wishlist-page';
import { ProductsModule } from '../products/products.module';
import { SharedModule } from '../../shared/shared.module';


@NgModule({
  declarations: [
    WishlistPageComponent
  ],
  imports: [
    CommonModule,
    WishlistRoutingModule,
    ProductsModule,
    SharedModule
  ]
})
export class WishlistModule { }
