import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../auth/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);

  let headers = req.headers;
  
  const userStr = sessionStorage.getItem('user');
  if (userStr) {
    try {
      // We rely on the sso.sid cookie for authentication, so we don't need to manually pass headers.
      // The backend will automatically map the session cookie.
      JSON.parse(userStr);
    } catch (e) {
      console.error('Failed to parse user from session storage', e);
    }
  }

  // Clone the request to always include credentials (cookies) for API calls and new headers
  const clonedRequest = req.clone({
    headers: headers,
    withCredentials: true,
  });

  return next(clonedRequest).pipe(
    catchError((error: HttpErrorResponse) => {
      console.log("errrorCode....", error.status);
      if (error.status === 401) {
        console.warn('Unauthorized - Redirecting to SSO');
        sessionStorage.removeItem('user');
        authService.redirectToLogin();
      } else if (error.status === 403) {
        console.warn('Forbidden - Session mismatch or lack of permissions');
        sessionStorage.removeItem('user');
      }
      return throwError(() => error);
    }),
  );
};
