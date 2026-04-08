import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { map, take } from 'rxjs/operators';
import * as AuthSelectors from '../../core/store/auth/auth.selectors';
import { ModalService } from '../../shared/services/modal.service';

export const AuthGuard: CanActivateFn = () => {
  const store = inject(Store);
  const router = inject(Router);
  const modalService = inject(ModalService);

  return store.select(AuthSelectors.selectIsAuthenticated).pipe(
    take(1),
    map((isLoggedIn) => {
      if (isLoggedIn) {
        return true;
      }

      // Handle redirect logic
      const currentUrl = router.url;
      // We can't easily call authService.setRedirectUrl here if we fully move to Store,
      // but we can pass it via modal data or just use a standard path.

      // Trigger the login modal
      modalService.open(
        {
          id: 'login-modal',
          data: { redirectUrl: '/checkout' },
        },
        (result) => {
          if (result?.success) {
            router.navigate(['/checkout']);
          }
        }
      );

      return false;
    })
  );
};
