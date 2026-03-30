import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, shareReplay, map } from 'rxjs';
import { Product } from '../features/product/interface/product.interface';

@Injectable({
  providedIn: 'root',
})
export class Test {
  private http: HttpClient = inject(HttpClient);
  private test$ = this.http.get('https://dummyjson.com/todos/1').pipe(shareReplay({ bufferSize: 1, refCount: false }));

  getDummy() {
    return this.test$
  }

  refresh(id: number) {
    this.test$ = this.http.get('https://dummyjson.com/todos/' + id).pipe(shareReplay({ bufferSize: 1, refCount: false }));
  }

  private api = 'https://dummyjson.com/products';

  getProducts(limit = 12): Observable<Product[]> {
    return this.http.get<any>(`${this.api}?limit=${limit}`).pipe(
      map(response => response.products.map((p: any) => ({
        ...p,
        name: p.title,
        imageUrl: p.thumbnail
      } as Product)))
    );
  }

  getProduct(id: number): Observable<Product> {
    return this.http.get<any>(`${this.api}/${id}`).pipe(
      map(p => ({
        ...p,
        name: p.title,
        imageUrl: p.thumbnail
      } as Product))
    );
  }
}
