import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../core/services/api.service';

export interface User {
  id: number;
  ssoUserId: number;
  email: string;
  isRevoked: boolean;
  createdAt: string;
}

export interface SsoUser {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  isActive: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  private api = inject(ApiService);

  getUsers(): Observable<User[]> {
    return this.api.get<User[]>('/admin/users');
  }

  getSsoUsers(): Observable<SsoUser[]> {
    return this.api.get<SsoUser[]>('/admin/sso-users');
  }

  addUserFromSso(ssoUserId: number, email: string): Observable<User> {
    return this.api.post<User>('/admin/users/add-from-sso', { ssoUserId, email });
  }

  revokeUser(id: number, isRevoked: boolean): Observable<User> {
    return this.api.put<User>(`/admin/users/${id}/revoke`, { isRevoked });
  }
}
