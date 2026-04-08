import { Injectable, inject } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map, take, switchMap } from 'rxjs/operators';
import { Store } from '@ngrx/store';
import * as AuthSelectors from '../../core/store/auth/auth.selectors';
import * as AuthActions from '../../core/store/auth/auth.actions';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  private store = inject(Store);

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return this.store.select(AuthSelectors.selectAuthState).pipe(
      take(1),
      switchMap(authState => {
        const token = authState.token;

        if (token) {
          req = req.clone({
            setHeaders: {
              Authorization: `Bearer ${token}`
            }
          });
        }

        return next.handle(req).pipe(
          catchError((error: HttpErrorResponse) => {
            if (error.status === 401) {
              this.store.dispatch(AuthActions.logout());
            }
            return throwError(() => error);
          })
        );
      })
    );
  }
}

