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
import { AuthEffects } from './core/store/auth/auth.effects';
import { authReducer } from './core/store/auth/auth.reducer';
import { CartEffects } from './core/store/cart/cart.effects';
import { cartReducer } from './core/store/cart/cart.reducer';
import { sidebarReducer } from './core/store/sidebar/sidebar.reducer';
import { wishlistReducer } from './core/store/wishlist/wishlist.reducer';
import { WishlistEffects } from './core/store/wishlist/wishlist.effects';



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
      cart: cartReducer,
      sidebar: sidebarReducer,
      wishlist: wishlistReducer
    }),
    EffectsModule.forRoot([AuthEffects, CartEffects, WishlistEffects]),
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

