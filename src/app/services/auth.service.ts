import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, tap } from 'rxjs';
import { AuthApiService } from '../core/services/auth-api.service';
import { LoginCredentials } from '../core/models/auth.model';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private authApi = inject(AuthApiService);
    private router = inject(Router);

    private readonly TOKEN_KEY = 'auth_token';
    private loggedInSubject = new BehaviorSubject<boolean>(this.hasToken());
    public isLoggedIn$ = this.loggedInSubject.asObservable();

    public hasToken(): boolean {
        return !!localStorage.getItem(this.TOKEN_KEY);
    }

    getToken(): string | null {
        return localStorage.getItem(this.TOKEN_KEY);
    }

    login(email: string, password: string) {
        const credentials: LoginCredentials = {
            username: email,
            password: password
        };

        return this.authApi.login(credentials).pipe(
            tap((response: any) => {
                console.log(response);
                localStorage.setItem(this.TOKEN_KEY, response?.token);
                this.loggedInSubject.next(true);
            })
        );
    }

    logout() {
        localStorage.removeItem(this.TOKEN_KEY);
        this.loggedInSubject.next(false);
        this.router.navigate(['/products']);
    }
}