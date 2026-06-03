import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { map } from 'rxjs';
import { AuthService } from './auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  
  return authService.validateSession().pipe(
    map(isAuthenticated => {
      if (isAuthenticated) {
        return true;
      }
      authService.redirectToLogin();
      return false;
    })
  );
};
