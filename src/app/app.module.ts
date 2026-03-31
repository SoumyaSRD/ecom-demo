import { provideHttpClient, withInterceptorsFromDi, HTTP_INTERCEPTORS } from '@angular/common/http';
import { NgModule, isDevMode } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';

import { AppRoutingModule } from './app-routing.module';

// Components
import { AppComponent } from './app';

// Feature Components

// Shared Module (contains Header, Sidebar, Footer, etc.)
import { SharedModule } from './shared/shared.module';

// Core Module
import { CoreModule } from './core/core.module';
import { AuthInterceptor } from './core/interceptors/auth.interceptor';

// Store
import { authReducer } from './store/auth/auth.reducer';
import { productsReducer } from './store/products/products.reducer';
import { cartReducer } from './store/cart/cart.reducer';
import { orderReducer } from './store/order/order.reducer';
import { sidebarReducer } from './store/sidebar/sidebar.reducer';
import { ProductEffects } from './store/products/products.effects';
import { AuthEffects } from './store/auth/auth.effects';
import { OrderEffects } from './store/order/order.effects';
import { CartEffects } from './store/cart/cart.effects';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    CoreModule,
    SharedModule,
    StoreModule.forRoot({
      auth: authReducer,
      products: productsReducer,
      cart: cartReducer,
      order: orderReducer,
      sidebar: sidebarReducer
    }),
    EffectsModule.forRoot([ProductEffects, AuthEffects, OrderEffects, CartEffects]),
    StoreDevtoolsModule.instrument({
      maxAge: 25,
      logOnly: !isDevMode()
    })
  ],

  providers: [
    provideHttpClient(withInterceptorsFromDi()), // Enable DI-based interceptors
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
