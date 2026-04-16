import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing-module';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard';
import { ManageProductsComponent } from './components/manage-products/manage-products';
import { ManageOrdersComponent } from './components/manage-orders/manage-orders';


@NgModule({
  declarations: [
    AdminDashboardComponent,
    ManageProductsComponent,
    ManageOrdersComponent
  ],
  imports: [
    CommonModule,
    AdminRoutingModule
  ]
})
export class AdminModule { }
