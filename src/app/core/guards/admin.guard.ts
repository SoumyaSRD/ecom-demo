import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { map, take } from 'rxjs/operators';
import * as AuthSelectors from '../../core/store/auth/auth.selectors';

export const AdminGuard: CanActivateFn = () => {
  const store = inject(Store);
  const router = inject(Router);

  return store.select(AuthSelectors.selectCurrentUser).pipe(
    take(1),
    map((user) => {
      if (user && user.role === 'ADMIN') {
        return true;
      }

      router.navigate(['/']);
      return false;
    })
  );
};
