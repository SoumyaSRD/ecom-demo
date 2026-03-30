import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, tap, catchError, of, map } from 'rxjs';
import { AuthApiService } from './auth-api.service';
import { AuthResponse, LoginCredentials, RegisterData, AuthState, User } from '../models/auth.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private authApi = inject(AuthApiService);
  private router = inject(Router);

  private readonly TOKEN_KEY = 'auth_token';
  private readonly USER_KEY = 'user_data';

  private authStateSubject = new BehaviorSubject<AuthState>({
    isAuthenticated: false,
    user: null,
    token: null,
    loading: false,
    error: null
  });

  public authState$ = this.authStateSubject.asObservable();
  public isLoggedIn$ = this.authState$.pipe(
    map(state => state.isAuthenticated)
  );
  private readonly REDIRECT_URL_KEY = 'redirect_url';

  constructor() {
    this.initializeAuthFromStorage();
  }

  private initializeAuthFromStorage(): void {
    const token = localStorage.getItem(this.TOKEN_KEY);
    const userStr = localStorage.getItem(this.USER_KEY);

    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        this.authStateSubject.next({
          isAuthenticated: true,
          user,
          token,
          loading: false,
          error: null
        });
      } catch (error) {
        this.clearStorage();
      }
    }
  }

  login(credentials: LoginCredentials): Observable<boolean> {
    this.setLoadingState(true);

    return this.authApi.login(credentials).pipe(
      tap((response: AuthResponse) => {
        this.handleAuthSuccess(response);
        this.router.navigate(['/products']);
      }),
      map(() => true),
      catchError((error) => {
        this.handleError(error);
        return of(false);
      })
    );
  }

  register(userData: RegisterData): Observable<boolean> {
    this.setLoadingState(true);

    return this.authApi.register(userData).pipe(
      tap((response: AuthResponse) => {
        this.handleAuthSuccess(response);
        this.router.navigate(['/products']);
      }),
      map(() => true),
      catchError((error) => {
        this.handleError(error);
        return of(false);
      })
    );
  }

  logout(): void {
    this.authApi.logout().subscribe({
      next: () => {
        this.clearAuthState();
        this.router.navigate(['/products']);
      },
      error: () => {
        this.clearAuthState();
        this.router.navigate(['/products']);
      }
    });
  }

  getCurrentUser(): User | null {
    return this.authStateSubject.value.user;
  }

  isAuthenticated(): boolean {
    return this.authStateSubject.value.isAuthenticated;
  }

  refreshToken(): Observable<boolean> {
    return this.authApi.refreshToken().pipe(
      tap((response: AuthResponse) => {
        this.handleAuthSuccess(response);
      }),
      map(() => true),
      catchError((error) => {
        this.handleError(error);
        this.logout();
        return of(false);
      })
    );
  }




  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  hasRole(role: string): boolean {
    const user = this.getCurrentUser();
    return user?.role === role;
  }

  private handleAuthSuccess(response: AuthResponse): void {
    const user: User = {
      ...response,
      name: `${response.firstName} ${response.lastName}`,
      refreshToken: response.token || ''
    };

    localStorage.setItem(this.TOKEN_KEY, response.token);
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));

    this.authStateSubject.next({
      isAuthenticated: true,
      user,
      token: response.token,
      loading: false,
      error: null
    });
  }

  private handleError(error: any): void {
    this.authStateSubject.next({
      ...this.authStateSubject.value,
      loading: false,
      error: error.message || 'Authentication failed'
    });
  }

  private setLoadingState(loading: boolean): void {
    this.authStateSubject.next({
      ...this.authStateSubject.value,
      loading,
      error: loading ? null : this.authStateSubject.value.error
    });
  }

  private clearAuthState(): void {
    this.clearStorage();
    this.authStateSubject.next({
      isAuthenticated: false,
      user: null,
      token: null,
      loading: false,
      error: null
    });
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

  private clearStorage(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    localStorage.removeItem(this.REDIRECT_URL_KEY);
  }
}
