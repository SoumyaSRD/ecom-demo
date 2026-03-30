import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, throwError, catchError, map } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ApiClientService {
  private http = inject(HttpClient);
  private baseUrl = environment.apiUrl;
  private mockApiUrl = environment.mockApiUrl;

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('auth_token');
    return new HttpHeaders({
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` })
    });
  }

  get<T>(endpoint: string, useMockApi: boolean = false): Observable<T> {
    const url = useMockApi ? `${this.mockApiUrl}${endpoint}` : `${this.baseUrl}${endpoint}`;

    return this.http.get<T>(url, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  post<T>(endpoint: string, body: any, useMockApi: boolean = false): Observable<T> {
    const url = useMockApi ? `${this.mockApiUrl}${endpoint}` : `${this.baseUrl}${endpoint}`;

    return this.http.post<T>(url, body, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  put<T>(endpoint: string, body: any, useMockApi: boolean = false): Observable<T> {
    const url = useMockApi ? `${this.mockApiUrl}${endpoint}` : `${this.baseUrl}${endpoint}`;

    return this.http.put<T>(url, body, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  delete<T>(endpoint: string, useMockApi: boolean = false): Observable<T> {
    const url = useMockApi ? `${this.mockApiUrl}${endpoint}` : `${this.baseUrl}${endpoint}`;

    return this.http.delete<T>(url, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An unknown error occurred';

    if (error.error instanceof ErrorEvent) {
      errorMessage = `Client error: ${error.error.message}`;
    } else {
      errorMessage = `Server error: ${error.status} - ${error.message}`;
    }

    console.error('API Error:', error);
    return throwError(() => new Error(errorMessage));
  }
}
