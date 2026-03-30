import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

// Services
import { AuthService } from './services/auth.service';
import { AuthApiService } from './services/auth-api.service';
import { ProductApiService } from './services/product-api.service';
import { ProductService } from './services/product.service';
import { CartService } from './services/cart.service';
import { OrderService } from './services/order.service';

// Guards
import { AuthGuard } from './guards/auth.guard';

@NgModule({
  imports: [CommonModule],
  providers: [
    // Services
    AuthService,
    AuthApiService,
    ProductApiService,
    ProductService,
    CartService,
    OrderService,
  ]
})
export class CoreModule { }
