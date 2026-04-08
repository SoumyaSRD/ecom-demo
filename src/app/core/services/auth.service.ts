import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap, catchError, of, map, take } from 'rxjs';
import { Store } from '@ngrx/store';
import { AuthApiService } from './auth-api.service';
import { AuthResponse, LoginCredentials, RegisterData, User } from '../models/auth.model';
import * as AuthActions from '../../core/store/auth/auth.actions';
import * as AuthSelectors from '../../core/store/auth/auth.selectors';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private authApi = inject(AuthApiService);
  private router = inject(Router);
  private store = inject(Store);

  private readonly TOKEN_KEY = 'auth_token';
  private readonly USER_KEY = 'user_data';
  private readonly REDIRECT_URL_KEY = 'redirect_url';

  public authState$ = this.store.select(AuthSelectors.selectAuthState);
  public isLoggedIn$ = this.store.select(AuthSelectors.selectIsAuthenticated);
  public currentUser$ = this.store.select(AuthSelectors.selectCurrentUser);

  constructor() { }

  login(credentials: LoginCredentials): Observable<boolean> {
    this.store.dispatch(AuthActions.login({ credentials }));
    // We return an observable that tracks success for components that need it
    return this.isLoggedIn$.pipe(
      take(2), // Wait for one change
      map(isLoggedIn => isLoggedIn)
    );
  }

  logout(): void {
    this.store.dispatch(AuthActions.logout());
  }

  getCurrentUser(): User | null {
    let user: User | null = null;
    this.currentUser$.pipe(take(1)).subscribe(u => user = u);
    return user;
  }

  isAuthenticated(): boolean {
    let authenticated = false;
    this.isLoggedIn$.pipe(take(1)).subscribe(a => authenticated = a);
    return authenticated;
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  setRedirectUrl(url: string): void {
    localStorage.setItem(this.REDIRECT_URL_KEY, url);
  }

  getRedirectUrl(): string | null {
    return localStorage.getItem(this.REDIRECT_URL_KEY);
  }

  clearRedirectUrl(): void {
    localStorage.removeItem(this.REDIRECT_URL_KEY);
  }
}

