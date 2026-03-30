import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { of, delay, Observable, throwError, map } from 'rxjs';
import { Product } from '../features/product/interface/product.interface';
import { User } from '../features/user/interface/user.interface';

@Injectable({
    providedIn: 'root'
})
export class FakeApiService {
    private http = inject(HttpClient);
    private baseUrl = 'https://dummyjson.com';

    /**
     * Simulate a login request
     */
    login(username: string, password: string): Observable<any> {
        if (username === 'emilys' && password === 'emilyspass') {
            return of({
                token: 'fake-jwt-token-xyz',
                id: 1,
                username: 'emilys',
                email: 'emily.smith@x.dummyjson.com',
                firstName: 'Emily',
                lastName: 'Smith',
                gender: 'female',
                image: 'https://dummyjson.com/icon/emilys/128'
            }).pipe(delay(1000));
        }
        return throwError(() => new Error('Invalid credentials')).pipe(delay(1000));
    }

    /**
     * Fetch products from DummyJSON
     */
    getProducts(): Observable<Product[]> {
        return this.http.get<any>(`${this.baseUrl}/products?limit=10`).pipe(
            map(response => response.products.map((product: any) => ({
                id: product.id,
                title: product.title,
                name: product.title, // For backward compatibility
                price: product.price,
                description: product.description,
                thumbnail: product.thumbnail,
                imageUrl: product.thumbnail, // For backward compatibility
                category: product.category,
                rating: product.rating,
                stock: product.stock,
                images: product.images
            } as Product)))
        );
    }

    /**
     * Fetch users from DummyJSON
     */
    getUsers(): Observable<User[]> {
        return this.http.get<any>(`${this.baseUrl}/users?limit=10`).pipe(
            map(response => response.users.map((user: any) => ({
                id: user.id,
                username: user.username,
                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName,
                name: `${user.firstName} ${user.lastName}`, // For backward compatibility
                gender: user.gender,
                image: user.image,
                role: 'Customer', // Default role
                status: 'Active' // Default status
            } as User)))
        );
    }
}