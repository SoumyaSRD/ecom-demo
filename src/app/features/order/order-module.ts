import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { OrderRoutingModule } from './order-routing-module';
import { OrderListComponent } from './order-list/order-list';
import { OrderDetailComponent } from './order-detail/order-detail';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { orderReducer } from './store/order.reducer';
import { OrderEffects } from './store/order.effects';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    OrderRoutingModule,
    OrderListComponent,
    OrderDetailComponent,
    StoreModule.forFeature('order', orderReducer),
    EffectsModule.forFeature([OrderEffects])
  ]
})
export class OrderModule { }
