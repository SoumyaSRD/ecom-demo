import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { map, take } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';
import { ModalService } from '../../shared/services/modal.service';

export const AuthGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const modalService = inject(ModalService);

  return authService.isLoggedIn$.pipe(
    take(1),
    map((isLoggedIn) => {
      if (isLoggedIn) {
        return true;
      }

      // Handle redirect logic
      const currentUrl = router.url;
      authService.setRedirectUrl(currentUrl === '/' ? '/checkout' : currentUrl);

      // Trigger the login modal
      modalService.open(
        {
          id: 'login-modal',
          data: { redirectUrl: '/checkout' },
        },
        (result) => {
          if (result?.success) {
            const redirectUrl = authService.getRedirectUrl();
            if (redirectUrl) {
              authService.clearRedirectUrl();
              router.navigate([redirectUrl]);
            }
          }
        }
      );

      return false;
    })
  );
};