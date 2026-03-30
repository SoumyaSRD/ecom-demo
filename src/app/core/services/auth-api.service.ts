import { Injectable, inject } from '@angular/core';
import { Observable, delay, of, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthResponse, LoginCredentials, RegisterData } from '../models/auth.model';
import { ApiClientService } from './api-client.service';

@Injectable({
  providedIn: 'root'
})
export class AuthApiService {
  private apiClient = inject(ApiClientService);

  login(credentials: LoginCredentials): Observable<AuthResponse> {
    if (environment.enableMockMode) {
      return this.mockLogin(credentials);
    }

    return this.apiClient.post<AuthResponse>('/auth/login', credentials);
  }

  register(userData: RegisterData): Observable<AuthResponse> {
    // DummyJSON doesn't have a real register that returns a token for new users in the same way, 
    // but we can simulate it or use their add user endpoint
    if (environment.enableMockMode) {
      return this.mockRegister(userData);
    }

    return this.apiClient.post<AuthResponse>('/users/add', userData);
  }

  logout(): Observable<void> {
    return of(undefined).pipe(delay(500));
  }

  refreshToken(): Observable<AuthResponse> {
    return this.apiClient.post<AuthResponse>('/auth/refresh', {});
  }

  private mockLogin(credentials: LoginCredentials): Observable<AuthResponse> {
    const { username } = credentials;

    if (username === 'emilys' && credentials.password === 'emilyspass') {
      const mockResponse: AuthResponse = {
        token: 'fake-jwt-token-' + Date.now(),
        id: 1,
        username: 'emilys',
        email: 'emily.smith@x.dummyjson.com',
        firstName: 'Emily',
        lastName: 'Smith',
        gender: 'female',
        image: 'https://dummyjson.com/icon/emilys/128',
        role: 'Admin'
      };
      return of(mockResponse).pipe(delay(1000));
    }

    return throwError(() => new Error('Invalid credentials')).pipe(delay(1000));
  }

  private mockRegister(userData: RegisterData): Observable<AuthResponse> {
    const { name, email } = userData;

    const mockResponse: AuthResponse = {
      token: 'fake-jwt-token-' + Date.now(),
      id: Math.floor(Math.random() * 1000),
      username: email.split('@')[0],
      email,
      firstName: name.split(' ')[0],
      lastName: name.split(' ')[1] || '',
      gender: 'unknown',
      image: 'https://dummyjson.com/icon/user/128',
      role: 'Customer'
    };

    return of(mockResponse).pipe(delay(1500));
  }

  private mockRefreshToken(): Observable<AuthResponse> {
    const mockResponse: AuthResponse = {
      token: 'refreshed-fake-jwt-token-' + Date.now(),
      id: 1,
      username: 'emilys',
      email: 'emily.smith@x.dummyjson.com',
      firstName: 'Emily',
      lastName: 'Smith',
      gender: 'female',
      image: 'https://dummyjson.com/icon/emilys/128',
      role: 'Admin'
    };

    return of(mockResponse).pipe(delay(500));
  }
}
