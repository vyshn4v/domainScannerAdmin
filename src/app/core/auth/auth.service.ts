import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, catchError, map, of, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  
  // Expose authentication state
  private isAuthenticatedSignal = signal<boolean>(false);
  isAuthenticated = this.isAuthenticatedSignal.asReadonly();

  get currentUser(): any {
    const storedUser = sessionStorage.getItem('user');
    if (storedUser) {
      try {
        return JSON.parse(storedUser);
      } catch (e) {
        return null;
      }
    }
    return null;
  }

  // Validate the session with the backend
  validateSession(): Observable<boolean> {
    const storedUser = sessionStorage.getItem('user');
    if (storedUser) {
      this.isAuthenticatedSignal.set(true);
      return of(true);
    }

    return this.http.get<any>(`${environment.apiUrl}/auth/validate`, { 
      withCredentials: true,
      observe: 'response'
    }).pipe(
      map(response => {
        const isValid = response.status === 200;
        this.isAuthenticatedSignal.set(isValid);
        if (isValid && response.body) {
          sessionStorage.setItem('user', JSON.stringify(response.body));
        }
        return isValid;
      }),
      catchError(() => {
        this.isAuthenticatedSignal.set(false);
        sessionStorage.removeItem('user');
        return of(false);
      })
    );
  }

  // Handle logout
  logout(): void {
    this.http.post(`${environment.apiUrl}/auth/logout`, {}, { withCredentials: true }).pipe(
      tap(() => {
        this.isAuthenticatedSignal.set(false);
        this.redirectToLogin();
      }),
      catchError(() => {
        this.isAuthenticatedSignal.set(false);
        this.redirectToLogin();
        return of(null);
      })
    ).subscribe();
  }

  // Fallback login redirect for guards
  redirectToLogin(): void {
    const redirectTarget = encodeURIComponent(window.location.origin);
    window.location.href = `${environment.authUrl}/auth/validate?redirect=${redirectTarget}`;
  }
}
