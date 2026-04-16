import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiClientService } from './api-client.service';
import { Product, ProductFilter, Review } from '../models/product.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductApiService {
  private apiClient = inject(ApiClientService);

  getProducts(filter?: ProductFilter): Observable<Product[]> {
    let endpoint = '/products';

    if (filter?.search) {
      endpoint = `/products/search?q=${filter.search}`;
    } else if (filter?.category) {
      endpoint = `/products/category/${filter.category}`;
    }

    return this.apiClient.get<any>(endpoint).pipe(
      map(response => {
        const products = Array.isArray(response) ? response : (response.products || []);
        return products.map((product: any) => this.mapToProduct(product));
      })
    );
  }

  getProductById(id: number): Observable<Product> {
    return this.apiClient.get<any>(`/products/${id}`).pipe(
      map(product => this.mapToProduct(product))
    );
  }

  submitReview(productId: number, review: Review): Observable<Review> {
    // Mocking review submission
    return new Observable(observer => {
      setTimeout(() => {
        observer.next({ ...review, id: Math.floor(Math.random() * 1000) });
        observer.complete();
      }, 500);
    });
  }

  private mapToProduct(product: any): Product {
    return {
      ...product,
      name: product.title, // backward compatibility
      imageUrl: product.thumbnail, // backward compatibility
      reviews: product.reviews || this.generateMockReviews()
    };
  }

  private generateMockReviews(): Review[] {
    const reviews: Review[] = [
      { id: 1, userId: 101, username: 'JohnDoe', rating: 5, comment: 'Excellent product! Highly recommend.', date: new Date().toISOString() },
      { id: 2, userId: 102, username: 'JaneSmith', rating: 4, comment: 'Great quality, but the delivery took a while.', date: new Date().toISOString() }
    ];
    return reviews;
  }

  getCategories(): Observable<string[]> {
    return this.apiClient.get<string[]>('/products/category-list');
  }

  searchProducts(query: string): Observable<Product[]> {
    return this.apiClient.get<any>(`/products/search?q=${query}`).pipe(
      map(response => (response.products || []).map((p: any) => this.mapToProduct(p)))
    );
  }

  private mockGetProducts(filter?: ProductFilter): Observable<Product[]> {
    return this.apiClient.get<any[]>('/photos?_limit=20', true).pipe(
      map(photos => photos.map(photo => this.mapPhotoToProduct(photo)))
    );
  }

  private mockGetProductById(id: number): Observable<Product> {
    return this.apiClient.get<any>(`/photos/${id}`, true).pipe(
      map(photo => this.mapPhotoToProduct(photo))
    );
  }

  private mockGetCategories(): Observable<string[]> {
    const categories = ['Electronics', 'Clothing', 'Books', 'Home', 'Sports'];
    return new Observable(observer => {
      setTimeout(() => {
        observer.next(categories);
        observer.complete();
      }, 500);
    });
  }

  private mockSearchProducts(query: string): Observable<Product[]> {
    return this.mockGetProducts().pipe(
      map(products => products.filter(product => {
        const name = product.name || product.title || '';
        return name.toLowerCase().includes(query.toLowerCase()) ||
          product.description.toLowerCase().includes(query.toLowerCase());
      }))
    );
  }

  private mapPhotoToProduct(photo: any): Product {
    const title = this.toTitleCase(photo.title.substring(0, 30));
    return {
      id: photo.id,
      title: title,
      name: title,
      price: Math.floor(Math.random() * 1000) + 50,
      description: 'Premium quality product from our curated catalog. Perfect for everyday use.',
      thumbnail: photo.url,
      imageUrl: photo.url,
      category: 'General',
      rating: Math.round((Math.random() * 2 + 3) * 10) / 10,
      stock: Math.floor(Math.random() * 100) + 1,
      reviews: this.generateMockReviews()
    };
  }

  private toTitleCase(str: string): string {
    return str.replace(/\w\S*/g, (txt) =>
      txt.charAt(0).toUpperCase() + txt.substring(1).toLowerCase()
    );
  }
}
