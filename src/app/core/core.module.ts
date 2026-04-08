import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

// Services
import { AuthApiService } from './services/auth-api.service';
import { AuthService } from './services/auth.service';
import { CartService } from './services/cart.service';
import { FakeApiService } from './services/fakeapi.service';
import { OrderService } from './services/order.service';
import { ProductApiService } from './services/product-api.service';
import { ProductService } from './services/product.service';

// Guards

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
    FakeApiService,
  ]
})
export class CoreModule { }
